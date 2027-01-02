"use client"

import { renameCollection } from "@/lib/api/collections"
import { useApiFetch } from "@/lib/api/useApiFetch"
import type { CollectionRequest } from "@/schemas/collection.schema"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useRenameCollection() {
    const apiFetch = useApiFetch()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            id,
            request,
        }: {
            id: string
            request: CollectionRequest
        }) => renameCollection(apiFetch, id, request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["collections"] })
        },
    })
}
