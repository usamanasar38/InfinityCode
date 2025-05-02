import { File, Folder } from "@/components/magicui/file-tree";
import { useCodeEditorStore } from "@/store";
import { useCallback, useState } from "react";
import { TreeViewElement } from "../monaco/types";

export const TreeItem: React.FC<{ item: TreeViewElement }> = ({ item }) => {
  const { file, setFile } = useCodeEditorStore();
  const [isOpened, setIsOpened] = useState(false);
  const onClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      if (!item.isFolder) {
        setFile(item);
        return;
      }
      setIsOpened(!isOpened);
    },
    [isOpened, item, setFile]
  );

  if (item.isFolder) {
    return (
      <Folder element={item.name} value={item.id}>
        {item.children.map((subItem) => (
          <TreeItem key={subItem.id} item={subItem} />
        ))}
      </Folder>
    );
  }

  return <File value={item.id} isSelect={file?.id === item.id} onClick={onClick}>{item.name}</File>;
};
