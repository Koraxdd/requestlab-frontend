import { z } from "zod"

export const RegisterSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Name is required")
        .max(100, "Name is too long"),
    email: z
        .string()
        .trim()
        .pipe(z.email("Please enter a valid email address")),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(72, "Password can't exceed 72 characters"),
})

export type RegisterInput = z.infer<typeof RegisterSchema>
