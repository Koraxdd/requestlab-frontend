"use client"

import { deleteSavedRequest } from "@/lib/api/savedRequests"
import { useApiFetch } from "@/lib/api/useApiFetch"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useDeleteSavedRequest() {
    const apiFetch = useApiFetch()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteSavedRequest(apiFetch, id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["requests"] })
        },
    })
}
