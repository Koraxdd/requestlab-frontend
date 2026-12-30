"use client"

import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/components/ui/select"
import { execute } from "@/lib/api/execute"
import { useApiFetch } from "@/lib/api/useApiFetch"
import { isAppError } from "@/lib/utils/errors"
import { rowsToHeaders } from "@/lib/utils/requests/rowsToHeaders"
import {
    executeRequestSchema,
    type RequestMethod,
} from "@/schemas/execute.schema"
import type { ExecuteResponse } from "@/types/api.types"
import { cn } from "cn"
import { ArrowRight, Lock } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import type { KeyValueRow } from "./RequestPanel"

export const METHODS = [
    { title: "GET", color: "text-emerald-400" },
    { title: "POST", color: "text-amber-300" },
    { title: "PUT", color: "text-sky-400" },
    { title: "PATCH", color: "text-purple-400" },
    { title: "DELETE", color: "text-rose-400" },
] as const

type RequestUrlBarProps = {
    body: string
    headerRows: KeyValueRow[]
    url: string
    method: RequestMethod
    setMethod: (method: RequestMethod) => void
    setUrl: (url: string) => void
    setResponse: (response: ExecuteResponse) => void
}

export default function RequestUrlBar({
    body,
    headerRows,
    url,
    method,
    setMethod,
    setUrl,
    setResponse,
}: RequestUrlBarProps) {
    const apiFetch = useApiFetch()
    const [isSending, setIsSending] = useState<boolean>(false)
    const [errors, setErrors] = useState<Record<string, string>>({})
    const currentMethod = METHODS.find(({ title }) => method === title)

    const onSend = async () => {
        const parsed = executeRequestSchema.safeParse({
            method,
            url,
            headers: rowsToHeaders(headerRows),
            body: body || undefined,
        })

        if (!parsed.success) {
            const fieldErrors: Record<string, string> = {}
            for (const issue of parsed.error.issues) {
                const field = String(issue.path[0])
                fieldErrors[field] = issue.message
            }

            setErrors(fieldErrors)
            return
        }

        setErrors({})
        setIsSending(true)

        try {
            const result = await execute(apiFetch, parsed.data)
            if (isAppError(result)) {
                toast.error(result.message)
                return
            }
            setResponse(result)
        } catch (e) {
            toast.error("Failed to send request. Try again.")
        } finally {
            setIsSending(false)
        }
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="flex h-12 gap-2">
                <div
                    className={cn(
                        "flex min-w-0 flex-1 items-center rounded-md border border-[#3c4352] bg-[#20242c] transition-colors",
                        Object.keys(errors).length > 0
                            ? "ring-2 ring-destructive"
                            : "focus-within:border-[#7193ff]"
                    )}
                >
                    <Select
                        value={method}
                        onValueChange={(val) => setMethod(val as RequestMethod)}
                    >
                        <SelectTrigger className="h-full! focus-visible:ring-0 w-24 rounded-none rounded-l-md border-0 border-r border-[#3c4352] cursor-pointer bg-transparent! pl-3 font-semibold hover:bg-[#282d37]! transition-colors">
                            <span className={currentMethod?.color}>
                                {method}
                            </span>
                        </SelectTrigger>
                        <SelectContent
                            alignItemWithTrigger={false}
                            sideOffset={5}
                            align="start"
                            className="w-24 rounded-md ring-[#3c4352] bg-[#20242c] p-1 text-[#c7cfdf]"
                        >
                            {METHODS.map(({ title, color }) => (
                                <SelectItem
                                    key={title}
                                    value={title}
                                    className={`group cursor-pointer rounded-sm py-2 font-semibold focus:bg-[#2c323d] ${color}`}
                                >
                                    <span className="transition-opacity group-focus:opacity-80">
                                        {title}
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <input
                        className="h-full min-w-0 flex-1 px-4 text-sm text-[#c7cfdf] outline-none"
                        placeholder="https://api.example.com"
                        onChange={(e) => {
                            setUrl(e.target.value)
                            setErrors({})
                        }}
                        value={url}
                    />
                    <div className="ml-auto pr-4">
                        <Lock className="size-3.5 text-[#8b95a8]" />
                    </div>
                </div>
                <Button
                    onClick={() => onSend()}
                    disabled={isSending}
                    className="w-25 shrink-0 gap-3 h-full disabled:opacity-60"
                >
                    {isSending ? "Sending" : "Send"}
                    <ArrowRight />
                </Button>
            </div>
            {errors.url && (
                <span className="text-destructive text-sm pl-26">
                    {errors.url}
                </span>
            )}
        </div>
    )
}
