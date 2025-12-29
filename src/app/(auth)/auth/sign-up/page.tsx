import { Metadata } from "next";
import SignUpViewPage from "@/components/pages/auth/sign-up";

export const metadata: Metadata = {
  title: "Authentication | Sign Up",
  description: "Sign Up page for authentication.",
};

export default async function Page() {
  return <SignUpViewPage />;
}
