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
import { useDeleteCollection } from "@/hooks/collections/useDeleteCollection"
import { useWorkspace } from "@/providers/WorkspaceProvider"
import type { CollectionResponse } from "@/types/api.types"
import { toast } from "sonner"

type DeleteCollectionDialogProps = {
    isOpen: boolean
    closeDialog: () => void
    collection: CollectionResponse
    requestsAmount: number
    needsUnload: boolean
}

export default function DeleteCollectionDialog({
    isOpen,
    closeDialog,
    collection,
    requestsAmount,
    needsUnload,
}: DeleteCollectionDialogProps) {
    const { mutate: deleteCollection, isPending } = useDeleteCollection()
    const { unloadRequest } = useWorkspace()

    const handleDeleteCollection = () => {
        deleteCollection(collection.id, {
            onSuccess: () => {
                toast.success(`Collection ${collection.name} deleted`)
                if (needsUnload) {
                    unloadRequest()
                }
                closeDialog()
            },
            onError: () => {
                toast.error("Failed to delete collection")
            },
        })
    }

    return (
        <Dialog open={isOpen} onOpenChange={closeDialog}>
            <DialogContent className="bg-[#20252f] ring-[#424c60]">
                <DialogHeader>
                    <DialogTitle className="text-[#dfe6f3] text-lg font-semibold">
                        Delete collection?
                    </DialogTitle>
                    <DialogDescription className="mt-1 wrap-break-word text-sm text-[#b9c5d8]">
                        {requestsAmount > 0
                            ? `"${collection.name}" will be removed along with ${requestsAmount === 1 ? "1 saved request." : `${requestsAmount} saved requests.`}`
                            : `"${collection.name}" will be removed.`}{" "}
                        This can't be undone.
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
                        onClick={handleDeleteCollection}
                        size="lg"
                        className="bg-[#842c44] hover:bg-white/5"
                        disabled={isPending}
                    >
                        {isPending ? (
                            <>
                                <Spinner />
                                Deleting collection...
                            </>
                        ) : (
                            "Delete collection"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
