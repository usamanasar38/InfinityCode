import { makeAssistantToolUI } from "@assistant-ui/react";
import { LoaderCircleIcon } from "lucide-react";

export const BuildCodeAssistantTool = makeAssistantToolUI({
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
