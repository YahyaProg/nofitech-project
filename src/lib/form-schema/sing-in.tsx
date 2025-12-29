import * as yup from "yup";
export const LoginSchema = yup.object({
  email: yup
    .string()
    .email("فرمت ایمیل ورودی صحیح نمی‌باشد")
    .required("وارد کردن ایمیل الزامی است"),

  password: yup
    .string()
    .required("وارد کردن رمز عبور الزامی است")
    .min(8, "حداقل ۸ کاراکتر لازم است")
    .matches(/[A-Z]/, "باید حداقل یک حرف بزرگ داشته باشد (A-Z)")
    .matches(/[a-z]/, "باید حداقل یک حرف کوچک داشته باشد (a-z)")
    .matches(/[0-9]/, "باید حداقل یک عدد داشته باشد (0-9)")
    .matches(
      /[^A-Za-z0-9]/,
      "باید حداقل یک نماد ویژه داشته باشد (مثل ! @ # $ % ^ & *)"
    ),

  // برای فیلدهای optional مثل locations یا role می‌تونی بعداً اضافه کنی
  // locations: yup.mixed().optional(),
  // role: yup.boolean().optional(),
});
export type LoginFormType = yup.InferType<typeof LoginSchema>;