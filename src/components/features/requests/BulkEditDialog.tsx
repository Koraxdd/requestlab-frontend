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
}

export default function BulkEditDialog({ rows }: BulkEditDialogProps) {
    const [open, setOpen] = useState<boolean>(false)
    const [text, setText] = useState<string>("")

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
                <DialogFooter className="">
                    <Button className="w-full" size="lg">
                        Apply changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
