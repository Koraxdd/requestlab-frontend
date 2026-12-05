import RegisterForm from "@/components/forms/RegisterForm"
import { Globe } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
    return (
        <div className="w-full max-w-100">
            <div className="mb-10 flex items-center justify-center gap-3">
                <span className="bg-[#6487f4] rounded-xl p-3 text-white">
                    <Globe className="size-6.25" />
                </span>
                <span className="text-2xl font-semibold text-[#d4d8e1]">
                    Request Lab
                </span>
            </div>
            <h1 className="text-center text-2xl font-semibold text-[#d4d8e1]">
                Build something great
            </h1>
            <p className="mt-3 text-center text-sm text-[#9da6b7]">
                Your APIs. A little more organised.
            </p>
            <RegisterForm />
            <p className="mt-6 text-center text-sm text-[#9da6b7]">
                Already have an account?
                <Link
                    href="/login"
                    className="ml-1 text-[#91acff] hover:opacity-80 transition-opacity"
                >
                    Sign in
                </Link>
            </p>
        </div>
    )
}
