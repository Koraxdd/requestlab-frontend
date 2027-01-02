import type { CollectionResponse } from "@/types/api.types"
import type { ApiFetch } from "./useApiFetch"
import type { CollectionRequest } from "@/schemas/collection.schema"

export async function fetchCollections(
    apiFetch: ApiFetch
): Promise<CollectionResponse[]> {
    const res = await apiFetch("/api/v1/collections")

    if (!res.ok) {
        throw new Error("Failed to fetch collections")
    }

    return res.json()
}

export async function createCollection(
    apiFetch: ApiFetch,
    request: CollectionRequest
): Promise<CollectionResponse> {
    const res = await apiFetch("/api/v1/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    })

    if (!res.ok) {
        throw new Error("Failed to create collection")
    }

    return res.json()
}

export async function renameCollection(
    apiFetch: ApiFetch,
    id: string,
    request: CollectionRequest
): Promise<CollectionResponse> {
    const res = await apiFetch(`/api/v1/collections/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    })

    if (!res.ok) {
        throw new Error("Failed to rename collection")
    }

    return res.json()
}

export async function deleteCollection(
    apiFetch: ApiFetch,
    id: string
): Promise<void> {
    const res = await apiFetch(`/api/v1/collections/${id}`, {
        method: "DELETE",
    })

    if (!res.ok) {
        throw new Error("Failed to delete collection")
    }
}
