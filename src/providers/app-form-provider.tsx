import { FormProvider, UseFormReturn, FieldValues } from "react-hook-form";
import { ReactNode } from "react";

interface AppFormProviderProps<TFormValues extends FieldValues> {
  methods: UseFormReturn<TFormValues>;
  onSubmit: (data: TFormValues) => void;
  className?: string;
  children: ReactNode;
}

export const AppFormProvider = <TFormValues extends FieldValues>({
  methods,
  onSubmit,
  className,
  children,
}: AppFormProviderProps<TFormValues>) => {
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className={className ? className : "contents"} // ✅ اگر کلاس مخصوص دادی هم ساپورت می‌کنه
      >
        {children}
      </form>
    </FormProvider>
  );
};