"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react"
import type { KeyValueRow } from "./RequestPanel"

type BulkEditDialogProps = {
    rows: KeyValueRow[]
    onApply: (rows: KeyValueRow[]) => void
}

export default function BulkEditDialog({ rows, onApply }: BulkEditDialogProps) {
    const [open, setOpen] = useState<boolean>(false)
    const [text, setText] = useState<string>("")

    const handleApply = () => {
        const rows = text
            .split("\n")
            .filter((line) => line.trim())
            .map((line) => {
                const index = line.indexOf(": ")
                return {
                    id: crypto.randomUUID(),
                    key: (index === -1 ? line : line.slice(0, index)).trim(),
                    value: (index === -1 ? line : line.slice(index + 1)).trim(),
                    enabled: true,
                }
            })

        onApply([
            ...rows,
            { id: crypto.randomUUID(), key: "", value: "", enabled: false },
        ])
        setOpen(false)
    }

    return (
        <Dialog
            open={open}
            onOpenChange={(open) => {
                if (open) {
                    setText(
                        rows
                            .filter((row) => row.key.trim())
                            .map((row) => `${row.key.trim()}: ${row.value}`)
                            .join("\n")
                    )
                }
                setOpen(open)
            }}
        >
            <DialogTrigger className="min-h-11 flex items-center justify-center rounded-md px-3 text-xs transition-colors hover:bg-white/5 text-[#949fb1] cursor-pointer">
                Bulk edit
            </DialogTrigger>
            <DialogContent className="bg-[#20252f] ring-[#424c60]">
                <DialogHeader>
                    <DialogTitle className="text-[#dfe6f3] text-lg font-semibold">
                        Bulk edit
                    </DialogTitle>
                </DialogHeader>
                <div>
                    <p className="mb-3 text-sm text-[#a6b3c8]">
                        One key: value pair per line.
                    </p>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="h-40 rounded border border-[#465169] bg-[#171b23] p-3 text-sm w-full outline-none text-[#dfe6f3]"
                    />
                </div>
                <DialogFooter>
                    <Button onClick={handleApply} className="w-full" size="lg">
                        Apply changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
