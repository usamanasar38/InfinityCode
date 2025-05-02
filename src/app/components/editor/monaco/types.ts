export type TreeViewElement = {
  id: string;
  name: string;
  path: string;
  isFolder: boolean;
  isSelectable?: boolean;
  children: TreeViewElement[];
};