import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CodeBlock } from "@/components/ui/code-block";
import { GenerateCodeToolSchemaType } from "@/schemas/tools";
import {
  makeAssistantToolUI
} from "@assistant-ui/react";
import { LoaderCircleIcon } from "lucide-react";

export const GenerateCodeAssistantToolUI = makeAssistantToolUI<
  GenerateCodeToolSchemaType,
  string
>({
  toolName: "generateCode",
  render: ({ args, status, ...rest }) => {
    const isRunning =
      status.type === "running" || status.type === "requires-action";
    if (status.type === "incomplete" && status.error) {
      return `There is some error ${status.error}`;
    }
    if (!args?.filePath) {
      return "";
    }

    if (isRunning) {
      return (
        <div className="w-full text-muted-foreground outline-hidden flex cursor-pointer items-center justify-start py-1.5 gap-1.5 px-3 transition-colors">
          <LoaderCircleIcon className="animate-spin !rotate-0 size-4" />{" "}
          Generating file...
        </div>
      );
    }

    return (
      <div className="w-full">
        <Accordion
          type="single"
          collapsible
          defaultValue=""
          className="border-input overflow-hidden rounded-2xl border inline-block text-xs"
        >
          <AccordionItem value={args.filePath}>
            <AccordionTrigger
              isChevronOnLeft
              className="text-muted-foreground outline-hidden flex cursor-pointer items-center justify-start py-1.5 gap-1.5 px-3 transition-colors"
            >
              {args.filePath}
            </AccordionTrigger>
            <AccordionContent>
              {!!args?.codeEdit && (
                <CodeBlock
                  filename={args.filePath}
                  code={args.codeEdit}
                  language="ts"
                />
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    );
  },
});
