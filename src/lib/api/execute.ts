import type { ExecuteRequest } from "@/schemas/execute.schema"
import type { AppError, ExecuteResponse } from "@/types/api.types"
import type { ApiFetch } from "./useApiFetch"

export async function execute(
    apiFetch: ApiFetch,
    request: ExecuteRequest
): Promise<AppError | ExecuteResponse> {
    const res = await apiFetch("/api/v1/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    })

    return res.json()
}
