import { z } from "zod"

export const requestMethodEnum = z.enum([
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
])

export type RequestMethod = z.infer<typeof requestMethodEnum>

export const executeRequestSchema = z.object({
    method: requestMethodEnum,
    url: z
        .url()
        .min(1, "Url is required")
        .max(2048, "Url can't be longer than 2048 characters"),
    headers: z.record(z.string(), z.array(z.string())).nullish(),
    body: z.string().nullish(),
})

export type ExecuteRequest = z.infer<typeof executeRequestSchema>
