"use client"

import { Copy } from "lucide-react"
import { toast } from "sonner"

export default function CopyResponseButton({ text }: { text?: string }) {
    const handleCopy = async () => {
        try {
            if (!text) {
                toast.error("No available response to copy")
                return
            }

            await navigator.clipboard.writeText(text)
            toast.success("Copied response!")
        } catch (e) {
            toast.error("Failed to copy response. Try again.")
        }
    }

    return (
        <button
            title="Copy response"
            onClick={() => handleCopy()}
            className="min-h-11 flex items-center justify-center gap-2 rounded-md px-3 text-sm transition-colors hover:bg-white/5 text-[#a4b0c5] cursor-pointer"
        >
            <Copy className="size-3.75" />
        </button>
    )
}
