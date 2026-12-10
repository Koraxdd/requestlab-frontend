"use client"

import { cn } from "cn"
import { ArrowRight } from "lucide-react"
import { useState } from "react"

type ResponseTab = "body" | "headers" | "cookies"

export default function ResponseBox() {
    const [tab, setTab] = useState<ResponseTab>("body")

    return (
        <>
            <h2 className="text-sm font-semibold text-[#e0e5ef] px-4 lg:px-6 min-h-15 flex items-center">
                Response
            </h2>
            <div className="flex min-h-11 items-center border-b border-[#30343f] px-4 lg:px-6">
                <div className="flex gap-6">
                    <button
                        onClick={() => setTab("body")}
                        className={cn(
                            "h-11 border-b-2 text-sm cursor-pointer transition-opacity hover:opacity-80",
                            tab === "body"
                                ? "border-[#7c99ff] text-[#afc3ff]"
                                : "border-transparent text-[#9ca8bb]"
                        )}
                    >
                        Body
                    </button>
                    <button
                        onClick={() => setTab("headers")}
                        className={cn(
                            "h-11 border-b-2 text-sm cursor-pointer transition-opacity hover:opacity-80",
                            tab === "headers"
                                ? "border-[#7c99ff] text-[#afc3ff]"
                                : "border-transparent text-[#9ca8bb]"
                        )}
                    >
                        Headers
                    </button>
                    <button
                        onClick={() => setTab("cookies")}
                        className={cn(
                            "h-11 border-b-2 text-sm cursor-pointer transition-opacity hover:opacity-80",
                            tab === "cookies"
                                ? "border-[#7c99ff] text-[#afc3ff]"
                                : "border-transparent text-[#9ca8bb]"
                        )}
                    >
                        Cookies
                    </button>
                </div>
                <div className="flex items-center ml-auto">
                    <span className="rounded bg-[#2b303b] px-2 py-1 text-[10px] text-[#b2c5fa]">
                        JSON
                    </span>
                </div>
            </div>
            <div className="min-h-0 flex-1 bg-[#171a20]">
                <div className="flex h-full min-h-64 flex-col items-center justify-center text-[#8e9bb0]">
                    <div className="mb-4 rounded-xl border border-[#343e51] p-4 text-[#93b0ff]">
                        <ArrowRight className="size-6.5" />
                    </div>
                    <h3 className="text-[#d5deed]">No response yet</h3>
                    <p className="mt-2 text-sm">
                        Click Send to see a response.
                    </p>
                </div>
            </div>
        </>
    )
}
