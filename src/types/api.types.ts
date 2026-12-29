import { KeyValueRow } from "@/components/features/requests/RequestPanel"
import { RequestMethod } from "@/schemas/execute.schema"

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

export type HeaderRowData = Omit<KeyValueRow, "id">

export type JwtResponse = {
    accessToken: string
}

export type ExecuteResponse = {
    status: number
    headers: Record<string, string[]>
    body: string
    durationMs: number
}

export type CollectionResponse = {
    id: string
    name: string
}

export type SavedRequestResponse = {
    id: string
    collectionId: string
    name: string
    method: RequestMethod
    url: string
    headers: HeaderRowData[] | null
    body: string | null
}
