export function valueColor(value: string): string {
    if (value.startsWith(`"`)) return "text-[#a3cf9a]"
    if (value === "true" || value === "false") {
        return "text-[#e08a8a]"
    }
    if (value === "null") return "text-[#8e9bb0]"
    return "text-[#b9a0e6]"
}
