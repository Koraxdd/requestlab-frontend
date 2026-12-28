"use client"

import {
    ChevronDown,
    ChevronRight,
    Clock,
    Folder,
    Globe,
    Plus,
    Trash,
} from "lucide-react"
import LogoutButton from "../ui/LogoutButton"
import Link from "next/link"
import { useCollections } from "@/hooks/useCollections"
import { useState } from "react"
import CreateCollectionDialog from "../features/collections/CreateCollectionDialog"

export default function Sidebar() {
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
    const { data: collections } = useCollections()

    return (
        <>
            <aside className="w-65 shrink-0 flex flex-col border-r border-[#2a2d36] bg-[#1b1e25]">
                <div className="flex items-center h-18 shrink-0 gap-2.5 px-5">
                    <span className="bg-[#6487f4] size-8 rounded-lg text-white flex items-center justify-center">
                        <Globe className="size-5" />
                    </span>
                    <span className="text-xl font-semibold tracking-[-0.5px] text-[#f1f3f8]">
                        Request Lab
                        <span className="text-[#7193ff]">.</span>
                    </span>
                    <span className="ml-auto rounded border border-[#39404e] px-1.5 py-0.5 text-[10px] tracking-wide text-[#a4adbc]">
                        BETA
                    </span>
                </div>
                <button className="cursor-pointer mx-3 mb-5 px-3 min-h-12 flex items-center gap-3 rounded-md border border-[#343844] bg-[#23262e] text-sm">
                    <span className="flex items-center justify-center size-7 rounded bg-[#333b51] text-xs font-semibold text-[#b2c5ff]">
                        AA
                    </span>
                    <span className="text-label">Personal workspace</span>
                    <ChevronDown className="text-[#8b95a7] ml-auto size-3.5" />
                </button>
                <div className="flex gap-1 px-3">
                    <Link
                        href="/"
                        className="min-h-11 flex items-center justify-center gap-2 flex-1 rounded-md px-3 text-sm transition-colors hover:bg-white/5 bg-[#2b3040] text-[#b3c6ff]"
                    >
                        <Folder className="size-4" />
                        Collections
                    </Link>
                    <Link
                        href="/history"
                        className="min-h-11 flex items-center justify-center gap-2 flex-1 rounded-md px-3 text-sm transition-colors hover:bg-white/5 text-[#a4adbd]"
                    >
                        <Clock className="size-4" />
                        History
                    </Link>
                </div>
                <div className="flex items-center justify-between px-5 text-xs font-semibold tracking-[1.4px] text-[#929bab] mt-4">
                    <span>COLLECTIONS</span>
                    <button
                        title="New collection"
                        onClick={() => setIsDialogOpen(true)}
                        className="flex items-center justify-center min-h-11 rounded-md px-3 transition-colors hover:bg-white/5 -mr-2 cursor-pointer"
                    >
                        <Plus className="size-4" />
                    </button>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto px-2">
                    {!collections?.length ? (
                        <div className="px-4 py-8 text-center text-sm text-[#a3adbf]">
                            <span className="mt-4">A place for your APIs.</span>
                            <button
                                onClick={() => setIsDialogOpen(true)}
                                className="inline-flex items-center justify-center min-h-11 rounded-md px-3 text-sm transition-colors cursor-pointer mt-2 hover:bg-white/5 text-[#9ab2ff]"
                            >
                                Create a collection
                            </button>
                        </div>
                    ) : (
                        collections.map(({ id, name }) => (
                            <div key={id} className="flex items-center">
                                <button className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2.5 text-sm hover:bg-white/5 cursor-pointer">
                                    <ChevronRight className="size-3 text-[#d4d8e1]" />
                                    <Folder className="size-4.25 text-[#d4d8e1]" />
                                    <span className="truncate text-[#d4d8e1]">
                                        {name}
                                    </span>
                                    <span className="text-xs text-[#a3adbf] ml-auto">
                                        0
                                    </span>
                                </button>
                                <button
                                    title={`Delete collection ${name}`}
                                    className="min-h-11 shrink-0 flex items-center justify-center rounded-md px-3 transition-colors hover:bg-white/5 cursor-pointer text-[#a7b0c0] hover:text-[#ffc1cb]"
                                >
                                    <Trash className="size-4" />
                                </button>
                            </div>
                        ))
                    )}
                    <button
                        onClick={() => setIsDialogOpen(true)}
                        className="min-h-11 w-full flex items-center justify-start gap-2 rounded-md px-3 text-sm transition-colors cursor-pointer hover:bg-white/5 mt-3 text-[#949fb2]"
                    >
                        <Plus className="size-3.75" />
                        New collection
                    </button>
                </div>
                <div className="px-3 pb-3 shrink-0 mt-auto">
                    <LogoutButton />
                </div>
            </aside>
            <CreateCollectionDialog
                isOpen={isDialogOpen}
                closeDialog={() => setIsDialogOpen(false)}
            />
        </>
    )
}
