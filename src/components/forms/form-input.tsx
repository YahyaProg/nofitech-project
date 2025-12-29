// 'use client';

// import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
// import {
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage
// } from '@/components/ui/form';
// import { Input } from '@/components/ui/input';
// import { BaseFormFieldProps } from '@/types/base-form';

// interface FormInputProps<
//   TFieldValues extends FieldValues = FieldValues,
//   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
// > extends BaseFormFieldProps<TFieldValues, TName> {
//   type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
//   placeholder?: string;
//   step?: string | number;
//   min?: string | number;
//   max?: string | number;
// }

// function FormInput<
//   TFieldValues extends FieldValues = FieldValues,
//   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
// >({
//   // control,
//   name,
//   label,
//   description,
//   required,
//   type = 'text',
//   placeholder,
//   step,
//   min,
//   max,
//   disabled,
//   className
// }: FormInputProps<TFieldValues, TName>) {
//     const {
//     control,
//   } = useFormContext();
//   return (
//     <FormField
//       control={control}
//       name={name}
      
//       render={({ field }) => (
//         <FormItem className={className}>
//           {label && (
//             <FormLabel>
//               {label}
//               {required && <span className='ml-1 text-red-500'>*</span>}
//             </FormLabel>
//           )}
//           <FormControl>
//             <Input
//               type={type}
//               placeholder={placeholder}
//               step={step}
//               min={min}
//               max={max}
//               disabled={disabled}
//               {...field}
//               onChange={(e) => {
//                 if (type === 'number') {
//                   const value = e.target.value;
//                   field.onChange(value === '' ? undefined : parseFloat(value));
//                 } else {
//                   field.onChange(e.target.value);
//                 }
//               }}
//             />
//           </FormControl>
//           {description && <FormDescription>{description}</FormDescription>}
//           <FormMessage />
//         </FormItem>
//       )}
//     />
//   );
// }

// export { FormInput };
import { FieldPath, FieldValues, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField as BaseFormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { BaseFormFieldProps } from "@/types/base-form";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
interface FormInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends BaseFormFieldProps<TFieldValues, TName> {
  type?: "text" | "email" | "password" | "number" | "tel" | "url";
  placeholder?: string;
  step?: string | number;
  min?: string | number;
  max?: string | number;
}

function FormInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  description,
  required,
  type = "text",
  placeholder,
  step,
  min,
  max,
  disabled,
  className
}: FormInputProps<TFieldValues, TName>) {
  // دریافت control از context
  const { control } = useFormContext<TFieldValues>();
const [showPassword, setShowPassword] = useState(false);
const isPassword = type === "password";
  return (
    <BaseFormField
      name={name}
      control={control} // کنترل از context میاد
      render={({ field }) => (
        <FormItem className={className}>
          {label && (
            <FormLabel>
              {required && <span className="mr-1 text-amber-700">*</span>}
              {label}
            </FormLabel>
          )}
        <FormControl>
  <div className="relative">
    <Input
      type={isPassword ? (showPassword ? "text" : "password") : type}
      placeholder={placeholder}
      step={step}
      min={min}
      max={max}
      disabled={disabled}
      {...field}
      onChange={(e) => {
        if (type === "number") {
          const value = e.target.value;
          field.onChange(value === "" ? undefined : parseFloat(value));
        } else {
          field.onChange(e.target.value);
        }
      }}
      className={isPassword ? "pl-10" : ""}
    />

    {isPassword && (
      <button
        type="button"
        onClick={() => setShowPassword(prev => !prev)}
        className="absolute inset-y-0 left-2 flex items-center text-muted-foreground hover:text-foreground"
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    )}
  </div>
</FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export { FormInput };