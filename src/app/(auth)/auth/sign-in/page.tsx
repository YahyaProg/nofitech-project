import { Metadata } from 'next';
import SignInViewPage from '@/components/pages/auth/sign-in';
import "@/app/globals.css";
export const metadata: Metadata = {
  title: 'Authentication | Sign In',
  description: 'Sign In page for authentication.'
};

export default async function Page() {

  
  return <SignInViewPage  />;
}
