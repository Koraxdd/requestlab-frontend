import type { CollectionResponse } from "@/types/api.types"
import { ChevronRight, Folder, Trash } from "lucide-react"
import DeleteCollectionDialog from "./DeleteCollectionDialog"
import { useState } from "react"

export default function Collection({
    collection,
}: {
    collection: CollectionResponse
}) {
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    return (
        <div className="flex items-center">
            <button className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2.5 text-sm hover:bg-white/5 cursor-pointer">
                <ChevronRight className="size-3 text-[#d4d8e1]" />
                <Folder className="size-4.25 text-[#d4d8e1]" />
                <span className="truncate text-[#d4d8e1]">
                    {collection.name}
                </span>
                <span className="text-xs text-[#a3adbf] ml-auto">0</span>
            </button>
            <button
                title={`Delete collection ${collection.name}`}
                onClick={() => setIsDialogOpen(true)}
                className="min-h-11 shrink-0 flex items-center justify-center rounded-md px-3 transition-colors hover:bg-white/5 cursor-pointer text-[#a7b0c0] hover:text-[#ffc1cb]"
            >
                <Trash className="size-4" />
            </button>
            <DeleteCollectionDialog
                isOpen={isDialogOpen}
                closeDialog={() => setIsDialogOpen(false)}
                collection={collection}
            />
        </div>
    )
}
