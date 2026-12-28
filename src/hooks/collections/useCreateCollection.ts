"use client"

import { createCollection } from "@/lib/api/collections"
import { useApiFetch } from "@/lib/api/useApiFetch"
import type { CollectionRequest } from "@/schemas/collection.schema"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateCollection() {
    const apiFetch = useApiFetch()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (request: CollectionRequest) =>
            createCollection(apiFetch, request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["collections"] })
        },
    })
}
