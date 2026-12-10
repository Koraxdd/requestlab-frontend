"use client"

import type { ExecuteResponse } from "@/types/api.types"
import { cn } from "cn"
import { ArrowRight } from "lucide-react"
import { useState } from "react"

const RESPONSE_TABS = ["body", "headers", "cookies"] as const

type ResponseTab = (typeof RESPONSE_TABS)[number]
type ResponsePanelProps = {
    response?: ExecuteResponse
}

export default function ResponsePanel({ response }: ResponsePanelProps) {
    const [tab, setTab] = useState<ResponseTab>("body")

    return (
        <>
            <h2 className="text-sm font-semibold text-[#e0e5ef] px-4 lg:px-6 min-h-15 flex items-center">
                Response
            </h2>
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
                        </button>
                    ))}
                </div>
                <div className="flex items-center ml-auto">
                    <span className="rounded bg-[#2b303b] px-2 py-1 text-[10px] text-[#b2c5fa]">
                        JSON
                    </span>
                </div>
            </div>
            <div className="min-h-0 flex-1 bg-[#171a20]">
                {response ? (
                    tab === "headers" && (
                        <div className="px-6 py-4">
                            {Object.entries(response.headers).map(
                                ([header, values]) => (
                                    <div
                                        key={header}
                                        className="flex gap-10 border-b border-[#2c333f] py-3 text-sm"
                                    >
                                        <span className="w-60 shrink-0 text-[#a9bde1]">
                                            {header}
                                        </span>
                                        <div className="flex flex-col gap-4">
                                            {values.map((value, index) => (
                                                <span
                                                    key={index}
                                                    className="text-[#abcba0] break-all"
                                                >
                                                    {value}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    )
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
