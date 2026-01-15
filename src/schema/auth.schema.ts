import { z } from "zod";

// export type UserRegistrationProps = {
//   type: string;
//   fullname: string;
//   email: string;
//   confirmEmail: string;
//   password: string;
//   confirmPassword: string;
//   otp: string;
// };

export const UserRegistrationSchema = z
  .object({
    type: z.string().min(1, { message: "Type is required" }),
    fullname: z
      .string()
      .min(4, { message: "Your full name must be at least 4 characters long" }),
    email: z.string().email({ message: "Incorrect email format" }),
    confirmEmail: z.string().email({ message: "Incorrect email format" }),
    password: z
      .string()
      .min(8, { message: "Your password must be at least 8 characters long" })
      .max(64, { message: "Your password cannot be longer than 64 characters" })
       .refine(
        (value)=>/^[a-zA-Z0-9_.-]*$/.test(value ?? ''),
        'password should contain only alphabets and numbers'
    ),
    confirmPassword: z.string(),
    otp: z.string().min(6, { message: "You must enter a 6 digit code" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.email === data.confirmEmail, {
    message: "Emails do not match",
    path: ["confirmEmail"],
  });

  
  // export type UserLoginProps={
  //   email:string
  //   password:string
  // }


  export const UserLoginSchema = z.object({
    email: z.string().email({ message: "You did not enter a valid email" }),
    password: z
      .string()
      .min(8, { message: "Your password must be atleast 8 characters long" })
      .max(64, {
        message: "Tour password can not be longer then 64 characters long ",
      }),
    code: z.string().optional(),
  });

export const ChangePasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, { message: "Your password must be at least 8 characters long" })
      .max(64, {
        message: "Your password can not be longer then 64 characters long",
      })
      .refine(
        (value) => /^[a-zA-Z0-9._-]*$/.test(value) ?? "",
        "password should contain only alphabets and numbers"
      ),
    confirmPassword: z.string(),
  })
  .refine((schema) => schema.password === schema.confirmPassword, {
    message: "passwords do not match",
    path: ["confirmPassword"],
  });
export type ChangePasswordProps = z.infer<typeof ChangePasswordSchema>;
export type UserLoginProps = z.infer<typeof UserLoginSchema>;
export type UserRegistrationProps = z.infer<typeof UserRegistrationSchema>;
