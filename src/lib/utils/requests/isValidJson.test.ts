import { describe, expect, it } from "vitest"
import { isValidJson } from "./isValidJson"

describe("isValidJson", () => {
    it("valid object returns true", () => {
        expect(isValidJson(JSON.stringify({ name: "Bob" }))).toEqual(true)
    })

    it("plain text returns false", () => {
        expect(isValidJson("testing")).toEqual(false)
    })

    it("empty string returns false", () => {
        expect(isValidJson("")).toEqual(false)
    })
})
