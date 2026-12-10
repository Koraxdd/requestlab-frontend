export default function BodyTab({ body }: { body: string }) {
    const lines = JSON.stringify(JSON.parse(body), null, 2).split("\n")

    return (
        <div className="overflow-auto py-4 text-[13px] leading-6.25">
            {lines.map((line, index) => {
                return (
                    <div key={index} className="flex min-w-max">
                        <span className="w-14 shrink-0 select-none pr-5 text-right text-[#687181]">
                            {index + 1}
                        </span>
                        <pre className="pr-8">
                            <span className="text-[#aebfdf]">{line}</span>
                        </pre>
                    </div>
                )
            })}
        </div>
    )
}
