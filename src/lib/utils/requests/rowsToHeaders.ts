import type { KeyValueRow } from "@/components/features/requests/RequestPanel"

export function rowsToHeaders(rows: KeyValueRow[]): Record<string, string[]> {
    const headers: Record<string, string[]> = {}

    for (const row of rows) {
        if (!row.enabled || !row.key.trim()) continue

        ;(headers[row.key.trim()] ??= []).push(row.value)
    }

    return headers
}
