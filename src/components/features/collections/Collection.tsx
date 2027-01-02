"use client"

import type { CollectionResponse } from "@/types/api.types"
import { ChevronRight, Folder, Pencil, Trash } from "lucide-react"
import DeleteCollectionDialog from "./DeleteCollectionDialog"
import { useMemo, useState } from "react"
import { useSavedRequests } from "@/hooks/requests/useSavedRequests"
import { cn } from "cn"
import SavedRequest from "./SavedRequest"
import { useWorkspace } from "@/providers/WorkspaceProvider"
import RenameCollectionDialog from "./RenameCollectionDialog"

export default function Collection({
    collection,
}: {
    collection: CollectionResponse
}) {
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false)
    const [isRenameDialogOpen, setIsRenameDialogOpen] = useState<boolean>(false)
    const [isExpanded, setIsExpanded] = useState<boolean>(false)
    const { data: savedRequests = [] } = useSavedRequests(collection.id)
    const { loadedRequestId } = useWorkspace()

    const needsUnload = useMemo(() => {
        return savedRequests.some((request) => request.id === loadedRequestId)
    }, [savedRequests, loadedRequestId])

    return (
        <>
            <div className="flex items-center">
                <button
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2.5 text-sm hover:bg-white/5 cursor-pointer"
                >
                    <ChevronRight
                        className={cn(
                            "size-3 text-[#d4d8e1] transition-transform duration-200 ease-in-out",
                            isExpanded && "rotate-90"
                        )}
                    />
                    <Folder className="size-4.25 text-[#d4d8e1]" />
                    <span className="truncate text-[#d4d8e1]">
                        {collection.name}
                    </span>
                    <span className="text-xs text-[#a3adbf] ml-auto">
                        {savedRequests.length}
                    </span>
                </button>
                <button
                    title={`Rename collection ${collection.name}`}
                    onClick={() => setIsRenameDialogOpen(true)}
                    className="flex min-h-11 items-center justify-center rounded-md px-3 transition-colors hover:bg-white/5 cursor-pointer shrink-0 w-11 text-[#a7b0c0] hover:text-[#c2d0ff]"
                >
                    <Pencil className="size-3.5" />
                </button>
                <button
                    title={`Delete collection ${collection.name}`}
                    onClick={() => setIsDeleteDialogOpen(true)}
                    className="min-h-11 w-11 shrink-0 flex items-center justify-center rounded-md px-3 transition-colors hover:bg-white/5 cursor-pointer text-[#a7b0c0] hover:text-[#ffc1cb]"
                >
                    <Trash className="size-3.5" />
                </button>
            </div>
            {isExpanded &&
                (savedRequests.length > 0 ? (
                    savedRequests.map((request) => (
                        <SavedRequest key={request.id} request={request} />
                    ))
                ) : (
                    <p className="py-2 pl-8 text-sm text-[#a3adbf]">
                        No saved requests
                    </p>
                ))}
            <DeleteCollectionDialog
                isOpen={isDeleteDialogOpen}
                closeDialog={() => setIsDeleteDialogOpen(false)}
                collection={collection}
                requestsAmount={savedRequests.length}
                needsUnload={needsUnload}
            />
            <RenameCollectionDialog
                isOpen={isRenameDialogOpen}
                closeDialog={() => setIsRenameDialogOpen(false)}
                collection={collection}
            />
        </>
    )
}
