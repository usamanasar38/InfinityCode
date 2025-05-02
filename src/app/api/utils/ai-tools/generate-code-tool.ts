import { GenerateCodeToolSchema } from "@/schemas/tools";
import { tool } from "ai";
import { writeFileContent } from "../files";

export const GenerateCodeTool = tool({
  description:
    "Generate ServiceNow Fluent TypeScript code for given YAML to specific file",
  parameters: GenerateCodeToolSchema,
  execute: async ({ filePath, codeEdit }) => {
    writeFileContent(filePath, codeEdit);
    return "File generated successfully. Run buildCode tool to check if code is error free.";
  },
});
