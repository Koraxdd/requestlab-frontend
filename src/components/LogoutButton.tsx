"use client"

import { logout } from "@/lib/api/auth"
import { Button } from "./ui/button"
import { ArrowRight } from "lucide-react"

export default function LogoutButton() {
    return (
        <Button onClick={() => logout()}>
            <ArrowRight />
            Log out
        </Button>
    )
}
