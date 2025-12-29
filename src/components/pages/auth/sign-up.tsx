"use client";
import { Button } from "@/components/ui/button";
import { DB, saveDB } from "@/api/mock/db";
import { Metadata } from "next";
import { useRouter } from "next/navigation";
import { AppFormProvider } from "@/providers/app-form-provider";
import { useAppForm } from "@/hooks/use-app-form";
import { RegisterFormType, RegisterSchema } from "@/lib/form-schema/sign-up";
import { Card, CardContent } from "@/components/ui/card";
import { FormInput } from "@/components/forms/form-input";
import toast from "react-hot-toast";
export const metadata: Metadata = {
  title: "Authentication",
  description: "Authentication forms built using the components.",
};

export default function SignUpViewPage() {
  const router = useRouter();
  const methods = useAppForm<RegisterFormType>({
    schema: RegisterSchema,

    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (value: RegisterFormType) => {
    const { email, password } = value;
    const exists = DB.users.find((u) => u.email === email);
    if (exists) {
      toast.error("ایمیل وارد شده تکراری میباشد!");
      throw "این ایمیل قبلا ثبت شده";
    }
    DB.users.push({ id: Date.now(), email, password });
    saveDB();
    toast.success("عملیات با موفقیت انجام شد");
    router.replace("/auth/sign-in");
  };
  return (
    <div className="relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative flex h-full flex-col p-10 dark:border-r">
        <div className="my-20 flex h-full w-full items-center">
          <AppFormProvider<RegisterFormType>
            methods={methods}
            onSubmit={onSubmit}
          >
            <section className="w-full">
              <Card className="mx-auto w-full shadow-xl md:w-3/5 lg:w-2/3 xl:w-[550px]">
                <div className="flex justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-15 w-15 text-green-700"
                  >
                    <defs>
                      <linearGradient
                        id="sanchaGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#22d3ee" />
                      </linearGradient>
                    </defs>
                    <circle cx="32" cy="32" r="26" opacity="0.35" />

                    <line x1="18" y1="40" x2="18" y2="24" />
                    <line x1="18" y1="40" x2="46" y2="40" />

                    <path d="M20 36 L26 30 L32 34 L38 26 L44 30" />

                    <circle cx="20" cy="36" r="1.8" />
                    <circle cx="26" cy="30" r="1.8" />
                    <circle cx="32" cy="34" r="1.8" />
                    <circle cx="38" cy="26" r="1.8" />
                    <circle cx="44" cy="30" r="1.8" />
                  </svg>
                  <h1 className="mt-2 mr-2 text-2xl font-bold">NOFITECH</h1>
                </div>
                <CardContent className="flex flex-col gap-3">
                  <FormInput
                    type="password"
                    name="email"
                    label="ایمیل"
                    required
                  />

                  <FormInput
                    type="password"
                    name="password"
                    label="رمز عبور"
                    required
                  />
                  <FormInput
                    type="password"
                    name="confirmPassword"
                    label="تکرار رمز عبور"
                    required
                  />

                  <Button
                    className="transform cursor-pointer transition duration-500 hover:-translate-y-0.5 hover:shadow-lg"
                    type="submit"
                  >
                    ثبت نام
                  </Button>
                </CardContent>
              </Card>
            </section>
          </AppFormProvider>
        </div>
      </div>
      <div className="bg-muted relative hidden h-full items-center justify-center p-4 lg:flex lg:p-8">
        <div className="flex w-full max-w-md flex-col items-center justify-center space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">خوش امدید 👋</h2>
          <h2 className="text-2xl font-bold tracking-tight">
            اگه قبلا ثبت نام کردی کلیک کن!
          </h2>
          <Button
            onClick={() => router.push("/auth/sign-in")}
            className="px-10 pt-2 cursor-pointer pb-4 w-[150px] text-lg "
          >
            ورود
          </Button>
        </div>
      </div>
    </div>
  );
}
