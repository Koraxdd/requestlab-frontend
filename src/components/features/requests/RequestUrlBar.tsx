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
import { isAppError, isValidationError } from "@/lib/utils/errors"
import type { ExecuteRequest, RequestMethod } from "@/schemas/execute.schema"
import { ArrowRight, Lock } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

const METHODS = [
    { title: "GET", color: "text-emerald-400" },
    { title: "POST", color: "text-amber-300" },
    { title: "PUT", color: "text-sky-400" },
    { title: "PATCH", color: "text-purple-400" },
    { title: "DELETE", color: "text-rose-400" },
] as const

export default function RequestUrlBar() {
    const apiFetch = useApiFetch()
    const [method, setMethod] = useState<RequestMethod>("GET")
    const [url, setUrl] = useState<string>("")
    const [isSending, setIsSending] = useState<boolean>(false)
    const currentMethod = METHODS.find(({ title }) => method === title)

    const onSend = async (request: ExecuteRequest) => {
        setIsSending(true)
        try {
            await execute(apiFetch, request)
        } catch (e) {
            toast.error("Failed to send request. Try again.")
        } finally {
            setIsSending(false)
        }
    }

    return (
        <div className="flex h-12 gap-2">
            <div className="flex min-w-0 flex-1 items-center rounded-md border border-[#3c4352] bg-[#20242c] focus-within:border-[#7193ff] transition-colors">
                <Select
                    value={method}
                    onValueChange={(val) => setMethod(val as RequestMethod)}
                >
                    <SelectTrigger className="h-full! focus-visible:ring-0 w-24 rounded-none rounded-l-md border-0 border-r border-[#3c4352] cursor-pointer bg-transparent! pl-3 font-semibold hover:bg-[#282d37]! transition-colors">
                        <span className={currentMethod?.color}>{method}</span>
                    </SelectTrigger>
                    <SelectContent
                        alignItemWithTrigger={false}
                        sideOffset={5}
                        align="start"
                        className="w-24 rounded-md border-[#3c4352] bg-[#20242c] p-1 text-[#c7cfdf]"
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
                    onChange={(e) => setUrl(e.target.value)}
                />
                <div className="pr-4">
                    <Lock className="size-3.5 text-[#8b95a8]" />
                </div>
            </div>
            <Button
                onClick={() => onSend({ method, url })}
                disabled={isSending}
                className="w-25 shrink-0 gap-3 h-full disabled:opacity-60"
            >
                {isSending ? "Sending" : "Send"}
                <ArrowRight />
            </Button>
        </div>
    )
}
