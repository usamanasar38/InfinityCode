"use client";

import { Tree } from "@/components/magicui/file-tree";
import { useProjectFiles } from "@/rq/hooks/project";
import { TreeItem } from "./tree-item";

export const FilesTree = () => {
  const { data: files, isError } = useProjectFiles();

  if (isError) {
    return (<div className="text-destructive">Something went wrong!</div>)
  }

  if (!files?.length) {
    return (<div>Now files in the project</div>);
  }

  return (
    <Tree
        className="overflow-hidden rounded-md bg-background p-2"
        initialExpandedItems={[]}
        elements={files}
      >
        {files.map((item) => (<TreeItem key={item.id} item={item} />))}
      </Tree>
  );
};
