"use client";

import { CodeBlock } from "@/components/ui/code-block";
import { ResizablePanel } from "@/components/ui/resizable";
import { useAppLayoutStore } from "@/store";
import { useEffect, useRef } from "react";
import { ImperativePanelHandle } from "react-resizable-panels";

const MIN_SIZE = 20;
const MAX_SIZE = 100;

export const RuntimeOutput = ({ output }: { output: string }) => {
  const panelRef = useRef<ImperativePanelHandle>(null);
  const { isRuntimeOpen } = useAppLayoutStore();

  const onChatViewChange = () => {
    if (!panelRef.current) return;

    if (isRuntimeOpen) {
      panelRef.current?.expand();
      return;
    }
    panelRef.current?.collapse();
  };

  useEffect(() => {
    onChatViewChange();
  }, [isRuntimeOpen]);

  return (
    <ResizablePanel
      minSize={MIN_SIZE}
      defaultSize={MIN_SIZE}
      maxSize={MAX_SIZE}
      ref={panelRef}
      collapsible
      className="flex max-h-svh"
    >
      <div className="flex flex-col size-full">
        <CodeBlock
          className="h-full p-8 rounded-none"
          filename=""
          code={output}
          language="shell"
        />
      </div>
    </ResizablePanel>
  );
};
