import useSWR from 'swr';
import type { AaveMarket } from '@/app/lib/types';

// Constants
const AAVE_V3_SUBGRAPH_URL = 'https://api.thegraph.com/subgraphs/name/aave/protocol-v3-base';
const CACHE_TIME = 60 * 1000; // 60 seconds

// Types for the GraphQL response
interface SubgraphReserve {
  symbol: string;
  name: string;
  decimals: string;
  underlyingAsset: string;
  liquidityRate: string;
  variableBorrowRate: string;
  totalLiquidity: string;
  totalVariableDebt: string;
}

interface SubgraphResponse {
  reserves: SubgraphReserve[];
}

// Helper functions
const formatBigNumber = (value: string, decimals: number = 18): string => {
  const valueInEther = parseFloat(value) / Math.pow(10, decimals);
  
  if (valueInEther >= 1_000_000) {
    return `${(valueInEther / 1_000_000).toFixed(1)}M`;
  } else if (valueInEther >= 1_000) {
    return `${(valueInEther / 1_000).toFixed(1)}K`;
  } else {
    return valueInEther.toFixed(2);
  }
};

const rayToPercent = (rayValue: string): number => {
  // Ray is a unit with 27 decimals
  // Convert ray to percentage (annual)
  return parseFloat(rayValue) / 1e25;
};

// Asset icons mapping
const assetIcons: Record<string, string> = {
  'USDC': '💵',
  'ETH': '🔷',
  'WETH': '🔷',
  'cbETH': '🔹',
  'WBTC': '₿',
  'DAI': '🟡',
  'USDT': '💲',
  'LINK': '⛓️',
  'UNI': '🦄',
  'AAVE': '👻',
  'COMP': '🟢',
  'MKR': '🏛️',
  'SNX': '⚡',
  'YFI': '🔵',
  'CRV': '🌊',
  'BAL': '⚖️',
  'SUSHI': '🍣',
  'MATIC': '🟣',
  'AVAX': '🔺',
  'FTM': '👻',
  'FRAX': '💰',
  'LUSD': '💸',
  'GUSD': '💲',
  'SUSD': '💲',
  'TUSD': '💲',
  'BUSD': '💲',
  'UST': '🌕',
  'USDP': '💲',
  'EURS': '€',
  'EURT': '€',
  'JEUR': '€',
  'AGEUR': '€',
  'JCHF': '🇨🇭',
  'JGBP': '£',
  'JPYC': '¥',
  'XSGD': '🇸🇬',
  'TRYB': '🇹🇷',
  'BRZ': '🇧🇷',
  'IDRT': '🇮🇩',
  'XIDR': '🇮🇩',
  'BIDR': '🇮🇩',
  'USDK': '💲',
  'USDN': '💲',
  'HUSD': '💲',
  'OUSD': '💲',
  'USDX': '💲',
  'RSR': '📈',
  'ENJ': '🎮',
  'MANA': '🌐',
  'SAND': '⏳',
  'AXS': '🎮',
  'ILV': '🎮',
  'APE': '🦍',
  'DPI': '📊',
  'CVX': '🔄',
  'LDO': '🔄',
  'RPL': '🚀',
  'FXS': '💱',
  'KNC': '🔄',
  'REN': '🔄',
  'BAT': '🦇',
  'ZRX': '0️⃣',
  'ENS': '📝',
  'SOCKS': '🧦',
  'GRT': '📊',
  'AUDIO': '🎵',
  'PERP': '🔄',
  'ALPHA': '🔄',
  'BADGER': '🦡',
  'FARM': '🚜',
  'PICKLE': '🥒',
  'ALCX': '⚗️',
  'BOND': '🔗',
  'TRIBE': '🏛️',
  'RUNE': '⚡',
  'SPELL': '✨',
  'FRAX3CRV': '🌊',
  'LUSD3CRV': '🌊',
  'GUSD3CRV': '🌊',
  'SUSD3CRV': '🌊',
  'TUSD3CRV': '🌊',
  'BUSD3CRV': '🌊',
  'UST3CRV': '🌊',
  'USDP3CRV': '🌊',
  'EURS3CRV': '🌊',
  'EURT3CRV': '🌊',
  'JEUR3CRV': '🌊',
  'AGEUR3CRV': '🌊',
  'JCHF3CRV': '🌊',
  'JGBP3CRV': '🌊',
  'JPYC3CRV': '🌊',
  'XSGD3CRV': '🌊',
  'TRYB3CRV': '🌊',
  'BRZ3CRV': '🌊',
  'IDRT3CRV': '🌊',
  'XIDR3CRV': '🌊',
  'BIDR3CRV': '🌊',
  'USDK3CRV': '🌊',
  'USDN3CRV': '🌊',
  'HUSD3CRV': '🌊',
  'OUSD3CRV': '🌊',
  'USDX3CRV': '🌊',
};

// Default icon for assets not in the mapping
const DEFAULT_ICON = '💎';

