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
import { useCreateCollection } from "@/hooks/useCreateCollection"
import { collectionRequestSchema } from "@/schemas/collection.schema"
import { useState } from "react"
import { toast } from "sonner"

type CreateCollectionDialogProps = {
    isOpen: boolean
    closeDialog: () => void
}

export default function CreateCollectionDialog({
    isOpen,
    closeDialog,
}: CreateCollectionDialogProps) {
    const [name, setName] = useState<string>("")
    const { mutate: createCollection, isPending } = useCreateCollection()

    const handleCreateCollection = () => {
        const result = collectionRequestSchema.safeParse({ name })

        if (!result.success) {
            toast.error(result.error.issues[0].message)
            return
        }

        createCollection(result.data, {
            onSuccess: () => {
                toast.success(`Collection ${result.data.name} created`)
                setName("")
                closeDialog()
            },
            onError: () => {
                toast.error("Failed to create collection")
            },
        })
    }

    return (
        <Dialog open={isOpen} onOpenChange={closeDialog}>
            <DialogContent className="bg-[#20252f] ring-[#424c60]">
                <DialogHeader>
                    <DialogTitle className="text-[#dfe6f3] text-lg font-semibold">
                        New collection
                    </DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-2.5">
                    <label className="text-[#dfe6f3]">Name</label>
                    <input
                        placeholder="My API"
                        onChange={(e) => setName(e.target.value)}
                        className="h-11 w-full rounded border border-[#465169] bg-[#171b23] px-3 outline-none text-[#dfe6f3]"
                    />
                </div>
                <DialogFooter>
                    <Button
                        onClick={handleCreateCollection}
                        size="lg"
                        className="w-full"
                        disabled={isPending}
                    >
                        {isPending ? (
                            <>
                                <Spinner />
                                Creating collection...
                            </>
                        ) : (
                            "Create collection"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
