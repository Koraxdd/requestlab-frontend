"use client"

import { useState } from "react"
import RequestUrlBar from "./RequestUrlBar"
import { cn } from "cn"
import type { ExecuteResponse } from "@/types/api.types"
import BodyRequestTab from "./BodyRequestTab"
import HeadersRequestTab from "./HeadersRequestTab"
import ParamsRequestTab from "./ParamsRequestTab"
import { Save } from "lucide-react"

const REQUEST_TABS = ["params", "headers", "body"] as const

type RequestTab = (typeof REQUEST_TABS)[number]

export type KeyValueRow = {
    id: string
    key: string
    value: string
    enabled: boolean
}

export default function RequestPanel({
    setResponse,
}: {
    setResponse: (response: ExecuteResponse) => void
}) {
    const emptyRow = () => ({
        id: crypto.randomUUID(),
        key: "",
        value: "",
        enabled: false,
    })

    const [tab, setTab] = useState<RequestTab>("params")
    const [body, setBody] = useState<string>("")
    const [url, setUrl] = useState<string>("")
    const [headerRows, setHeaderRows] = useState<KeyValueRow[]>([emptyRow()])
    const [paramRows, setParamRows] = useState<KeyValueRow[]>([emptyRow()])

    const headersCount = headerRows.filter((row) => row.enabled).length
    const paramsCount = paramRows.filter((row) => row.enabled).length

    return (
        <>
            <div className="flex justify-between mb-5">
                <input
                    title="Click to rename request"
                    maxLength={100}
                    className="h-11 outline-none w-full transition-colors max-w-lg rounded-md border border-transparent bg-transparent px-2 text-[20px] font-semibold tracking-[-0.4px] text-[#edf0f7] placeholder:text-[#a4afc2] hover:border-[#3c4352] focus:border-[#7193ff] focus:bg-[#20242c]"
                    placeholder="Name your request"
                />
                <button className="flex min-h-11 items-center justify-center gap-2 rounded-md px-3 transition-colors cursor-pointer text-xs hover:bg-white/5 shrink-0 border border-[#363c48] text-[#bbc4d4]">
                    <Save className="size-3.75" />
                    Save
                </button>
            </div>
            <RequestUrlBar
                setResponse={setResponse}
                body={body}
                url={url}
                setUrl={setUrl}
                headerRows={headerRows}
            />
            <div className="mt-4 flex items-center gap-6 border-b border-[#30343e]">
                {REQUEST_TABS.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={cn(
                            "h-11 border-b-2 text-sm cursor-pointer transition-opacity hover:opacity-80 capitalize flex items-center gap-2",
                            t === tab
                                ? "border-[#7c99ff] text-[#afc3ff]"
                                : "border-transparent text-[#9ca8bb]"
                        )}
                    >
                        {t}
                        {(t === "headers" || t === "params") && (
                            <span
                                className={cn(
                                    "rounded px-1.5 py-0.5 text-[10px]",
                                    t === tab
                                        ? "bg-[#303c5c] text-[#aac0ff]"
                                        : "bg-[#2b303a] text-[#a0abbd]"
                                )}
                            >
                                {t === "headers" ? headersCount : paramsCount}
                            </span>
                        )}
                    </button>
                ))}
            </div>
            <div className="min-h-52.5 py-4">
                {tab === "params" && (
                    <ParamsRequestTab
                        rows={paramRows}
                        setRows={setParamRows}
                        setUrl={setUrl}
                    />
                )}
                {tab === "headers" && (
                    <HeadersRequestTab
                        rows={headerRows}
                        setRows={setHeaderRows}
                    />
                )}
                {tab === "body" && (
                    <BodyRequestTab body={body} setBody={setBody} />
                )}
            </div>
        </>
    )
}
