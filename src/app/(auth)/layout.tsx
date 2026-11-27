export default function AuthLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="bg-[#14161c]">
            <main className="min-h-screen flex items-center justify-center p-6">
                {children}
            </main>
        </div>
    )
}
