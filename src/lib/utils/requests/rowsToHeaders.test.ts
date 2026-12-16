import { describe, expect, it } from "vitest"
import { rowsToHeaders } from "./rowsToHeaders"

const row = (key: string, value: string, enabled = true) => ({
    id: crypto.randomUUID(),
    key,
    value,
    enabled,
})

describe("rowsToHeaders", () => {
    it("returns empty object when there are no rows", () => {
        expect(rowsToHeaders([])).toEqual({})
    })

    it("appends enabled row to headers object", () => {
        expect(rowsToHeaders([row("abc", "123")])).toEqual({ abc: ["123"] })
    })

    it("setting 2 values to the same key appends both of them to the array", () => {
        expect(rowsToHeaders([row("abc", "123"), row("abc", "456")])).toEqual({
            abc: ["123", "456"],
        })
    })

    it("skips disabled rows", () => {
        expect(rowsToHeaders([row("abc", "123", false)])).toEqual({})
    })

    it("skips empty keys", () => {
        expect(rowsToHeaders([row("", "123")])).toEqual({})
    })
})
