"use client";

import { Tree } from "@/components/magicui/file-tree";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useProjectFiles } from "@/rq/hooks/project";
import { TreeItem } from "./tree-item";

const SUPPORT_FILES = "Support Files";

export const FilesTree = () => {
  const { data: files, isError } = useProjectFiles();

  if (isError) {
    return <div className="text-destructive">Something went wrong!</div>;
  }

  if (!files?.length) {
    return <div>Now files in the project</div>;
  }

  return (
    <Tree
      className="overflow-hidden rounded-md bg-background p-2"
      initialExpandedItems={["src", "src/fluent"]}
      elements={files}
    >
      <Accordion type="single" collapsible>
        <AccordionItem value={SUPPORT_FILES}>
          <AccordionTrigger>{SUPPORT_FILES}</AccordionTrigger>
          <AccordionContent>
            {files
              .filter((file) => !file.path.startsWith("src"))
              .map((item) => (
                <TreeItem key={item.id} item={item} />
              ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      {files
        .filter((file) => file.path.startsWith("src"))
        .map((item) => (
          <TreeItem key={item.id} item={item} />
        ))}
    </Tree>
  );
};
