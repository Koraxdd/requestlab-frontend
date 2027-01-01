"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Spinner } from "@/components/ui/spinner"
import { useDeleteSavedRequest } from "@/hooks/requests/useDeleteSavedRequest"
import { useWorkspace } from "@/providers/WorkspaceProvider"
import type { SavedRequestResponse } from "@/types/api.types"
import { toast } from "sonner"

type DeleteRequestDialogProps = {
    isOpen: boolean
    closeDialog: () => void
    request: SavedRequestResponse
}

export default function DeleteRequestDialog({
    isOpen,
    closeDialog,
    request,
}: DeleteRequestDialogProps) {
    const { mutate: deleteRequest, isPending } = useDeleteSavedRequest()
    const { unloadRequest } = useWorkspace()

    const handleDeleteRequest = () => {
        deleteRequest(request.id, {
            onSuccess: () => {
                toast.success(`Request ${request.name} deleted`)
                unloadRequest()
                closeDialog()
            },
            onError: () => {
                toast.error("Failed to delete request")
            },
        })
    }

    return (
        <Dialog open={isOpen} onOpenChange={closeDialog}>
            <DialogContent className="bg-[#20252f] ring-[#424c60]">
                <DialogHeader>
                    <DialogTitle className="text-[#dfe6f3] text-lg font-semibold">
                        Delete request?
                    </DialogTitle>
                    <DialogDescription className="mt-1 wrap-break-word text-sm text-[#b9c5d8]">
                        "{request.name}" will be removed. This can't be undone.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="flex justify-end gap-2">
                    <button
                        onClick={closeDialog}
                        className="min-h-11 text-[#dfe6f3] rounded-md border border-[#424c60] px-4 text-sm hover:bg-white/5 cursor-pointer"
                    >
                        Cancel
                    </button>
                    <Button
                        onClick={handleDeleteRequest}
                        size="lg"
                        className="bg-[#842c44] hover:bg-white/5"
                        disabled={isPending}
                    >
                        {isPending ? (
                            <>
                                <Spinner />
                                Deleting request...
                            </>
                        ) : (
                            "Delete request"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
