import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { CodeEditorInitialState } from './state';
import type { CodeEditorAction, CodeEditorState } from './type';

const useCodeEditorStore = create<CodeEditorState & CodeEditorAction>()(
  immer((set, get) => ({
    ...CodeEditorInitialState,
    setFile: (file) => {
      set(() => ({ file }));
    },
  }))
);

export default useCodeEditorStore;
