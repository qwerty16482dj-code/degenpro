import { create } from 'zustand';

export const useTokenStore = create((set) => ({
  tokens: [],
  isLoading: false,
  
  // Добавление новых токенов (фильтруем дубликаты)
  setTokens: (newTokens) => set((state) => {
    const uniqueTokens = [...newTokens, ...state.tokens]
      .filter((v, i, a) => a.findIndex(t => t.pairAddress === v.pairAddress) === i)
      .slice(0, 50); // Храним только последние 50 для производительности
    return { tokens: uniqueTokens, isLoading: false };
  }),

  setLoading: (status) => set({ isLoading: status }),
}));