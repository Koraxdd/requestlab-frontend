export default function HeadersTab({
    headers,
}: {
    headers: Record<string, string[]>
}) {
    return (
        <div className="px-6 py-4">
            {Object.entries(headers).map(([header, values]) => (
                <div
                    key={header}
                    className="flex gap-10 border-b border-[#2c333f] py-3 text-sm"
                >
                    <span className="w-60 shrink-0 text-[#a9bde1]">
                        {header}
                    </span>
                    <div className="flex flex-col gap-4">
                        {values.map((value, index) => (
                            <span
                                key={index}
                                className="text-[#abcba0] break-all"
                            >
                                {value}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
