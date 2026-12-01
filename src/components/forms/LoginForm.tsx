"use client"

import { useForm } from "react-hook-form"
import { FieldGroup } from "../ui/field"
import FormField from "./form-fields/FormField"
import { type LoginInput, LoginSchema } from "@/schemas/login.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import FormPasswordField from "./form-fields/FormPasswordField"
import { Button } from "../ui/button"
import { toast } from "sonner"
import { login } from "@/lib/api/auth"
import { isAppError, isValidationError } from "@/lib/utils/errors"
import { useAppDispatch } from "@/lib/stores/hooks"
import { setAccessToken } from "@/lib/stores/authSlice"
import { useRouter } from "next/navigation"

export default function LoginForm() {
    const router = useRouter()
    const dispatch = useAppDispatch()

    const form = useForm<LoginInput>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const onSubmit = async (data: LoginInput) => {
        try {
            const result = await login(data)

            if (isAppError(result)) {
                if (isValidationError(result)) {
                    for (const [field, message] of Object.entries(
                        result.errors
                    )) {
                        form.setError(field as keyof LoginInput, {
                            type: "server",
                            message,
                        })
                    }
                    return
                }

                toast.error(result.message)
                return
            }

            dispatch(setAccessToken(result.accessToken))
            router.push("/")
        } catch (e) {
            toast.error("Failed to log in. Try again.")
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
                    name="email"
                    label="Email address"
                    placeholder="you@example.com"
                    type="email"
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
                Sign in
            </Button>
        </form>
    )
}
