import { z } from "zod";

export const groupSchema = z.object({
    name: z.string().min(1, { message: "Group Title is required" }),
    platformId: z.string().min(1, { message: "Platform ID is required" }),
})

export type GroupSchemaType = z.infer<typeof groupSchema>;