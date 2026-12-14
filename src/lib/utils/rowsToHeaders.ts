import type { HeaderRow } from "@/components/features/requests/HeadersRequestTab"

export function rowsToHeaders(rows: HeaderRow[]): Record<string, string[]> {
    const headers: Record<string, string[]> = {}

    for (const row of rows) {
        if (!row.enabled || !row.key.trim()) continue

        ;(headers[row.key.trim()] ??= []).push(row.value)
    }

    return headers
}
