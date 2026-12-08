import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "sonner"
import StoreProvider from "@/providers/StoreProvider"
import { Suspense } from "react"
import Sidebar from "@/components/layout/Sidebar"
import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
})

export const metadata: Metadata = {
    title: "RequestLab",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${inter.variable} h-full antialiased`}
            suppressHydrationWarning
        >
            <body className="min-h-screen flex flex-col bg-[#14161c]">
                <Suspense fallback={null}>
                    <StoreProvider>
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
                    </StoreProvider>
                </Suspense>
                <Toaster position="top-right" richColors theme="system" />
            </body>
        </html>
    )
}
