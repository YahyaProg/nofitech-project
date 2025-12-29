import { Metadata } from "next";
import ActivityLogs from "@/components/pages/activity-log";
import PageContainer from "@/components/layouts/page-container";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "لیست فعالیت کاربران",
  description: "مشاهده لیست فعالیت کاربران",
};

export default async function Page() {
  return (
    <PageContainer>
      <div className="w-full">
        <div className="w-full mb-5">
          <h2 className="text-2xl font-bold mb-4">گزارش فعالیت کاربران</h2>
          <Separator />
          <ActivityLogs />
        </div>
      </div>
    </PageContainer>
  );
}
