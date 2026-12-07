import Footer from "@/components/layout/Footer"
import Sidebar from "@/components/layout/Sidebar"

export default function DashboardPage() {
    return (
        <div className="h-dvh flex flex-col">
            <div className="flex flex-1">
                <Sidebar />
            </div>
            <Footer />
        </div>
    )
}
