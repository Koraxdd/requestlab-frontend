import type { AppError, ValidationErrorResponse } from "@/types/api.types"
import type { FieldValues, Path, UseFormSetError } from "react-hook-form"
import { toast } from "sonner"

export function isAppError(data: unknown): data is AppError {
    return (
        typeof data === "object" &&
        data !== null &&
        "status" in data &&
        "message" in data
    )
}

export function isValidationError(
    data: AppError
): data is ValidationErrorResponse {
    return (
        "errors" in data &&
        typeof data.errors === "object" &&
        data.errors !== null
    )
}

export function handleFormErrors<T extends FieldValues>(
    error: AppError,
    setError: UseFormSetError<T>
): void {
    if (isValidationError(error)) {
        for (const [field, message] of Object.entries(error.errors)) {
            setError(field as Path<T>, {
                type: "server",
                message,
            })
        }
        return
    }

    toast.error(error.message)
}
