"use client"

import type { KeyValueRow } from "@/components/features/requests/RequestPanel"
import type { RequestMethod } from "@/schemas/execute.schema"
import type { ExecuteResponse, SavedRequestResponse } from "@/types/api.types"
import { createContext, type ReactNode, useContext, useState } from "react"

const emptyRow = () => ({
    id: crypto.randomUUID(),
    key: "",
    value: "",
    enabled: false,
})

function useWorkspaceState() {
    const [name, setName] = useState<string>("")
    const [body, setBody] = useState<string>("")
    const [url, setUrl] = useState<string>("")
    const [method, setMethod] = useState<RequestMethod>("GET")
    const [headerRows, setHeaderRows] = useState<KeyValueRow[]>([emptyRow()])
    const [paramRows, setParamRows] = useState<KeyValueRow[]>([emptyRow()])
    const [response, setResponse] = useState<ExecuteResponse | undefined>(
        undefined
    )
    const [loadedRequestId, setLoadedRequestId] = useState<string | null>(null)

    const loadRequest = (saved: SavedRequestResponse) => {
        setName(saved.name)
        setBody(saved.body ?? "")
        setUrl(saved.url)
        setMethod(saved.method)
        setHeaderRows([
            ...saved.headers.map((header) => ({
                ...header,
                id: crypto.randomUUID(),
            })),
            emptyRow(),
        ])
        setParamRows([emptyRow()])
        setResponse(undefined)
        setLoadedRequestId(saved.id)
    }

    const unloadRequest = () => {
        setName("")
        setBody("")
        setUrl("")
        setMethod("GET")
        setHeaderRows([emptyRow()])
        setParamRows([emptyRow()])
        setResponse(undefined)
        setLoadedRequestId(null)
    }

    return {
        name,
        setName,
        body,
        setBody,
        url,
        setUrl,
        method,
        setMethod,
        headerRows,
        setHeaderRows,
        paramRows,
        setParamRows,
        response,
        setResponse,
        loadedRequestId,
        loadRequest,
        unloadRequest,
    }
}

const WorkspaceContext = createContext<ReturnType<
    typeof useWorkspaceState
> | null>(null)

export function WorkspaceProvider({ children }: { children: ReactNode }) {
    const workspace = useWorkspaceState()

    return (
        <WorkspaceContext.Provider value={workspace}>
            {children}
        </WorkspaceContext.Provider>
    )
}

export function useWorkspace() {
    const context = useContext(WorkspaceContext)

    if (!context) {
        throw new Error("useWorkspace must be used inside WorkspaceProvider")
    }

    return context
}
