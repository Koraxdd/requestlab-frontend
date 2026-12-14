"use client"

import { useState } from "react"
import RequestUrlBar from "./RequestUrlBar"
import { cn } from "cn"
import type { ExecuteResponse } from "@/types/api.types"
import BodyRequestTab from "./BodyRequestTab"
import HeadersRequestTab from "./HeadersRequestTab"

const REQUEST_TABS = ["params", "headers", "body"] as const

type RequestTab = (typeof REQUEST_TABS)[number]

export default function RequestPanel({
    setResponse,
}: {
    setResponse: (response: ExecuteResponse) => void
}) {
    const [tab, setTab] = useState<RequestTab>("params")
    const [body, setBody] = useState<string>("")
    const [headers, setHeaders] = useState<Record<string, string[]>>({})

    return (
        <>
            <RequestUrlBar
                setResponse={setResponse}
                body={body}
                headers={headers}
            />
            <div className="mt-4 flex items-center gap-6 border-b border-[#30343e]">
                {REQUEST_TABS.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={cn(
                            "h-11 border-b-2 text-sm cursor-pointer transition-opacity hover:opacity-80 capitalize",
                            t === tab
                                ? "border-[#7c99ff] text-[#afc3ff]"
                                : "border-transparent text-[#9ca8bb]"
                        )}
                    >
                        {t}
                    </button>
                ))}
            </div>
            <div className="min-h-52.5 py-4">
                {tab === "headers" && (
                    <HeadersRequestTab setHeaders={setHeaders} />
                )}
                {tab === "body" && (
                    <BodyRequestTab body={body} setBody={setBody} />
                )}
            </div>
        </>
    )
}
