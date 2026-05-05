import { redirect } from 'next/navigation';

// Root page — redirect to dashboard - protected, will push to /login if unauthed
export default function RootPage() {
  redirect('/dashboard');
}
