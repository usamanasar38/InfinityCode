import { z } from "zod";

export const integrationSchema = z.object({
  name: z.string().min(1, { message: "Integration name is required" }),
  groupId: z.string().optional(),
  
  platformId: z.string({
    required_error: "Platform is required",
    invalid_type_error: "Platform must be a string",
  }).min(1, {
    message: "Platform is required",
  }),
  description: z.string().optional(),
  yaml: z.string().optional(),
  notes: z.string().optional(),
});

export type IntegrationSchemaType = z.infer<typeof integrationSchema>;
