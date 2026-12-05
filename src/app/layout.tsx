import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "sonner"
import StoreProvider from "@/providers/StoreProvider"
import { Suspense } from "react"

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
                    <StoreProvider>{children}</StoreProvider>
                </Suspense>
                <Toaster position="top-right" richColors theme="system" />
            </body>
        </html>
    )
}
