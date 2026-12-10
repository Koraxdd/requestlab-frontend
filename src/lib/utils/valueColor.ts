export function valueColor(value: string): string {
    if (value.startsWith(`"`)) return "text-[#a3cf9a]"
    if (value.startsWith("t") || value.startsWith("f") || value.startsWith("n"))
        return "text-[#e08a8a]"
    return "text-[#b9a0e6]"
}
