"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/components/ui/select"
import { useSaveRequest } from "@/hooks/requests/useSaveRequest"
import { useCollections } from "@/hooks/collections/useCollections"
import { Save } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import type { KeyValueRow } from "./RequestPanel"
import type { RequestMethod } from "@/schemas/execute.schema"
import { toast } from "sonner"
import { savedRequestRequestSchema } from "@/schemas/savedRequest"
import { useWorkspace } from "@/providers/WorkspaceProvider"
import { useUpdateSavedRequest } from "@/hooks/requests/useUpdateSavedRequest"

type SaveRequestPanelProps = {
    body: string
    url: string
    headerRows: KeyValueRow[]
    method: RequestMethod
}

export default function SaveRequestPanel({
    body,
    url,
    headerRows,
    method,
}: SaveRequestPanelProps) {
    const { mutate: saveRequest } = useSaveRequest()
    const { mutate: updateSavedRequest } = useUpdateSavedRequest()
    const { data: collections = [] } = useCollections()
    const [selectedCollectionId, setSelectedCollectionId] = useState<
        string | null
    >(null)
    const { name, setName, loadedRequestId } = useWorkspace()

    useEffect(() => {
        if (collections.length > 0 && !selectedCollectionId) {
            setSelectedCollectionId(collections[0].id)
        }
    }, [collections, selectedCollectionId])

    const selectedCollection = useMemo(() => {
        return collections.find(
            (collection) => selectedCollectionId === collection.id
        )
    }, [collections, selectedCollectionId])

    const onSave = () => {
        if (!selectedCollectionId) {
            return
        }

        const headers = headerRows.map(({ id, ...header }) => header)

        const result = savedRequestRequestSchema.safeParse({
            name,
            method,
            url,
            headers,
            body,
        })

        if (!result.success) {
            toast.error(result.error.issues[0].message)
            return
        }

        if (loadedRequestId) {
            updateSavedRequest(
                { id: loadedRequestId, request: result.data },
                {
                    onSuccess: () => {
                        toast.success("Request updated!")
                    },
                    onError: () => {
                        toast.error("Failed to update request")
                    },
                }
            )
        } else {
            saveRequest(
                {
                    collectionId: selectedCollectionId,
                    request: result.data,
                },
                {
                    onSuccess: () => {
                        toast.success("Request saved!")
                    },
                    onError: () => {
                        toast.error("Failed to save request")
                    },
                }
            )
        }
    }

    return (
        <>
            {collections.length > 0 && selectedCollectionId && (
                <div className="mb-2 flex flex-wrap items-center gap-2">
                    <label className="text-sm text-[#bbc4d4]">
                        Save to collection
                    </label>
                    <Select
                        value={selectedCollectionId}
                        onValueChange={setSelectedCollectionId}
                    >
                        <SelectTrigger className="min-h-11 max-w-full rounded-md border border-[#363c48] bg-[#20242c] px-3 cursor-pointer hover:bg-[#282d37]! transition-colors">
                            <span className="text-[#bbc4d4]">
                                {selectedCollection?.name}
                            </span>
                        </SelectTrigger>
                        <SelectContent
                            alignItemWithTrigger={false}
                            sideOffset={5}
                            align="start"
                            className="w-30 rounded-md ring-[#3c4352] bg-[#20242c] p-1 text-[#c7cfdf]"
                        >
                            {collections.map(({ id, name }) => (
                                <SelectItem
                                    key={id}
                                    value={id}
                                    className="group cursor-pointer rounded-sm py-2 font-semibold focus:bg-[#2c323d]"
                                >
                                    <span className="transition-opacity group-focus:opacity-80">
                                        {name}
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}
            <div className="flex items-center justify-between mb-5">
                <input
                    title="Click to rename request"
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 outline-none w-full transition-colors max-w-lg rounded-md border border-transparent bg-transparent px-2 text-[20px] font-semibold tracking-[-0.4px] text-[#edf0f7] placeholder:text-[#a4afc2] hover:border-[#3c4352] focus:border-[#7193ff] focus:bg-[#20242c]"
                    placeholder="Name your request"
                />
                <button
                    onClick={onSave}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-md px-3 transition-colors cursor-pointer text-xs hover:bg-white/5 shrink-0 border border-[#363c48] text-[#bbc4d4]"
                >
                    <Save className="size-3.75" />
                    Save
                </button>
            </div>
        </>
    )
}
