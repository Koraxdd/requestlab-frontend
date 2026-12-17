import type { KeyValueRow } from "@/components/features/requests/RequestPanel"

export function setParams(url: string, rows: KeyValueRow[]): string {
    const base = url.split("?")[0]

    const query = new URLSearchParams(
        rows
            .filter((row) => row.enabled && row.key.trim())
            .map((row) => [row.key.trim(), row.value])
    ).toString()

    return query ? `${base}?${query}` : base
}
