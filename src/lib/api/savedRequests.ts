import type { SavedRequestResponse } from "@/types/api.types"
import type { ApiFetch } from "./useApiFetch"
import type { SavedRequestRequest } from "@/schemas/savedRequest"

export async function saveRequest(
    apiFetch: ApiFetch,
    id: string,
    request: SavedRequestRequest
): Promise<SavedRequestResponse> {
    const res = await apiFetch(`/api/v1/collections/${id}/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    })

    if (!res.ok) {
        throw new Error("Failed to save request")
    }

    return res.json()
}

export async function fetchSavedRequests(
    apiFetch: ApiFetch,
    id: string
): Promise<SavedRequestResponse[]> {
    const res = await apiFetch(`/api/v1/collections/${id}/requests`)

    if (!res.ok) {
        throw new Error("Failed to fetch saved requests")
    }

    return res.json()
}

export async function deleteSavedRequest(
    apiFetch: ApiFetch,
    id: string
): Promise<void> {
    const res = await apiFetch(`/api/v1/requests/${id}`, { method: "DELETE" })

    if (!res.ok) {
        throw new Error("Failed to delete request")
    }
}

export async function updateSavedRequest(
    apiFetch: ApiFetch,
    id: string,
    request: SavedRequestRequest
): Promise<SavedRequestResponse> {
    const res = await apiFetch(`/api/v1/requests/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    })

    if (!res.ok) {
        throw new Error("Failed to update request")
    }

    return res.json()
}
