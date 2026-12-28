import type { CollectionResponse } from "@/types/api.types"
import type { ApiFetch } from "./useApiFetch"

export async function fetchCollections(
    apiFetch: ApiFetch
): Promise<CollectionResponse[]> {
    const res = await apiFetch("/api/v1/collections")

    if (!res.ok) {
        throw new Error("Failed to fetch collections")
    }

    return res.json()
}
