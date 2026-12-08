import RequestUrlBar from "@/components/features/requests/RequestUrlBar"

export default function DashboardPage() {
    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <section className="shrink-0 px-4 pt-5 lg:px-6">
                <RequestUrlBar />
            </section>
        </div>
    )
}
