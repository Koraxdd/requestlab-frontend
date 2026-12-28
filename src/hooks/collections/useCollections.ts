"use client"

import { fetchCollections } from "@/lib/api/collections"
import { useApiFetch } from "@/lib/api/useApiFetch"
import { useQuery } from "@tanstack/react-query"

export function useCollections() {
    const apiFetch = useApiFetch()

    return useQuery({
        queryKey: ["collections"],
        queryFn: () => fetchCollections(apiFetch),
    })
}
