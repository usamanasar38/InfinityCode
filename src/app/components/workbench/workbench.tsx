"use client";
import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Tabs } from "@/components/ui/tabs";
import { useProjectBuild } from "@/rq/hooks/project";
import { useAppLayoutStore } from "@/store";
import {
  ChevronsLeftIcon,
  ChevronsRightIcon,
  LoaderCircleIcon,
  PlayIcon,
} from "lucide-react";
import { useCallback } from "react";
import { toast } from "sonner";
import { CodeEditor } from "../editor/monaco/code-editor";
import { RuntimeOutput } from "../editor/runtime/runtime-output";


export const Workbench = () => {
  // const { isAdvanceModeEnabled, setIsAdvanceModeEnabled } = useAppConfigStore();
  const {
    mutateAsync: buildProject,
    data,
    isPending: isProjectBuildInProgress,
  } = useProjectBuild();

  const runProjectBuildCommand = useCallback(async () => {
    await buildProject();
    toast.success("Deploy command executed successfully!");
  }, [buildProject]);
  const { isRuntimeOpen, setIsRuntimeOpen } = useAppLayoutStore();

  const toggleRuntimeWindow = () => {
    setIsRuntimeOpen(!isRuntimeOpen);
  };

  return (
    <ResizablePanel>
      <Tabs defaultValue="code" className="flex h-full flex-col">
        <div className="@container bg-background/95 text-foreground flex flex-row items-center justify-between border-b px-2 py-2 md:px-4">
          <div className="flex items-center w-full justify-end space-x-1 md:space-x-2">
            <Button variant="outline" className="text-primary border-primary dark:border-primary" onClick={runProjectBuildCommand}>
              {!isProjectBuildInProgress && (
                <>
                  <PlayIcon /> Deploy
                </>
              )}
              {isProjectBuildInProgress && (
                <>
                  <LoaderCircleIcon className="animate-spin" /> Deploying
                </>
              )}
            </Button>
            {/* <div className="flex items-center space-x-2">
              <Switch
                id="advance-mode"
                checked={isAdvanceModeEnabled}
                onCheckedChange={setIsAdvanceModeEnabled}
              />
              <Label htmlFor="advance-mode">Advance Mode</Label>
            </div> */}
            <Button variant="ghost" className="text-primary" onClick={toggleRuntimeWindow}>
              Runtime CLI{isRuntimeOpen ? <ChevronsRightIcon /> : <ChevronsLeftIcon />}
            </Button>
          </div>
        </div>
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel>
            <CodeEditor />
          </ResizablePanel>
          <ResizableHandle disabled />
          <RuntimeOutput output={data?.output ?? ""} />
        </ResizablePanelGroup>
      </Tabs>
    </ResizablePanel>
  );
};
