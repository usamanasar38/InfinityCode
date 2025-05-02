import { TreeViewElement } from "@/app/components/editor/monaco/types";

export type CodeEditorState = {
  file?: TreeViewElement;
};

export type CodeEditorAction = {
  setFile: (file: CodeEditorState['file']) => void;
};
