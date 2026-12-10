export default function BodyTab({ body }: { body: string }) {
    const parsed = JSON.parse(body)

    return (
        <div className="overflow-auto py-4 text-[13px] leading-6.25">
            {Object.entries(parsed).map(([key, val], index) => {
                const isLast = index === Object.entries(parsed).length - 1

                return (
                    <div key={key} className="flex min-w-max">
                        <pre className="pr-8">
                            <span className="text-[#aebfdf]">"{key}"</span>
                            <span className="text-[#b9a0e6]">: </span>
                            <span className="text-[#a3cf9a]">
                                "{String(val)}"
                            </span>
                            {!isLast && (
                                <span className="text-[#b9a0e6]">,</span>
                            )}
                        </pre>
                    </div>
                )
            })}
        </div>
    )
}
