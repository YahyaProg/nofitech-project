import { QueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
export const makeQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        retry: false,
      },
      mutations: {
        onError: (error: any) => {
          const isValidationErrorEmpty =
            error?.response?.data?.validationErrors === null;

          if (!isValidationErrorEmpty) {
            error?.response?.data?.validationErrors?.forEach((item: any) => {
              item.errors?.forEach((err: any) => {
                toast.error(err);
              });
            });
          } else {
            toast.error(
              error?.response?.data?.message ||
                "خطایی در برقراری ارتباط با سرور پیش آمده"
            );
          }
        },
      },
    },
  });
