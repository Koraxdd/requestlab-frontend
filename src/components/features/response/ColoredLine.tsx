import { valueColor } from "@/lib/utils/requests/valueColor"

export default function ColoredLine({ line }: { line: string }) {
    const index = line.indexOf(`": `)
    if (index === -1) {
        return <span className="text-[#b9a0e6]">{line}</span>
    }

    const key = line.slice(0, index + 1)
    const value = line.slice(index + 3)
    const hasComma = value[value.length - 1] === ","

    return (
        <>
            <span className="text-[#aebfdf]">{key}</span>
            <span className="text-[#b9a0e6]">: </span>
            <span className={valueColor(value)}>
                {hasComma ? value.slice(0, value.length - 1) : value}
            </span>
            {hasComma && <span className="text-[#b9a0e6]">,</span>}
        </>
    )
}
