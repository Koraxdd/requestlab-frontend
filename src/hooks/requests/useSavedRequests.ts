"use client"

import { fetchSavedRequests } from "@/lib/api/savedRequests"
import { useApiFetch } from "@/lib/api/useApiFetch"
import { useQuery } from "@tanstack/react-query"

export function useSavedRequests(collectionId: string) {
    const apiFetch = useApiFetch()

    return useQuery({
        queryKey: ["requests"],
        queryFn: () => fetchSavedRequests(apiFetch, collectionId),
    })
}
