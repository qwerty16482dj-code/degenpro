const API_URL = 'https://api.dexscreener.com/token-profiles/latest/v1';

export const fetchLatestTokens = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    
    // DEX Screener возвращает массив профилей
    return data.map(item => ({
      name: item.tokenAddress.slice(0, 6), // Временное имя, если профиль пустой
      symbol: item.chainId === 'solana' ? 'SOL_TOKEN' : 'ETH_TOKEN',
      pairAddress: item.tokenAddress,
      url: item.url,
      description: item.description,
      icon: item.icon,
      links: item.links || []
    }));
  } catch (error) {
    console.error("Error fetching tokens:", error);
    return [];
  }
};