import { Globe } from "lucide-react"

export default function LoginPage() {
    return (
        <div className="w-full max-w-100">
            <div className="mb-10 flex items-center justify-center gap-3">
                <span className="bg-primary rounded-xl p-3 text-white">
                    <Globe className="size-6.25" />
                </span>
                <span className="text-2xl font-semibold">Request Lab</span>
            </div>
            <h1 className="text-center text-2xl font-semibold">Welcome back</h1>
            <p className="mt-3 text-center text-sm text-muted font-medium">
                Your APIs. A little more organised.
            </p>
        </div>
    )
}
