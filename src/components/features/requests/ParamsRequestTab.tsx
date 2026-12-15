"use client"

import type { Dispatch, SetStateAction } from "react"
import type { KeyValueRow } from "./RequestPanel"
import KeyValueTable from "./KeyValueTable"

type ParamsRequestTabProps = {
    rows: KeyValueRow[]
    setRows: Dispatch<SetStateAction<KeyValueRow[]>>
    setUrl: Dispatch<SetStateAction<string>>
}

export default function ParamsRequestTab({
    rows,
    setRows,
    setUrl,
}: ParamsRequestTabProps) {
    return (
        <>
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-medium text-[#b1bacb]">
                    Query parameters
                </h2>
                <button className="min-h-11 flex items-center justify-center rounded-md px-3 text-xs transition-colors hover:bg-white/5 text-[#949fb1] cursor-pointer">
                    Bulk edit
                </button>
            </div>
            <KeyValueTable rows={rows} setRows={setRows} setUrl={setUrl} />
        </>
    )
}
