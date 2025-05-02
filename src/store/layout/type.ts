export type AppLayoutState = {
  isAiChatOpen: boolean;
  isRuntimeOpen: boolean;
};

export type AppLayoutAction = {
  setIsRuntimeOpen: (open: AppLayoutState['isRuntimeOpen']) => void;
  setIsAiChatOpen: (open: AppLayoutState['isAiChatOpen']) => void;
};
