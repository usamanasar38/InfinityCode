import { z } from "zod";

export const instanceSchema = z.object({
  platformId: z
    .string({
      required_error: "Platform is required",
      invalid_type_error: "Platform must be a string",
    })
    .min(1, {
      message: "Platform is required",
    }),
  name: z.string().min(1, { message: "Integration name is required" }),
  platformUserId: z
    .string()
    .min(1, { message: "Integration userId is required" }),
  password: z.string().min(6, { message: "Integration password is required" }),
  connectionString: z.string().optional(),
  notes: z.string().optional(),
});

export type InstanceSchemaType = z.infer<typeof instanceSchema>;
