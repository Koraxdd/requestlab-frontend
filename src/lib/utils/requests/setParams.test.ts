import { describe, expect, it } from "vitest"
import { setParams } from "./setParams"

const row = (key: string, value: string, enabled = true) => ({
    id: crypto.randomUUID(),
    key,
    value,
    enabled,
})

describe("setParams", () => {
    it("return original url when there are no rows", () => {
        expect(setParams("https://example.com/posts", [])).toBe(
            "https://example.com/posts"
        )
    })

    it("appends enabled rows as a query string", () => {
        expect(setParams("https://example.com/posts", [row("a", "1")])).toBe(
            "https://example.com/posts?a=1"
        )
    })

    it("appends multiple enabled rows as a chained query string", () => {
        expect(
            setParams("https://example.com/posts", [
                row("a", "1"),
                row("b", "2"),
            ])
        ).toBe("https://example.com/posts?a=1&b=2")
    })

    it("skips disabled rows", () => {
        expect(
            setParams("https://example.com/posts", [row("a", "1", false)])
        ).toBe("https://example.com/posts")
    })

    it("skips empty keys", () => {
        expect(setParams("https://example.com/posts", [row("", "1")])).toBe(
            "https://example.com/posts"
        )
    })
})
