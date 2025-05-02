import { tool } from "ai";
import { z } from "zod";
import { buildCode } from "../commands";

export const BuildCodeTool = tool({
  description:
    "Run build command to check if the project can be build successfully and there are not error in the code. It returns the output of build command 'npx now-sdk build'. On error, if it is in generated file, fix the code and update file else let user know about the error.",
  parameters: z.object({}),
  execute: async () => {
    const res = await buildCode();
    if (!res.success) {
      return `There is some error in the code. Please check the error message: ${res.output}`;
    }
    return res.output;
  },
});
