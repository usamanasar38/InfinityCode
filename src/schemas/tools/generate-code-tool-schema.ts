import { z } from "zod";

export const GenerateCodeToolSchema = z.object({
  filePath: z.string().describe("Target file path to be generated"),
  summary: z
    .string()
    .describe("Summary to show to user what this tool is doing"),
  codeEdit: z.string().describe("Code to write in the file"),
});

export type GenerateCodeToolSchemaType = z.infer<typeof GenerateCodeToolSchema>;