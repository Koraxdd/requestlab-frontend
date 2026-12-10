"use client"

import RequestUrlBar from "@/components/features/requests/RequestUrlBar"
import ResponsePanel from "@/components/features/requests/ResponsePanel"
import type { ExecuteResponse } from "@/types/api.types"
import { useState } from "react"

export default function DashboardPage() {
    const [response, setResponse] = useState<ExecuteResponse | undefined>(
        undefined
    )

    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <section className="shrink-0 px-4 pt-5 lg:px-6">
                <RequestUrlBar setResponse={setResponse} />
            </section>
            <div className="mt-4 flex h-3 shrink-0 items-center justify-center border-y border-[#2c303a] bg-[#191c22]">
                <div className="h-0.5 w-7 rounded bg-[#434a58]" />
            </div>
            <section className="flex min-h-90 flex-1 flex-col">
                <ResponsePanel response={response} />
            </section>
        </div>
    )
}
