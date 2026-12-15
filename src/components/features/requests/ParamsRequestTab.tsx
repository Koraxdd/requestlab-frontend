import type { Dispatch, SetStateAction } from "react"
import type { KeyValueRow } from "./RequestPanel"
import KeyValueTable from "./KeyValueTable"
import BulkEditDialog from "./BulkEditDialog"
import { setParams } from "@/lib/utils/requests/setParams"

type ParamsRequestTabProps = {
    rows: KeyValueRow[]
    setRows: Dispatch<SetStateAction<KeyValueRow[]>>
    setUrl: Dispatch<SetStateAction<string>>
}

export default function ParamsRequestTab({
    rows,
    setRows,
    setUrl,
}: ParamsRequestTabProps) {
    return (
        <>
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-medium text-[#b1bacb]">
                    Query parameters
                </h2>
                <BulkEditDialog
                    rows={rows}
                    onApply={(rows: KeyValueRow[]) => {
                        setRows(rows)
                        setUrl((prev) => setParams(prev, rows))
                    }}
                />
            </div>
            <KeyValueTable rows={rows} setRows={setRows} setUrl={setUrl} />
        </>
    )
}
