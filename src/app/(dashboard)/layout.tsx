import RequestToggleTabs from "@/components/features/requests/RequestToggleTabs"
import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
import Sidebar from "@/components/layout/Sidebar"
import { WorkspaceProvider } from "@/providers/WorkspaceProvider"
import type { ReactNode } from "react"

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <WorkspaceProvider>
            <div className="h-dvh flex flex-col overflow-hidden">
                <div className="flex flex-1 min-h-0">
                    <Sidebar />
                    <main className="flex flex-col min-w-0 flex-1 min-h-0">
                        <Header />
                        <RequestToggleTabs />
                        <div className="flex-1 min-h-0 overflow-y-auto">
                            {children}
                        </div>
                    </main>
                </div>
                <Footer />
            </div>
        </WorkspaceProvider>
    )
}
