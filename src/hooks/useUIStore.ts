import { create } from 'zustand';

interface UIState {
  hideChatFabCount: number;
  pushHideChatFab: () => void;
  popHideChatFab: () => void;
  // keep for backwards compatibility if needed, but not recommended
  setShowChatFab: (visible: boolean) => void;
  showChatFab: boolean;
}

export const useUIStore = create<UIState>((set) => ({
  hideChatFabCount: 0,
  pushHideChatFab: () => set((state) => ({ hideChatFabCount: state.hideChatFabCount + 1, showChatFab: false })),
  popHideChatFab: () => set((state) => {
    const newCount = Math.max(0, state.hideChatFabCount - 1);
    return { hideChatFabCount: newCount, showChatFab: newCount === 0 };
  }),
  showChatFab: true,
  setShowChatFab: (visible) => set({ showChatFab: visible, hideChatFabCount: visible ? 0 : 1 }),
}));
