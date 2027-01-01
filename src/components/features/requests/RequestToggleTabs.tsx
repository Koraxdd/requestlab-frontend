"use client"

import { useWorkspace } from "@/providers/WorkspaceProvider"
import { Plus } from "lucide-react"
import { METHODS } from "./RequestUrlBar"

export default function RequestToggleTabs() {
    const { method, name, unloadRequest } = useWorkspace()

    const methodColor = METHODS.find((m) => m.title === method)?.color

    return (
        <div className="flex min-h-11 shrink-0 border-b border-[#30343f] bg-[#191c22]">
            <div className="flex min-w-0 items-center gap-2 border-r border-t-2 border-[#30343f] border-t-[#7393ff] px-3 text-sm">
                <span className={methodColor}>{method}</span>
                <span className="truncate text-[#d4d8e1]">
                    {name || "Untitled request"}
                </span>
            </div>
            <button
                onClick={unloadRequest}
                className="min-w-0 flex items-center justify-center gap-2 rounded-md px-3 text-sm transition-colors cursor-pointer hover:bg-white/5 shrink-0 text-[#b4c7ff]"
            >
                <Plus className="size-4.25" />
                New request
            </button>
        </div>
    )
}
