import RequestUrlBar from "@/components/features/requests/RequestUrlBar"
import { ArrowRight } from "lucide-react"

export default function DashboardPage() {
    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <section className="shrink-0 px-4 pt-5 lg:px-6">
                <RequestUrlBar />
            </section>
            <div className="mt-4 flex h-3 shrink-0 items-center justify-center border-y border-[#2c303a] bg-[#191c22]">
                <div className="h-0.5 w-7 rounded bg-[#434a58]" />
            </div>
            <section className="flex min-h-90 flex-1 flex-col">
                <h2 className="text-sm font-semibold text-[#e0e5ef] px-4 lg:px-6 min-h-15 flex items-center">
                    Response
                </h2>
                <div className="flex min-h-11 items-center border-b border-[#30343f] px-4 lg:px-6">
                    <div className="flex gap-6">
                        <button className="h-11 border-b-2 text-sm border-[#7c99ff] text-[#afc3ff] cursor-pointer transition-opacity hover:opacity-80">
                            Body
                        </button>
                        <button className="h-11 border-b-2 text-sm border-transparent text-[#9ca8bb] cursor-pointer transition-opacity hover:opacity-80">
                            Headers
                        </button>
                        <button className="h-11 border-b-2 text-sm border-transparent text-[#9ca8bb] cursor-pointer transition-opacity hover:opacity-80">
                            Cookies
                        </button>
                    </div>
                    <div className="flex items-center ml-auto">
                        <span className="rounded bg-[#2b303b] px-2 py-1 text-[10px] text-[#b2c5fa]">
                            JSON
                        </span>
                    </div>
                </div>
                <div className="min-h-0 flex-1 bg-[#171a20]">
                    <div className="flex h-full min-h-64 flex-col items-center justify-center text-[#8e9bb0]">
                        <div className="mb-4 rounded-xl border border-[#343e51] p-4 text-[#93b0ff]">
                            <ArrowRight className="size-6.5" />
                        </div>
                        <h3 className="text-[#d5deed]">No response yet</h3>
                        <p className="mt-2 text-sm">
                            Click Send to see a response.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}
