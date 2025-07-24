import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to the dashboard, which will be handled by the AuthProvider
  // to either show the dashboard or redirect to login.
  redirect('/dashboard');
}
