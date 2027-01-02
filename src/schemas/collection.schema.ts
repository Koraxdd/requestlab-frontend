import { z } from "zod"

export const collectionRequestSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Name is required")
        .max(100, "Name can't be longer than 100 characters"),
})

export type CollectionRequest = z.infer<typeof collectionRequestSchema>
