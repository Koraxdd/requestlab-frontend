"use client"

import { updateSavedRequest } from "@/lib/api/savedRequests"
import { useApiFetch } from "@/lib/api/useApiFetch"
import type { SavedRequestRequest } from "@/schemas/savedRequest"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdateSavedRequest() {
    const apiFetch = useApiFetch()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            id,
            request,
        }: {
            id: string
            request: SavedRequestRequest
        }) => updateSavedRequest(apiFetch, id, request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["requests"] })
        },
    })
}
