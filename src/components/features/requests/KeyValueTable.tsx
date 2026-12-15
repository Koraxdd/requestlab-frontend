"use client"

import type { Dispatch, SetStateAction } from "react"
import type { KeyValueRow } from "./RequestPanel"
import { X } from "lucide-react"
import { setParams } from "@/lib/utils/requests/setParams"

const HEADINGS = ["key", "value"] as const

type KeyValueTableProps = {
    rows: KeyValueRow[]
    setRows: Dispatch<SetStateAction<KeyValueRow[]>>
    setUrl?: Dispatch<SetStateAction<string>>
}

export default function KeyValueTable({
    rows,
    setRows,
    setUrl,
}: KeyValueTableProps) {
    const updateRow = (id: string, changes: Partial<KeyValueRow>) => {
        const newRows = rows.map((row) =>
            row.id === id ? { ...row, ...changes } : row
        )
        setRows(newRows)
        setUrl?.((prev) => setParams(prev, newRows))
    }

    const addRow = () => {
        setRows((prev) => [
            ...prev,
            { id: crypto.randomUUID(), key: "", value: "", enabled: false },
        ])
    }

    const removeRow = (id: string) => {
        const newRows = rows.filter((row) => row.id !== id)
        setRows(newRows)
        setUrl?.((prev) => setParams(prev, newRows))
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-120 border-collapse text-left text-sm">
                <thead className="bg-[#1c1f26] text-[#929baa]">
                    <tr>
                        <th className="w-11 border-y border-[#2c303a]"></th>
                        {HEADINGS.map((heading) => (
                            <th
                                key={heading}
                                className="h-10 border border-[#2c303a] px-3 font-normal capitalize"
                            >
                                {heading}
                            </th>
                        ))}
                        <th className="w-10 border-y border-[#2c303a]"></th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={row.id}>
                            <td className="border-b border-[#292d36] text-center">
                                <input
                                    type="checkbox"
                                    checked={row.enabled}
                                    onChange={(e) => {
                                        updateRow(row.id, {
                                            enabled: e.target.checked,
                                        })

                                        if (
                                            e.target.checked &&
                                            index === rows.length - 1
                                        ) {
                                            addRow()
                                        }
                                    }}
                                    className="size-3.5 accent-[#6487f4]"
                                />
                            </td>
                            {HEADINGS.map((heading) => (
                                <td
                                    key={heading}
                                    className="border border-[#292d36]"
                                >
                                    <input
                                        type="text"
                                        value={row[heading]}
                                        onChange={(e) => {
                                            updateRow(row.id, {
                                                [heading]: e.target.value,
                                                enabled: true,
                                            })

                                            if (
                                                e.target.value !== "" &&
                                                index === rows.length - 1
                                            ) {
                                                addRow()
                                            }
                                        }}
                                        className="h-11 w-full min-w-0 px-3 outline-none placeholder:text-[#737c8b] text-[#c9ced8]"
                                        placeholder={
                                            heading === "key"
                                                ? "Add key"
                                                : "Add value"
                                        }
                                    />
                                </td>
                            ))}
                            <td className="border-b border-[#292d36]">
                                {index !== rows.length - 1 && (
                                    <button
                                        onClick={() => removeRow(row.id)}
                                        className="min-h-11 flex items-center justify-center rounded-md px-3 transition-colors hover:bg-white/5 text-[#949fb1] cursor-pointer"
                                    >
                                        <X className="size-3.25" />
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
