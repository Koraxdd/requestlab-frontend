"use client"

import type { ExecuteResponse } from "@/types/api.types"
import { cn } from "cn"
import { ArrowRight } from "lucide-react"
import { useState } from "react"
import BodyTab from "./BodyResponseTab"
import HeadersTab from "./HeadersResponseTab"
import CopyResponseButton from "./CopyResponseButton"
import DownloadResponseButton from "./DownloadResponseButton"

const RESPONSE_TABS = ["body", "headers", "cookies"] as const

type ResponseTab = (typeof RESPONSE_TABS)[number]

export default function ResponsePanel({
    response,
}: {
    response?: ExecuteResponse
}) {
    const [tab, setTab] = useState<ResponseTab>("body")

    return (
        <>
            <div className="flex flex-wrap items-center justify-between min-h-15 gap-2 px-4 lg:px-6">
                <h2 className="text-sm font-semibold text-[#e0e5ef]">
                    Response
                </h2>
                {response && (
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                        <div className="flex items-center gap-1.5 rounded px-2 py-1 bg-[#19332a] text-[#6fd7a3]">
                            <div className="size-1.5 rounded-full bg-[#6fd7a3]" />
                            <span>{response.status}</span>
                        </div>
                        <span className="text-[#8e9aae]">
                            Time:{" "}
                            <span className="text-[#b8c2d3]">
                                {response.durationMs} ms
                            </span>
                        </span>
                    </div>
                )}
            </div>
            <div className="flex min-h-11 items-center border-b border-[#30343f] px-4 lg:px-6">
                <div className="flex gap-6">
                    {RESPONSE_TABS.map((t) => (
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
                            {t === "headers" && response && (
                                <span className="ml-1.5 text-xs text-[#818fa6]">
                                    {Object.keys(response.headers).length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
                <div className="flex items-center ml-auto gap-3">
                    <span className="rounded bg-[#2b303b] px-2 py-1 text-[10px] text-[#b2c5fa]">
                        JSON
                    </span>
                    <CopyResponseButton text={response?.body} />
                    <DownloadResponseButton text={response?.body} />
                </div>
            </div>
            <div className="flex-1 bg-[#171a20]">
                {response ? (
                    <>
                        {tab === "body" && <BodyTab body={response.body} />}

                        {tab === "headers" && (
                            <HeadersTab headers={response.headers} />
                        )}
                    </>
                ) : (
                    <div className="flex h-full min-h-64 flex-col items-center justify-center text-[#8e9bb0]">
                        <div className="mb-4 rounded-xl border border-[#343e51] p-4 text-[#93b0ff]">
                            <ArrowRight className="size-6.5" />
                        </div>
                        <h3 className="text-[#d5deed]">No response yet</h3>
                        <p className="mt-2 text-sm">
                            Click Send to see a response.
                        </p>
                    </div>
                )}
            </div>
        </>
    )
}
