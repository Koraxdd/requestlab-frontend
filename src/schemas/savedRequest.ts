import { z } from "zod"
import { requestMethodEnum } from "./execute.schema"

export const savedRequestRequestSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Name is required")
        .max(100, "Name can't be longer than 100 characters"),
    method: requestMethodEnum,
    url: z
        .url()
        .min(1, "Url is required")
        .max(2048, "Url can't be longer than 2048 characters"),
    headers: z
        .array(
            z.object({
                key: z.string(),
                value: z.string(),
                enabled: z.boolean(),
            })
        )
        .nullable(),
    body: z.string().nullable(),
})

export type SavedRequestRequest = z.infer<typeof savedRequestRequestSchema>
