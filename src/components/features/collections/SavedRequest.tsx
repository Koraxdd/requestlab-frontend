"use client"

import type { SavedRequestResponse } from "@/types/api.types"
import { Trash } from "lucide-react"
import DeleteRequestDialog from "./DeleteRequestDialog"
import { useState } from "react"
import { METHODS } from "../requests/RequestUrlBar"
import { useWorkspace } from "@/providers/WorkspaceProvider"
import { cn } from "cn"

export default function SavedRequest({
    request,
}: {
    request: SavedRequestResponse
}) {
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
    const { loadRequest, loadedRequestId } = useWorkspace()

    const methodColor = METHODS.find(
        (method) => method.title === request.method
    )?.color

    return (
        <>
            <div
                className={cn(
                    "my-0.5 flex items-center rounded text-[#e4eaff]",
                    loadedRequestId === request.id && "bg-[#29344e]"
                )}
            >
                <button
                    onClick={() => loadRequest(request)}
                    className="min-h-11 flex min-w-0 flex-1 items-center gap-2 rounded pl-6 text-left text-sm hover:bg-white/5 transition-colors cursor-pointer"
                >
                    <span
                        className={`w-10 shrink-0 text-xs font-semibold ${methodColor}`}
                    >
                        {request.method}
                    </span>
                    <span className="truncate">{request.name}</span>
                </button>
                <button
                    title={`Delete request ${request.name}`}
                    onClick={() => setIsDialogOpen(true)}
                    className="min-h-11 w-11 shrink-0 flex items-center justify-center rounded-md px-3 transition-colors hover:bg-white/5 cursor-pointer text-[#a7b0c0] hover:text-[#ffc1cb]"
                >
                    <Trash className="size-3.5" />
                </button>
            </div>
            <DeleteRequestDialog
                isOpen={isDialogOpen}
                closeDialog={() => setIsDialogOpen(false)}
                request={request}
            />
        </>
    )
}
