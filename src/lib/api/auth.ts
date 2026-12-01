import type { RegisterInput } from "@/schemas/register.schema"
import type { AppError } from "@/types/api.types"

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

    return await res.json()
}
