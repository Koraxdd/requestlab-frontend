"use client"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Eye, EyeClosed } from "lucide-react"
import { useState } from "react"
import {
    type Control,
    Controller,
    type FieldValues,
    type Path,
} from "react-hook-form"

type FormPasswordFieldProps<T extends FieldValues> = {
    name: Path<T>
    label: string
    placeholder: string
    control: Control<T>
    autoComplete?: string
}

export default function FormPasswordField<T extends FieldValues>({
    name,
    label,
    placeholder,
    control,
    autoComplete,
}: FormPasswordFieldProps<T>) {
    const [showPassword, setShowPassword] = useState<boolean>(false)

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="text-[#d4d8e1]">
                        {label}
                    </FieldLabel>
                    <div className="relative">
                        <Input
                            {...field}
                            id={field.name}
                            type={!showPassword ? "password" : "text"}
                            aria-invalid={fieldState.invalid}
                            placeholder={placeholder}
                            autoComplete={autoComplete}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute top-1/2 right-3 -translate-y-1/2 text-[#d4d8e1] cursor-pointer hover:opacity-70 transition-opacity"
                        >
                            {!showPassword ? (
                                <Eye className="size-4" />
                            ) : (
                                <EyeClosed className="size-4" />
                            )}
                        </button>
                    </div>
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    )
}
