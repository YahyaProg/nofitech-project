"use client";
import { useForm, UseFormProps, FieldValues } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup'

export const useAppForm = <TFormValues extends FieldValues = FieldValues>(
  props?: UseFormProps<TFormValues> & { schema?: any }
) => {
  const { schema, ...rest } = props || {};

  const methods = useForm<TFormValues>({
    mode: "onSubmit",
    resolver: schema ? yupResolver(schema) : undefined as any,
    
    ...rest,
  });

  return methods;
};