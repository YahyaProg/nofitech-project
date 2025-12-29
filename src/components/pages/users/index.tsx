"use client";
import { useRouter } from "next/navigation";
import UserElementSkeleton from "./user-elemt-skeleton";
import { useGetUsers } from "@/hooks/api/useUserApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
const Users = () => {
  const { data, isLoading } = useGetUsers();
  const userInfo = data?.data;
  const tableCellsClass = "font-semibold text-sm w-full text-start";
  const router = useRouter();
  return (
    <>
      {isLoading ? (
        <UserElementSkeleton />
      ) : (
        <Card className="mt-4 w-full  py-1">
          <CardContent>
            {userInfo?.map((user) => {
              return (
                <div
                  key={user?.id}
                  className="w-full   flex px-5  py-3 justify-between items-center border-b last:border-b-0"
                >
                  <p className={tableCellsClass}>{user?.name}</p>
                  <p className={tableCellsClass}>{user?.email}</p>
                  <p className={tableCellsClass}>{user?.phone}</p>
                  <p className={tableCellsClass}>{user?.website}</p>
                  <Button
                    className="cursor-pointer"
                    onClick={() => router.push(`/users/${user.id}`)}
                  >
                    مشاهده جزئیات
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default Users;
