export type ApiErrorResponse = {
    status: number
    message: string
}

export type ValidationErrorResponse = {
    status: number
    message: string
    errors: Record<string, string>
}

export type AppError = ApiErrorResponse | ValidationErrorResponse

export type JwtResponse = {
    accessToken: string
}
