import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { AppLayoutInitialState } from './state';
import type { AppLayoutAction, AppLayoutState } from './type';

const useAppLayoutStore = create<AppLayoutState & AppLayoutAction>()(
  immer((set, get) => ({
    ...AppLayoutInitialState,
    setIsRuntimeOpen: (open: boolean) => {
      set(() => ({ isRuntimeOpen: open }));
    },
    setIsAiChatOpen: (open: boolean) => {
      set(() => ({ isAiChatOpen: open }));
    },
  }))
);

export default useAppLayoutStore;
