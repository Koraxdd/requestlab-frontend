import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
import Sidebar from "@/components/layout/Sidebar"
import type { ReactNode } from "react"

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="h-dvh flex flex-col">
            <div className="flex flex-1">
                <Sidebar />
                <main className="flex flex-col min-w-0 flex-1">
                    <Header />
                    {children}
                </main>
            </div>
            <Footer />
        </div>
    )
}
