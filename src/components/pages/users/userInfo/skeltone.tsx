import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function UserCardSkeleton() {
  return (
    <Card className="w-full pt-0 pb-5  max-w-lg mx-auto shadow-lg rounded-2xl overflow-hidden animate-pulse">
      
      {/* Header Skeleton */}
      <CardHeader className="bg-gray-200 p-6 flex flex-col sm:flex-row sm:justify-between items-center gap-4">
        {/* Skeleton نام و ایمیل */}
        <div className="flex flex-col gap-2 w-full sm:w-auto">
          <Skeleton className="h-6 w-40 rounded" />
          <Skeleton className="h-4 w-32 rounded" />
        </div>

        {/* Skeleton آواتار */}
        <Skeleton className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full" />
      </CardHeader>

      {/* Content Skeleton */}
      <CardContent className="px-6 flex flex-col gap-3">
        {/* نام کاربری */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
          <Skeleton className="h-8 w-24 rounded" />
          <Skeleton className="h-8 w-32 rounded" />
        </div>

        <Separator />

        {/* شماره تلفن */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
          <Skeleton className="h-8 w-24 rounded" />
          <Skeleton className="h-8 w-32 rounded" />
        </div>

        <Separator />

        {/* وبسایت */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
          <Skeleton className="h-8 w-24 rounded" />
          <Skeleton className="h-8 w-32 rounded" />
        </div>

        <Separator />

        {/* آدرس */}
        <div className="flex flex-col gap-1 items-center text-center">
          <Skeleton className="h-8 w-32 rounded" />
          <Skeleton className="h-8 w-40 rounded" />
          <Skeleton className="h-8 w-36 rounded" />
        </div>
      </CardContent>
    </Card>
  );
}