"use client"

import { deleteCollection } from "@/lib/api/collections"
import { useApiFetch } from "@/lib/api/useApiFetch"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useDeleteCollection() {
    const apiFetch = useApiFetch()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteCollection(apiFetch, id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["collections"] })
        },
    })
}
