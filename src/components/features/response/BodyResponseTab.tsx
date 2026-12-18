import ColoredLine from "./ColoredLine"

export default function BodyTab({ body }: { body: string }) {
    const lines = body
        ? JSON.stringify(JSON.parse(body), null, 2).split("\n")
        : []

    return (
        <div className="overflow-auto py-4 text-sm leading-6.25">
            {lines.map((line, index) => {
                return (
                    <div key={index} className="flex min-w-max">
                        <pre className="w-14 shrink-0 select-none pr-5 text-right">
                            <span className="text-[#687181] text-sm">
                                {index + 1}
                            </span>
                        </pre>
                        <pre className="pr-8">
                            <ColoredLine line={line} />
                        </pre>
                    </div>
                )
            })}
        </div>
    )
}
