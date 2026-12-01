"use client"

import { type RegisterInput, RegisterSchema } from "@/schemas/register.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { FieldGroup } from "../ui/field"
import FormField from "./form-fields/FormField"
import FormPasswordField from "./form-fields/FormPasswordField"
import { Button } from "../ui/button"
import { toast } from "sonner"
import { register } from "@/lib/api/auth"
import { isAppError, isValidationError } from "@/lib/utils/errors"
import { useRouter } from "next/navigation"

export default function RegisterForm() {
    const router = useRouter()

    const form = useForm<RegisterInput>({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    })

    const onSubmit = async (data: RegisterInput) => {
        try {
            const result = await register(data)

            if (result && isAppError(result)) {
                if (isValidationError(result)) {
                    for (const [field, message] of Object.entries(
                        result.errors
                    )) {
                        form.setError(field as keyof RegisterInput, {
                            type: "server",
                            message,
                        })
                    }
                    return
                }

                toast.error(result.message)
                return
            }

            toast.success("Account created! Please log in.")
            form.reset()
            router.push("/login")
        } catch (e) {
            toast.error("Failed to register. Try again.")
        }
    }

    return (
        <form
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8"
        >
            <FieldGroup>
                <FormField
                    type="text"
                    name="name"
                    label="Name"
                    placeholder="John Smith"
                    control={form.control}
                />
                <FormField
                    type="email"
                    name="email"
                    label="Email"
                    placeholder="you@example.com"
                    control={form.control}
                />
                <FormPasswordField
                    name="password"
                    label="Password"
                    placeholder="At least 8 characters"
                    control={form.control}
                />
            </FieldGroup>
            <Button type="submit" size="lg" className="w-full mt-5">
                Sign up
            </Button>
        </form>
    )
}
