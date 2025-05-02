"use client";

import { Thread } from "@/components/assistant-ui/thread";
import { Button } from "@/components/ui/button";
import { ResizablePanel } from "@/components/ui/resizable";
import { getQueryClient } from "@/rq/get-query-client";
import { PROJECT_KEYS } from "@/rq/hooks/project";
import { useAppLayoutStore } from "@/store";
import { useChat } from "@ai-sdk/react";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { useVercelUseChatRuntime } from "@assistant-ui/react-ai-sdk";
import { ChevronsDownIcon, ChevronsUpIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { ImperativePanelHandle } from "react-resizable-panels";
import { BuildCodeAssistantTool } from "./tools/build-code-tool";
import { GenerateCodeAssistantToolUI } from "./tools/generate-code-tool";

const MIN_SIZE = 36;
const MAX_SIZE = 100;

const queryClient = getQueryClient();
export const Assistant = () => {
  const panelRef = useRef<ImperativePanelHandle>(null);
  const { isAiChatOpen, setIsAiChatOpen } = useAppLayoutStore();

  const chat = useChat({
    api: "/api/chat",
    onFinish(message) {
      const isNewCodeGenerated = message.parts?.some(
        (part) =>
          part.type === "tool-invocation" &&
          part.toolInvocation.toolName === "generateCode"
      );
      if (isNewCodeGenerated) {
        queryClient.invalidateQueries({
          queryKey: [PROJECT_KEYS.GET_PROJECT_FILES],
        });
      }
    },
  });

  const runtime = useVercelUseChatRuntime(chat);

  const toggleChat = () => {
    setIsAiChatOpen(!isAiChatOpen);
  };

  const onChatViewChange = () => {
    if (!panelRef.current) return;

    if (isAiChatOpen) {
      panelRef.current?.expand();
      return;
    }
    panelRef.current?.collapse();
  };

  useEffect(() => {
    onChatViewChange();
  }, [isAiChatOpen]);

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
        <div className="flex h-9 items-center justify-between px-2">
          <div className="flex min-w-0 items-center gap-1.5">
            {/* <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="bg-border shrink-0 !h-5"
            />
            <div className="group flex min-w-0 cursor-pointer items-center gap-2 text-left">
              <h2 className="hover:bg-muted flex min-w-0 items-center gap-2 rounded-lg px-1.5 py-0.5 text-sm font-medium">
                <span className="truncate">Project Title</span>
              </h2>
            </div> */}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleChat}>
              {isAiChatOpen ? <ChevronsDownIcon /> : <ChevronsUpIcon />}
            </Button>
          </div>
        </div>
        <AssistantRuntimeProvider runtime={runtime}>
          <Thread />
          <GenerateCodeAssistantToolUI />
          <BuildCodeAssistantTool />
        </AssistantRuntimeProvider>
      </div>
    </ResizablePanel>
  );
};
