'use client';

import type { ReactNode } from 'react';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase';
import { usePathname, useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const protectedRoutes = ['/dashboard', '/campaigns'];
const publicRoutes = ['/login', '/signup'];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (loading) return;

    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
    const isPublicRoute = publicRoutes.includes(pathname);
    
    if (user) {
      // If user is logged in
      if (isPublicRoute) {
        // and on a public route (login/signup), redirect to dashboard
        router.push('/dashboard');
      }
      // otherwise, they are on a protected route, so stay there.
    } else {
      // If user is not logged in
      if (isProtectedRoute) {
        // and on a protected route, redirect to login
        router.push('/login');
      }
      // otherwise, they are on a public route (or '/'), so stay there.
    }

  }, [user, loading, pathname, router]);


  const logout = async () => {
    await auth.signOut();
    // Don't force push here, let the useEffect handle it
  };

  const value = {
    user,
    loading,
    logout,
  };

  // While loading, if we are on a protected route, show a spinner.
  // Otherwise, render the children (e.g., login page) to prevent flashing.
  if (loading && protectedRoutes.some(route => pathname.startsWith(route))) {
     return (
        <div className="flex h-screen items-center justify-center">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
        </div>
     )
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
