import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { getCsrfToken, login, logout, register } from "./auth"

const fetchMock = vi.fn()

beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock)
})

afterEach(() => {
    vi.unstubAllGlobals()
    vi.clearAllMocks()
    document.cookie = "XSRF-TOKEN=; max-age=0"
})

describe("register", () => {
    it("sends data and returns nothing", async () => {
        fetchMock.mockResolvedValue({ ok: true })

        const body = {
            name: "Test",
            email: "test@test.com",
            password: "password123",
        }

        await register(body)

        expect(fetchMock).toHaveBeenCalledWith(
            "/api/v1/auth/register",
            expect.objectContaining({
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })
        )
    })
})

describe("login", () => {
    it("sends the credentials with cookies included and returns access token", async () => {
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({ accessToken: "abc" }),
        })

        const body = {
            email: "test@test.com",
            password: "password123",
        }

        const result = await login(body)

        expect(fetchMock).toHaveBeenCalledWith(
            "/api/v1/auth/login",
            expect.objectContaining({
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })
        )
        expect(result).toEqual({ accessToken: "abc" })
    })
})

describe("logout", () => {
    const replaceMock = vi.fn()

    beforeEach(() => {
        vi.stubGlobal("location", { replace: replaceMock })
        document.cookie = "XSRF-TOKEN=abc"
        fetchMock.mockResolvedValue({ ok: true })
    })

    it("sends the CSRF token as a header with credentials", async () => {
        await logout()

        expect(fetchMock).toHaveBeenCalledWith(
            "/api/v1/auth/logout",
            expect.objectContaining({
                method: "POST",
                credentials: "include",
                headers: { "X-XSRF-TOKEN": "abc" },
            })
        )
    })

    it("redirects to /login even if the request fails", async () => {
        fetchMock.mockRejectedValue(new Error("network"))

        await expect(logout()).rejects.toThrow()
        expect(replaceMock).toHaveBeenCalledWith("/login")
    })
})

describe("getCsrfToken", () => {
    it("returns the cookie value without calling the server when the cookie already exists", async () => {
        document.cookie = "XSRF-TOKEN=abc"

        const token = await getCsrfToken()

        expect(token).toBe("abc")
        expect(fetchMock).not.toHaveBeenCalled()
    })

    it("calls /csrf when the cookie is missing", async () => {
        fetchMock.mockImplementation(async () => {
            document.cookie = "XSRF-TOKEN=abc"
            return { ok: true }
        })

        const token = await getCsrfToken()

        expect(fetchMock).toHaveBeenCalledWith(
            "/api/v1/auth/csrf",
            expect.objectContaining({ credentials: "include" })
        )
        expect(token).toBe("abc")
    })
})
