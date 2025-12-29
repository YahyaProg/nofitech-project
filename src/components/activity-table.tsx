"use client";
import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Search,
  User,
  LogIn,
  Eye,
  Calendar,
  ChevronRight,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
interface ActivityTableProps {
  data: Record<
    string,
    {
      logins: number;
      pageVisits: Record<string, number>;
      lastActions: Array<{ page: string; timestamp: number }>;
    }
  >;
}
export const ActivityTable = ({ data }: ActivityTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [sortBy, setSortBy] = useState<"email" | "logins" | "recent">("recent");
  const formatDateTime = (timestamp: number): string => {
    const date = new Date(timestamp);

    const formatter = new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });

    return formatter.format(date);
  };

  const processedUsers = useMemo(() => {
    let users = Object.entries(data);

    if (searchQuery) {
      users = users.filter(([email]) =>
        email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    users.sort(([, a], [, b]) => {
      switch (sortBy) {
        case "email":
          return a.logins > b.logins ? -1 : 1;
        case "logins":
          return a.logins > b.logins ? -1 : 1;
        case "recent":
          const aTime = a.lastActions[a.lastActions.length - 1]?.timestamp || 0;
          const bTime = b.lastActions[b.lastActions.length - 1]?.timestamp || 0;
          return bTime - aTime;
        default:
          return 0;
      }
    });

    return users;
  }, [data, searchQuery, sortBy]);
  const totalPages = Math.ceil(processedUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentUsers = processedUsers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalLogins = useMemo(
    () => Object.values(data).reduce((sum, user) => sum + user.logins, 0),
    [data]
  );

  const uniqueUsers = Object.keys(data).length;
  const totalPageVisits = useMemo(
    () =>
      Object.values(data).reduce(
        (sum, user) =>
          sum + Object.values(user.pageVisits).reduce((a, b) => a + b, 0),
        0
      ),
    [data]
  );
  const UserActivityCard = ({
    email,
    activity,
  }: {
    email: string;
    activity: ActivityTableProps["data"][string];
  }) => (
    <Card className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <User className="h-5 w-5 text-blue-600 dark:text-blue-300" />
            </div>
            <div>
              <CardTitle className="text-lg truncate max-w-[200px]">
                {email}
              </CardTitle>
              <CardDescription className="text-sm mt-1">
                {activity.lastActions.length} فعالیت ثبت شده
              </CardDescription>
            </div>
          </div>
          <Badge variant={activity.logins > 10 ? "default" : "secondary"}>
            <LogIn className="h-3 w-3 mr-1" />
            {activity.logins} ورود
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">
              <Eye className="h-4 w-4" />
              بازدید صفحات
            </div>
            <div className="space-y-2">
              {Object.entries(activity.pageVisits).map(([page, count]) => (
                <div
                  key={page}
                  className="flex justify-between items-center text-sm"
                >
                  <span className="truncate flex-1">{page}</span>
                  <Badge variant="outline" className="ml-2">
                    {count}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">
              <Calendar className="h-4 w-4" />
              آخرین فعالیت‌ها
            </div>
            <div className="space-y-2">
              {activity.lastActions
                .slice(-3)
                .reverse()
                .map((act, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center text-sm group"
                  >
                    <span className="truncate flex-1 group-hover:text-blue-600 transition-colors">
                      {act.page}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                      {new Date(act.timestamp).toLocaleString("fa-IR", {
                        hour: "2-digit",
                        minute: "2-digit",
                        dateStyle: "short",
                      })}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="w-full space-y-6">
      {/* هدر با آمار */}
      <Card className="border-0 shadow-lg bg-primary">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <User className="h-6 w-6 text-blue-600 dark:text-blue-300" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  کاربران فعال
                </p>
                <p className="text-2xl font-bold">{uniqueUsers}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <LogIn className="h-6 w-6 text-green-600 dark:text-green-300" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  تعداد ورود
                </p>
                <p className="text-2xl font-bold">{totalLogins}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <Eye className="h-6 w-6 text-purple-600 dark:text-purple-300" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  بازدید صفحات
                </p>
                <p className="text-2xl font-bold">{totalPageVisits}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-md">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            <div className="flex-1 w-full lg:w-auto">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="جستجوی کاربر..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pr-10 pl-4 "
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 w-full lg:w-auto">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <Select
                  value={sortBy}
                  onValueChange={(val: any) => setSortBy(val)}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="مرتب‌سازی بر اساس" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">آخرین فعالیت</SelectItem>
                    <SelectItem value="logins">تعداد ورود</SelectItem>
                    <SelectItem value="email">ایمیل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* محتوای اصلی */}
      {viewMode === "table" ? (
        <Card className="border-0 shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
                  <TableHead className="font-bold text-gray-700 dark:text-gray-200 py-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      ایمیل کاربر
                    </div>
                  </TableHead>
                  <TableHead className="font-bold text-gray-700 dark:text-gray-200 text-center py-4">
                    <div className="flex items-center gap-2 justify-center">
                      <LogIn className="h-4 w-4" />
                      تعداد ورود
                    </div>
                  </TableHead>
                  <TableHead className="font-bold text-gray-700 dark:text-gray-200 py-4">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      بازدید صفحات
                    </div>
                  </TableHead>
                  <TableHead className="font-bold text-gray-700 dark:text-gray-200 py-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      آخرین فعالیت‌ها
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentUsers.map(([email, activity]) => (
                  <TableRow
                    key={email}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                  >
                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "p-2 rounded-lg transition-all duration-300",
                            activity.logins > 10
                              ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300"
                              : "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300"
                          )}
                        >
                          <User className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium truncate max-w-[200px]">
                            {email}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.lastActions.length} فعالیت
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <Badge
                        variant={activity.logins > 10 ? "default" : "secondary"}
                        className="text-lg px-3 py-1.5"
                      >
                        {activity.logins}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="space-y-2 max-w-[250px]">
                        {Object.entries(activity.pageVisits).map(
                          ([page, count]) => (
                            <div
                              key={page}
                              className="flex justify-between items-center text-sm group/page"
                            >
                              <span className="truncate group-hover/page:text-blue-600 transition-colors">
                                {page}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">{count}</span>
                                <ChevronRight className="h-3 w-3 opacity-0 group-hover/page:opacity-100 transition-opacity" />
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="space-y-2 max-w-[250px]">
                        {activity.lastActions
                          .slice(-3)
                          .reverse()
                          .map((act, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between items-center text-sm group/action hover:bg-gray-50 dark:hover:bg-gray-800/30 p-2 rounded-lg transition-colors"
                            >
                              <span className="truncate font-medium">
                                {act.page}
                              </span>
                              <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                                {formatDateTime(act.timestamp)}
                              </span>
                            </div>
                          ))}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {processedUsers.length === 0 && (
            <div className="text-center py-12">
              <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                کاربری یافت نشد
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                هیچ کاربری با مشخصات جستجو شده مطابقت ندارد
              </p>
            </div>
          )}
        </Card>
      ) : (
     
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentUsers.map(([email, activity]) => (
            <UserActivityCard key={email} email={email} activity={activity} />
          ))}
        </div>
      )}
      {processedUsers.length > 0 && (
        <Card className="border-0 shadow-md py-0 ">
          <CardContent className="pb-3">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="flex flex-col items-center gap-1.5">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
              <div className="flex items-center justify-between mt-6">
                <Select
                  value={itemsPerPage.toString()}
                  onValueChange={(val) => {
                    setItemsPerPage(Number(val));
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="تعداد در صفحه" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">۵ در صفحه</SelectItem>
                    <SelectItem value="10">۱۰ در صفحه</SelectItem>
                    <SelectItem value="20">۲۰ در صفحه</SelectItem>
                    <SelectItem value="50">۵۰ در صفحه</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
