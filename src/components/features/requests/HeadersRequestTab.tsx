"use client"

import { X } from "lucide-react"
import { type Dispatch, type SetStateAction } from "react"
import type { KeyValueRow } from "./RequestPanel"
import KeyValueTable from "./KeyValueTable"

const HEADINGS = ["key", "value"] as const

type HeadersRequestTabProps = {
    rows: KeyValueRow[]
    setRows: Dispatch<SetStateAction<KeyValueRow[]>>
}

export default function HeadersRequestTab({
    rows,
    setRows,
}: HeadersRequestTabProps) {
    return (
        <>
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-medium text-[#b1bacb]">
                    Request headers
                </h2>
            </div>
            <KeyValueTable rows={rows} setRows={setRows} />
        </>
    )
}
