"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import UserCardSkeleton from "@/components/pages/users/userInfo/skeltone";
import { useGetUserInfo } from "@/hooks/api/useUserApi";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
const UserInfo = ({ id }: { id: string }) => {
  const { data, isLoading } = useGetUserInfo(id);
  const response = data?.data;

  return (
    <>
      {isLoading ? (
        <UserCardSkeleton />
      ) : (
        <Card className="w-full pt-0 max-w-lg mx-auto shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
          <CardHeader className="bg-gradient-to-r from-gray-200 to-gray-100 p-6 flex flex-col sm:flex-row sm:justify-between items-center gap-4">
            <div className="text-center sm:text-start">
              <CardTitle className="text-xl md:text-2xl text-gray-900 font-bold">
                {response?.name}
              </CardTitle>
              <CardDescription className="text-sm md:text-base text-gray-500 opacity-90">
                {response?.email}
              </CardDescription>
            </div>

            <img
              src={"/images/profile.jpg"}
              alt={response?.name}
              className="w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border-2 border-white object-cover shadow-md"
            />
          </CardHeader>

          <CardContent className="px-6 flex flex-col gap-3">
            <div className="flex my-3 flex-col sm:flex-row sm:justify-between gap-2">
              <p className="font-medium ">نام کاربری:</p>
              <Badge variant={"secondary"} className="font-bold text-md">
                {response?.username}
              </Badge>
            </div>
            <Separator />

            <div className="flex flex-col sm:flex-row my-3 sm:justify-between gap-2">
              <p className="font-medium ">شماره تلفن:</p>
              <Badge variant={"secondary"} className="font-bold text-md">
                {response?.phone}
              </Badge>
            </div>
            <Separator />

            <div className="flex my-3 flex-col sm:flex-row sm:justify-between gap-2">
              <p className="font-medium ">وبسایت:</p>
              <Badge className="font-bold text-md">{response?.website}</Badge>
            </div>

            <Separator />
            <div className="flex flex-col justify-center items-center gap-1 text-center text-gray-700">
              <p className="font-medium">نشانی:</p>
              <p>{`${response?.address.street}, ${response?.address.suite}`}</p>
              <p>{`${response?.address.city} - ${response?.address.zipcode}`}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default UserInfo;
