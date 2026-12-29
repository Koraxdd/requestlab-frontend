"use client"

import { useState } from "react"
import RequestUrlBar from "./RequestUrlBar"
import { cn } from "cn"
import type { ExecuteResponse } from "@/types/api.types"
import BodyRequestTab from "./BodyRequestTab"
import HeadersRequestTab from "./HeadersRequestTab"
import ParamsRequestTab from "./ParamsRequestTab"
import SaveRequestPanel from "./SaveRequestPanel"
import type { RequestMethod } from "@/schemas/execute.schema"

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
    const [method, setMethod] = useState<RequestMethod>("GET")
    const [headerRows, setHeaderRows] = useState<KeyValueRow[]>([emptyRow()])
    const [paramRows, setParamRows] = useState<KeyValueRow[]>([emptyRow()])

    const headersCount = headerRows.filter((row) => row.enabled).length
    const paramsCount = paramRows.filter((row) => row.enabled).length

    return (
        <>
            <SaveRequestPanel
                body={body}
                url={url}
                headerRows={headerRows}
                method={method}
            />
            <RequestUrlBar
                setResponse={setResponse}
                body={body}
                url={url}
                method={method}
                setMethod={setMethod}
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
