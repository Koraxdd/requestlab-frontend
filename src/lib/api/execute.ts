import type { ExecuteRequest } from "@/schemas/execute.schema"
import { useApiFetch } from "./useApiFetch"
import { AppError, ExecuteResponse } from "@/types/api.types"

const apiFetch = useApiFetch()

export async function execute(
    request: ExecuteRequest
): Promise<AppError | ExecuteResponse> {
    const res = await apiFetch("/api/v1/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    })

    return res.json()
}
