import {
  ResizableHandle,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Assistant } from "./components/assistant/assistant";
import { Workbench } from "./components/workbench/workbench";

export default function Page() {
  return (
    <div className="flex-1 overflow-hidden">
      <div className="bg-background relative flex size-full overflow-hidden">
        <div className="flex size-full overflow-hidden">
          <ResizablePanelGroup direction="vertical">
            <Workbench />
            <ResizableHandle disabled />
            <Assistant />
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  );
}
