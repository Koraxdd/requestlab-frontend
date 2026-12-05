import { login } from "@/lib/api/auth"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import LoginForm from "./LoginForm"
import { makeStore } from "@/lib/stores/store"
import { Provider } from "react-redux"

const { pushMock } = vi.hoisted(() => ({ pushMock: vi.fn() }))

vi.mock("next/navigation", () => ({
    useRouter: () => ({ push: pushMock }),
}))

vi.mock("@/lib/api/auth", () => ({
    login: vi.fn(),
}))

function renderForm() {
    const store = makeStore()
    render(
        <Provider store={store}>
            <LoginForm />
        </Provider>
    )
    return store
}

describe("LoginForm", () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it("calls login with the typed email and password", async () => {
        vi.mocked(login).mockResolvedValue({ accessToken: "abc" })

        const user = userEvent.setup()
        const store = renderForm()

        await user.type(screen.getByLabelText(/email/i), "test@test.com")
        await user.type(screen.getByLabelText(/password/i), "password123")
        await user.click(screen.getByRole("button", { name: /sign in/i }))

        expect(login).toHaveBeenCalledWith({
            email: "test@test.com",
            password: "password123",
        })
        expect(pushMock).toHaveBeenCalledWith("/")
        expect(store.getState().auth.accessToken).toBe("abc")
    })

    it("doesn't call login if email is invalid", async () => {
        const user = userEvent.setup()
        renderForm()

        await user.type(screen.getByLabelText(/email/i), "invalid")
        await user.type(screen.getByLabelText(/password/i), "password123")
        await user.click(screen.getByRole("button", { name: /sign in/i }))

        expect(login).not.toHaveBeenCalled()
        expect(pushMock).not.toHaveBeenCalled()
        expect(
            screen.getByText("Please enter a valid email address")
        ).toBeInTheDocument()
    })
})
