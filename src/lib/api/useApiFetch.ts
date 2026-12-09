import { useAppDispatch, useAppSelector } from "../stores/hooks"
import { refresh } from "./auth"
import { isAppError } from "../utils/errors"
import { setAccessToken } from "../stores/authSlice"
import { useCallback } from "react"

export type ApiFetch = (url: string, options?: RequestInit) => Promise<Response>

export function useApiFetch() {
    const dispatch = useAppDispatch()
    const accessToken = useAppSelector((state) => state.auth.accessToken)

    return useCallback(
        async function apiFetch(url: string, options: RequestInit = {}) {
            const res = await fetch(url, {
                ...options,
                credentials: "include",
                headers: {
                    ...options.headers,
                    Authorization: `Bearer ${accessToken}`,
                },
            })

            if (res.status !== 401) {
                return res
            }

            const result = await refresh()

            if (isAppError(result)) {
                dispatch(setAccessToken(null))
                throw new Error("Session expired")
            }

            dispatch(setAccessToken(result.accessToken))

            return await fetch(url, {
                ...options,
                credentials: "include",
                headers: {
                    ...options.headers,
                    Authorization: `Bearer ${result.accessToken}`,
                },
            })
        },
        [accessToken, dispatch]
    )
}
