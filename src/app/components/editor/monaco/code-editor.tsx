"use client";

import OpenAI from "@/components/icons/openai";
import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { debounce } from "@/lib/debounce";
import { useProjectFile, useProjectFileSave } from "@/rq/hooks/project";
import { useAppLayoutStore, useCodeEditorStore } from "@/store";
import { Editor } from "@monaco-editor/react";
import { ChevronsDownIcon, ChevronsUpIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { FilesTree } from "../files/files-tree";

const NO_FILE_CONTENT = "Select a file to view its contents.";

export const CodeEditor = () => {
  const { isAiChatOpen, setIsAiChatOpen } = useAppLayoutStore();
  const { file: selectedFile } = useCodeEditorStore();
  const { data } = useProjectFile(selectedFile?.path);

  const { mutateAsync: saveAndSyncFiles } = useProjectFileSave();

  const [fileContent, setFileContent] = useState("");

  useEffect(() => {
    setFileContent(data || "");
  }, [data]);

  const toggleChat = () => {
    setIsAiChatOpen(!isAiChatOpen);
  };

  const saveFile = useCallback(
    async (content?: string) => {
      saveAndSyncFiles({
        filePath: selectedFile!.path,
        content: content ?? fileContent,
      });
    },
    [fileContent, selectedFile, saveAndSyncFiles]
  );

  const onTextChange = debounce((content: string | undefined) => {
    if (
      NO_FILE_CONTENT === content ||
      !selectedFile?.path ||
      fileContent === content
    )
      return;
    console.log(fileContent);
    setFileContent(content ?? "");
    saveFile(content);
  }, 1000);

  return (
    <ResizablePanelGroup direction="horizontal" className="size-full">
      <ResizablePanel defaultSize={30} minSize={30}>
        <div className="flex flex-col h-full">
          <FilesTree />
          <div className="bg-background -mx-0.25 flex items-center justify-between gap-1 rounded-t-md border-x border-t px-2 py-0.5">
            <div className=""></div>
            <div className="rounded-md">
              <Button
                type="button"
                variant="ghost"
                onClick={toggleChat}
                className="h-6 text-sm rounded-md"
              >
                ChatGPT <OpenAI />
                {isAiChatOpen ? <ChevronsDownIcon /> : <ChevronsUpIcon />}
              </Button>
            </div>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle className="mx-1" />
      <ResizablePanel className="min-w-100">
        <Editor
          height="100%"
          theme="vs-dark"
          value={fileContent ?? NO_FILE_CONTENT}
          onChange={onTextChange}
          options={{
            readOnly: !fileContent,
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: "on",
            scrollBeyondLastLine: false,
          }}
        />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};
