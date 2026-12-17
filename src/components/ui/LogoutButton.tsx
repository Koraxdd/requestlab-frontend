"use client"

import { logout } from "@/lib/api/auth"
import { ArrowRight } from "lucide-react"

export default function LogoutButton() {
    return (
        <button
            onClick={() => logout()}
            className="cursor-pointer px-3 flex items-center justify-start min-h-11 gap-2 rounded-md text-sm transition-colors hover:bg-white/5 w-full text-[#b8c3d6] hover:text-[#ffc1cb]"
        >
            <ArrowRight className="size-4" />
            Log out
        </button>
    )
}
