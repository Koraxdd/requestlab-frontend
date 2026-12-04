import { screen } from "@testing-library/dom"
import { render } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import RegisterForm from "./RegisterForm"
import { register } from "@/lib/api/auth"

const { pushMock } = vi.hoisted(() => ({
    pushMock: vi.fn(),
}))

vi.mock("next/navigation", () => ({
    useRouter: () => ({ push: pushMock }),
}))

vi.mock("@/lib/api/auth", () => ({
    register: vi.fn(),
}))

describe("RegisterForm", () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it("calls register with typed name, email and password", async () => {
        vi.mocked(register).mockResolvedValue(null)

        const user = userEvent.setup()
        render(<RegisterForm />)

        await user.type(screen.getByLabelText(/name/i), "Test")
        await user.type(screen.getByLabelText(/email/i), "test@test.com")
        await user.type(screen.getByLabelText(/password/i), "password123")
        await user.click(screen.getByRole("button", { name: /sign up/i }))

        expect(register).toHaveBeenCalledWith({
            name: "Test",
            email: "test@test.com",
            password: "password123",
        })
        expect(pushMock).toHaveBeenCalledWith("/login")
    })

    it("displays email already taken message if typed a taken email", async () => {
        vi.mocked(register).mockResolvedValue({
            status: 409,
            message: "Email already taken",
            errors: { email: "Email already taken" },
        })

        const user = userEvent.setup()
        render(<RegisterForm />)

        await user.type(screen.getByLabelText(/name/i), "Test")
        await user.type(screen.getByLabelText(/email/i), "test@test.com")
        await user.type(screen.getByLabelText(/password/i), "password123")
        await user.click(screen.getByRole("button", { name: /sign up/i }))

        expect(register).toHaveBeenCalledWith({
            name: "Test",
            email: "test@test.com",
            password: "password123",
        })
        expect(pushMock).not.toHaveBeenCalled()
        expect(screen.getByText("Email already taken")).toBeInTheDocument()
    })
})
