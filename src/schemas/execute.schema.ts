import { z } from "zod"

const requestMethodEnum = z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"])

export type RequestMethod = z.infer<typeof requestMethodEnum>

export const executeRequestSchema = z.object({
    method: requestMethodEnum,
    url: z.url().max(2048),
    headers: z.record(z.string(), z.array(z.string())).nullish(),
    body: z.string().nullish(),
})

export type ExecuteRequest = z.infer<typeof executeRequestSchema>
