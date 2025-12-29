import PageContainer from "@/components/layouts/page-container";
import { Separator } from "@/components/ui/separator";
import { Metadata } from "next";
import UserInfo from "@/components/pages/users/userInfo";

import { Suspense } from 'react';
type PageProps = {
  params: Promise<{ userId: string }>;
};
export const metadata: Metadata = {
  title: "کاربر | جزئیات کاربر",
  description: "مشاهده جزئیات کاربر",
};

export default async function Page({ params }: PageProps) {
  const { userId } = await params;

  return (
    <PageContainer>
      <div className="w-full">
        <div className=" mb-5">
          <h2 className="text-2xl font-bold tracking-tight mb-4">
             جزئیات کاربر
          </h2>
          <Separator />
        </div>


        <UserInfo id={userId}/>

      </div>
    </PageContainer>
  );
}
