import type { AppError, ValidationErrorResponse } from "@/types/api.types"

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
