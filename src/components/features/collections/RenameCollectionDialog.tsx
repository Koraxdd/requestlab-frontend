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
import { useRenameCollection } from "@/hooks/collections/useRenameCollection"
import { useWorkspace } from "@/providers/WorkspaceProvider"
import { collectionRequestSchema } from "@/schemas/collection.schema"
import type { CollectionResponse } from "@/types/api.types"
import { useState } from "react"
import { toast } from "sonner"

type RenameCollectionDialogProps = {
    isOpen: boolean
    closeDialog: () => void
    collection: CollectionResponse
}

export default function RenameCollectionDialog({
    isOpen,
    closeDialog,
    collection,
}: RenameCollectionDialogProps) {
    const { mutate: renameCollection, isPending } = useRenameCollection()
    const [name, setName] = useState<string>(collection.name)

    const handleRenameCollection = () => {
        const result = collectionRequestSchema.safeParse({ name })

        if (!result.success) {
            toast.error(result.error.issues[0].message)
            setName(collection.name)
            return
        }

        renameCollection(
            { id: collection.id, request: result.data },
            {
                onSuccess: () => {
                    toast.success(
                        `Collection ${collection.name} renamed to ${name}`
                    )
                    closeDialog()
                },
                onError: () => {
                    toast.error("Failed to rename collection")
                },
            }
        )
    }

    return (
        <Dialog open={isOpen} onOpenChange={closeDialog}>
            <DialogContent className="bg-[#20252f] ring-[#424c60]">
                <DialogHeader>
                    <DialogTitle className="text-[#dfe6f3] text-lg font-semibold">
                        Rename collection
                    </DialogTitle>
                </DialogHeader>
                <div className="flex flex-col">
                    <label className="text-[#dfe6f3] text-sm">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 min-h-11 outline-none rounded-md border border-[#465169] bg-[#171b23] px-3 text-sm text-[#dfe6f3]"
                    />
                </div>
                <DialogFooter className="flex justify-end gap-2">
                    <button
                        onClick={closeDialog}
                        className="min-h-11 text-[#dfe6f3] rounded-md border border-[#424c60] px-4 text-sm hover:bg-white/5 cursor-pointer"
                    >
                        Cancel
                    </button>
                    <Button
                        onClick={handleRenameCollection}
                        size="lg"
                        className="bg-[#a8bcff] hover:bg-[#c0ceff] text-[#161e35]"
                        disabled={isPending || collection.name === name}
                    >
                        {isPending ? (
                            <>
                                <Spinner />
                                Saving name...
                            </>
                        ) : (
                            "Save name"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
