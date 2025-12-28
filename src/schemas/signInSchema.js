import { z } from 'zod'

export const passwordValidation = z
    .string()
    .min(6, "minimum length is 6 chars");
export const signInValidationSchema = z.object({
    email: z.email({ message: "Invalid Email Address" }),
    password: passwordValidation,
})