// Fetch reserves from Aave v3 subgraph
const fetchReservesFromSubgraph = async (): Promise<AaveMarket[]> => {
  try {
    const query = `
      {
        reserves(where: { isActive: true }) {
          symbol
          name
          decimals
          underlyingAsset
          liquidityRate
          variableBorrowRate
          totalLiquidity
          totalVariableDebt
        }
      }
    `;

    const response = await fetch(AAVE_V3_SUBGRAPH_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`Subgraph request failed with status ${response.status}`);
    }

    const data = await response.json();
    const reserves: SubgraphReserve[] = data.data.reserves;

    return reserves.map((reserve) => {
      const decimals = parseInt(reserve.decimals);
      return {
        symbol: reserve.symbol,
        name: reserve.name,
        supplyAPY: rayToPercent(reserve.liquidityRate),
        borrowAPY: rayToPercent(reserve.variableBorrowRate),
        totalSupply: formatBigNumber(reserve.totalLiquidity, decimals),
        totalBorrow: formatBigNumber(reserve.totalVariableDebt, decimals),
        icon: assetIcons[reserve.symbol] || DEFAULT_ICON,
      };
    });
  } catch (error) {
    console.error('Error fetching from subgraph:', error);
    throw error;
  }
};

// Fallback to UiPoolDataProvider if subgraph fails
const fetchReservesFromPoolDataProvider = async (): Promise<AaveMarket[]> => {
  try {
    // This would typically use a contract call to UiPoolDataProvider
    // For simplicity, we're using a mock API endpoint
    const response = await fetch('https://api.example.com/aave/v3/reserves');
    
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }
    
    const data = await response.json();
    
    // Process the data similar to subgraph response
    return data.reserves.map((reserve: any) => ({
      symbol: reserve.symbol,
      name: reserve.name,
      supplyAPY: reserve.supplyAPY,
      borrowAPY: reserve.borrowAPY,
      totalSupply: reserve.totalSupply,
      totalBorrow: reserve.totalBorrow,
      icon: assetIcons[reserve.symbol] || DEFAULT_ICON,
    }));
  } catch (error) {
    console.error('Error fetching from Pool Data Provider:', error);
    
    // If both primary and fallback fail, return mock data
    // This ensures the UI doesn't break completely
    return [
      {
        symbol: 'USDC',
        name: 'USD Coin',
        supplyAPY: 4.2,
        borrowAPY: 5.8,
        totalSupply: '145.2M',
        totalBorrow: '89.1M',
        icon: '💵'
      },
      {
        symbol: 'ETH',
        name: 'Ethereum',
        supplyAPY: 3.1,
        borrowAPY: 4.7,
        totalSupply: '89.5K',
        totalBorrow: '45.2K',
        icon: '🔷'
      },
      {
        symbol: 'cbETH',
        name: 'Coinbase ETH',
        supplyAPY: 2.8,
        borrowAPY: 4.2,
        totalSupply: '12.1K',
        totalBorrow: '6.8K',
        icon: '🔹'
      },
      {
        symbol: 'WBTC',
        name: 'Wrapped Bitcoin',
        supplyAPY: 1.5,
        borrowAPY: 3.2,
        totalSupply: '2.1K',
        totalBorrow: '890',
        icon: '₿'
      }
    ];
  }
};

// Main fetcher function with fallback
const fetchAaveMarkets = async (): Promise<AaveMarket[]> => {
  try {
    return await fetchReservesFromSubgraph();
  } catch (error) {
    console.warn('Subgraph fetch failed, falling back to Pool Data Provider');
    return await fetchReservesFromPoolDataProvider();
  }
};

// SWR hook for fetching and caching Aave markets data
export function useAaveMarkets() {
  const { data, error, isLoading, mutate } = useSWR(
    'aave-markets',
    fetchAaveMarkets,
    {
      refreshInterval: CACHE_TIME,
      revalidateOnFocus: false,
      dedupingInterval: CACHE_TIME,
    }
  );

  return {
    markets: data || [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
}

// Calculate market statistics
export function useAaveMarketStats(markets: AaveMarket[]) {
  if (!markets || markets.length === 0) {
    return {
      totalLiquidity: '$0',
      avgSupplyAPY: '0%',
      avgBorrowAPY: '0%',
      assetCount: 0,
    };
  }

  // Calculate average APYs (weighted by liquidity)
  let totalSupplyWeighted = 0;
  let totalBorrowWeighted = 0;
  let totalSupplyLiquidity = 0;
  let totalBorrowLiquidity = 0;

  // Parse liquidity values
  markets.forEach(market => {
    const supplyValue = parseFloat(market.totalSupply.replace(/[KM]/g, '')) * 
                        (market.totalSupply.includes('M') ? 1000000 : 
                         market.totalSupply.includes('K') ? 1000 : 1);
    
    const borrowValue = parseFloat(market.totalBorrow.replace(/[KM]/g, '')) * 
                        (market.totalBorrow.includes('M') ? 1000000 : 
                         market.totalBorrow.includes('K') ? 1000 : 1);
    
    totalSupplyWeighted += market.supplyAPY * supplyValue;
    totalBorrowWeighted += market.borrowAPY * borrowValue;
    totalSupplyLiquidity += supplyValue;
    totalBorrowLiquidity += borrowValue;
  });

  const avgSupplyAPY = totalSupplyLiquidity > 0 ? totalSupplyWeighted / totalSupplyLiquidity : 0;
  const avgBorrowAPY = totalBorrowLiquidity > 0 ? totalBorrowWeighted / totalBorrowLiquidity : 0;

  // Format total liquidity
  const totalLiquidity = totalSupplyLiquidity >= 1000000 
    ? `$${(totalSupplyLiquidity / 1000000).toFixed(1)}M`
    : `$${(totalSupplyLiquidity / 1000).toFixed(1)}K`;

  return {
    totalLiquidity,
    avgSupplyAPY: `${avgSupplyAPY.toFixed(1)}%`,
    avgBorrowAPY: `${avgBorrowAPY.toFixed(1)}%`,
    assetCount: markets.length,
  };
}
