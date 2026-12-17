"use client"

import { ArrowDown } from "lucide-react"
import { toast } from "sonner"

export default function DownloadResponseButton({ text }: { text?: string }) {
    const handleDownload = async () => {
        try {
            if (!text) {
                toast.error("No available response to download")
                return
            }

            const blob = new Blob([text], { type: "application/json" })
            const url = URL.createObjectURL(blob)

            const link = document.createElement("a")
            link.href = url
            link.download = "response.json"
            link.click()

            URL.revokeObjectURL(url)

            toast.success("Downloaded response!")
        } catch (e) {
            toast.error("Failed to download response. Try again.")
        }
    }

    return (
        <button
            title="Download response"
            onClick={() => handleDownload()}
            className="min-h-11 flex items-center justify-center gap-2 rounded-md px-3 text-sm transition-colors hover:bg-white/5 text-[#a4b0c5] cursor-pointer"
        >
            <ArrowDown className="size-4" />
        </button>
    )
}
