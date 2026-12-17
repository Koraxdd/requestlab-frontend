import type { LoginInput } from "@/schemas/login.schema"
import type { RegisterInput } from "@/schemas/register.schema"
import type { AppError, JwtResponse } from "@/types/api.types"
import { getCookie } from "../utils/getCookie"

export async function register(data: RegisterInput): Promise<AppError | null> {
    const res = await fetch("/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })

    if (res.ok) {
        return null
    }

    return res.json()
}

export async function login(data: LoginInput): Promise<AppError | JwtResponse> {
    const res = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
    })

    return res.json()
}

export async function logout(): Promise<void> {
    try {
        const token = await getCsrfToken()

        await fetch("/api/v1/auth/logout", {
            method: "POST",
            credentials: "include",
            headers: token ? { "X-XSRF-TOKEN": token } : {},
        })
    } finally {
        window.location.replace("/login")
    }
}

export async function refresh(): Promise<AppError | JwtResponse> {
    const token = await getCsrfToken()

    const res = await fetch("/api/v1/auth/refresh", {
        method: "POST",
        credentials: "include",
        headers: token ? { "X-XSRF-TOKEN": token } : {},
    })

    return res.json()
}

export async function getCsrfToken(): Promise<string | null> {
    let token = getCookie("XSRF-TOKEN")

    if (!token) {
        await fetch("/api/v1/auth/csrf", {
            credentials: "include",
        })
        token = getCookie("XSRF-TOKEN")
    }

    return token
}
