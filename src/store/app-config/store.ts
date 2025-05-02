import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { AppConfigInitialState } from './state';
import type { AppConfigAction, AppConfigState } from './type';

const useAppConfigStore = create<AppConfigState & AppConfigAction>()(
  immer((set, get) => ({
    ...AppConfigInitialState,
    setIsAdvanceModeEnabled: (open: boolean) => {
      set(() => ({ isAdvanceModeEnabled: open }));
    },
  }))
);

export default useAppConfigStore;
