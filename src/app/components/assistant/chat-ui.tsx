"use client";

import { Thread } from "@/components/assistant-ui/thread";
import { useAssistantRuntime } from "@assistant-ui/react";

export const ChatUI = () => {
  const aRuntime = useAssistantRuntime();
  aRuntime.threads.main.import;

  return (<Thread />);
};
