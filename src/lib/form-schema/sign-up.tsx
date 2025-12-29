import * as yup from "yup";

export const RegisterSchema = yup
  .object({
    email: yup
      .string()
      .email("فرمت ایمیل ورودی صحیح نمی‌باشد")
      .required("وارد کردن ایمیل الزامی است"),

    password: yup
      .string()
      .required("لطفا رمز عبور را وارد نمایید")
      .min(8, "حداقل ۸ کاراکتر لازم است")
      .matches(/[A-Z]/, "باید حداقل یک حرف بزرگ داشته باشد")
      .matches(/[a-z]/, "باید حداقل یک حرف کوچک داشته باشد")
      .matches(/[0-9]/, "باید حداقل یک عدد داشته باشد")
      .matches(/[^A-Za-z0-9]/, "باید حداقل یک نماد ویژه داشته باشد"),

    confirmPassword: yup
      .string()
      .required("لطفا تکرار رمز عبور را وارد نمایید")
      .oneOf([yup.ref("password")], "تکرار رمز عبور با رمز عبور مطابقت ندارد"),
  })
  .required();

export type RegisterFormType = yup.InferType<typeof RegisterSchema>;
