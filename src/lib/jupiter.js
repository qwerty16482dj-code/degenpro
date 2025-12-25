'use client';

export const openSwap = (tokenAddress) => {
  if (typeof window !== 'undefined' && window.Jupiter) {
    window.Jupiter.init({
      displayMode: "modal",
      mint: tokenAddress, // Подставляем адрес монеты, которую хотим купить
      endpoint: "https://api.mainnet-beta.solana.com", // Твой RPC узел
      strictTokenList: false,
      formProps: {
        fixedOutputMint: true, // Фиксируем токен на выходе
      },
      // Стилизация под твой дизайн
      theme: 'dark',
      widgetStyle: {
        backgroundColor: "#0d0d0d",
        accentColor: "#10b981",
      }
    });
  } else {
    console.error("Jupiter Terminal не загружен");
  }
};