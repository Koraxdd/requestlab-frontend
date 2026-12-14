const HEADINGS = ["key", "value"] as const

export default function HeadersRequestTab() {
    return (
        <>
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-medium text-[#b1bacb]">
                    Request headers
                </h2>
                <button className="min-h-11 flex items-center justify-center rounded-md px-3 text-xs transition-colors hover:bg-white/5 text-[#949fb1] cursor-pointer">
                    Bulk edit
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-120 border-collapse text-left text-sm">
                    <thead className="bg-[#1c1f26] text-[#929baa]">
                        <tr>
                            <th className="w-11 border-y border-[#2c303a]"></th>
                            {HEADINGS.map((heading) => (
                                <th
                                    key={heading}
                                    className="h-10 border border-[#2c303a] px-3 font-normal capitalize"
                                >
                                    {heading}
                                </th>
                            ))}
                            <th className="w-10 border-y border-[#2c303a]"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border-b border-[#292d36] text-center">
                                <input
                                    type="checkbox"
                                    className="size-3.5 accent-[#6487f4]"
                                />
                            </td>
                            {HEADINGS.map((heading) => (
                                <td
                                    key={heading}
                                    className="border border-[#292d36]"
                                >
                                    <input
                                        type="text"
                                        className="h-11 w-full min-w-0 px-3 outline-none placeholder:text-[#737c8b] text-[#c9ced8]"
                                        placeholder={
                                            heading === "key"
                                                ? "Add key"
                                                : "Add value"
                                        }
                                    />
                                </td>
                            ))}
                            <td className="border-b border-[#292d36]"></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}
