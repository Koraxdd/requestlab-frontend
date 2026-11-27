"use client"

import { useForm } from "react-hook-form"
import { FieldGroup } from "../ui/field"
import FormField from "./form-fields/FormField"
import { LoginInput, LoginSchema } from "@/schemas/login.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import FormPasswordField from "./form-fields/FormPasswordField"
import { Button } from "../ui/button"

export default function LoginForm() {
    const form = useForm<LoginInput>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const onSubmit = async (data: LoginInput) => {}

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
                <Button type="submit" size="lg">
                    Sign in
                </Button>
            </FieldGroup>
        </form>
    )
}
