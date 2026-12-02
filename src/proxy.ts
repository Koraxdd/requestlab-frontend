import { type NextRequest, NextResponse } from "next/server"

const authPaths = ["/login", "/register"]

export default function proxy(request: NextRequest) {
    const hasRefreshToken = request.cookies.has("refreshToken")
    const { pathname } = request.nextUrl

    const isAuthPath = authPaths.includes(pathname)
    const isProtectedPath = pathname === "/"

    if (isProtectedPath && !hasRefreshToken) {
        return NextResponse.redirect(new URL("/login", request.url))
    }

    if (isAuthPath && hasRefreshToken) {
        return NextResponse.redirect(new URL("/", request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/login", "/register", "/"],
}
