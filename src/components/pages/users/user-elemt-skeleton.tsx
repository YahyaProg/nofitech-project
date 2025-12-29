import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const UserElementSkeleton = () => {
  const rows = Array.from({ length: 4 }, (_, i) => i + 1);
  const columns = Array.from({ length: 4 }, (_, i) => i + 1);

  return (
    <Card className="mt-4 w-full">
      {rows.map((row) => (
        <div
          key={`row-${row}`}
          className="flex items-center justify-between border-b px-5 py-4 last:border-b-0"
        >
          {columns.map((col) => (
            <Skeleton
              key={`cell-${row}-${col}`}
              className="h-7 w-full max-w-[200px]"
            />
          ))}
          <Skeleton className="h-9 w-[140px] flex-shrink-0" />
        </div>
      ))}
    </Card>
  );
};

export default UserElementSkeleton;
