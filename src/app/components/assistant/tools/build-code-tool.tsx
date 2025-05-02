import { DataServiceClient } from "@/lib/data-service-client";
import { makeAssistantToolUI, tool } from "@assistant-ui/react";
import { LoaderCircleIcon } from "lucide-react";
import { z } from "zod";

export const buildCode = tool({
  description:
    "Run build command to check if the project can be build successfully and there are not error in the code. It returns the output of build command 'npx now-sdk build'. On error, if it is in generated file, fix the code and update file else let user know about the error.",
  parameters: z.object({
    command: z
    .string()
    .describe(
      "The terminal command to execute."
    ),
  }),
  execute: async () => {
    const res = await DataServiceClient.post<{
      output: string;
      errOutput: string;
      success: boolean;
    }>("/project/command/build");
    if (!res.data.success) {
      return `There is some error in the code. Please check the error message: ${res.data.output}`;
    }
    return res.data.output;
  },
});

export const BuildCodeAssistantTool = makeAssistantToolUI({
  // ...buildCode,
  toolName: "buildCode",
  render: ({ status }) => {
    if (status.type === "incomplete" && status.error) {
      return `There is some error ${status.error}`;
    }
    if (status.type === "running" || status.type === 'requires-action') {
      return (
        <div className="w-full text-muted-foreground outline-hidden flex cursor-pointer items-center justify-start py-1.5 gap-1.5 px-3 transition-colors">
          <LoaderCircleIcon className="animate-spin !rotate-0 size-4" />{" "}
          Checking Error...
        </div>
      );
    }
    return null;
  },
});
