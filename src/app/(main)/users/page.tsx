import { Metadata } from "next";
import Users from "@/components/pages/users";
import PageContainer from "@/components/layouts/page-container";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "لیست کاربران | کاربران",
  description: "مشاهده لیست کاربران",
};

export default async function Page() {
  const headers = ["نام", "ایمیل", "شماره تماس", "وبسایت", ""];
  return (
    <PageContainer>
      <div className="w-full">
        <div className="w-full mb-5">
          <h2 className="text-2xl font-bold tracking-tight mb-4">
            لیست کاربران
          </h2>
          <Separator />
          <div className=" w-full lg:w-4/5  mx-auto mt-8">
            <div className="w-full bg-muted rounded-2xl p-5 flex gap-2 items-center justify-between">
              {headers.map((items, index) => {
                return (
                  <p key={index} className="font-bold ">
                    {items}
                  </p>
                );
              })}
            </div>
            <Users />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
