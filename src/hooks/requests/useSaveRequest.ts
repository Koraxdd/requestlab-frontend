"use client"

import { saveRequest } from "@/lib/api/savedRequests"
import { useApiFetch } from "@/lib/api/useApiFetch"
import type { SavedRequestRequest } from "@/schemas/savedRequest"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useSaveRequest() {
    const apiFetch = useApiFetch()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            collectionId,
            request,
        }: {
            collectionId: string
            request: SavedRequestRequest
        }) => saveRequest(apiFetch, collectionId, request),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["requests", variables.collectionId],
            })
        },
    })
}
