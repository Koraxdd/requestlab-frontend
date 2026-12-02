import type { LoginInput } from "@/schemas/login.schema"
import type { RegisterInput } from "@/schemas/register.schema"
import type { AppError, JwtResponse } from "@/types/api.types"

export async function register(data: RegisterInput): Promise<AppError | null> {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/register`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        }
    )

    if (res.ok) {
        return null
    }

    return res.json()
}

export async function login(data: LoginInput): Promise<AppError | JwtResponse> {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(data),
        }
    )

    return res.json()
}

export async function logout(): Promise<void> {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/logout`, {
        method: "POST",
        credentials: "include",
    })

    window.location.replace("/login")
}
