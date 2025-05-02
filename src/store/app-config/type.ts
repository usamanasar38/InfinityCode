export type AppConfigState = {
  isAdvanceModeEnabled: boolean;
};

export type AppConfigAction = {
  setIsAdvanceModeEnabled: (open: AppConfigState['isAdvanceModeEnabled']) => void;
};
