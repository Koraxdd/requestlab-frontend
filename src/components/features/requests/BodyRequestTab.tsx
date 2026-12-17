"use client"

import { isValidJson } from "@/lib/utils/requests/isValidJson"

type BodyRequestTabProps = {
    body: string
    setBody: (body: string) => void
}

export default function BodyRequestTab({ body, setBody }: BodyRequestTabProps) {
    const isValid = body.trim() === "" || isValidJson(body)

    return (
        <>
            <div className="mb-3 flex items-center gap-2 text-xs text-[#a9b5ca]">
                <div className="size-2 rounded-full bg-[#7e9aff]" />
                <span>JSON</span>
                <span className="ml-auto text-[#7f8b9f]">application/json</span>
            </div>
            <textarea
                spellCheck={false}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="h-40 w-full resize-y rounded border border-[#343b49] bg-[#15181f] p-3 text-sm leading-6 text-[#b7d3a5] outline-none"
            />
            {!isValid && (
                <p className="text-destructive text-sm mt-2">Invalid JSON</p>
            )}
        </>
    )
}
