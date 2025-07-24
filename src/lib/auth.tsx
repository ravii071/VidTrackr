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

    // If the user is not logged in and is trying to access a protected route,
    // redirect them to the login page.
    if (!user && isProtectedRoute) {
      router.push('/login');
    }

    // If the user is logged in and is on a public route (login/signup),
    // redirect them to the dashboard.
    if (user && publicRoutes.includes(pathname)) {
        router.push('/dashboard');
    }

  }, [user, loading, pathname, router]);

  const logout = async () => {
    await auth.signOut();
    router.push('/login');
  };

  const value = {
    user,
    loading,
    logout,
  };

  // Render a loading state while we verify the user's session.
  if (loading) {
     return (
        <div className="flex h-screen items-center justify-center">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
        </div>
     );
  }

  // If we are not loading and there's no user, but we're on a protected route,
  // we don't render children to prevent a flash of content. The useEffect will redirect.
  if (!user && protectedRoutes.some(route => pathname.startsWith(route))) {
    return null;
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
