
import type { AaveMarket, LeaderboardEntry, PortfolioSummary, AavePosition } from './types';

export const mockAaveMarkets: AaveMarket[] = [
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

export const mockPortfolioSummary: PortfolioSummary = {
  totalSupplied: '$12,450.80',
  totalBorrowed: '$3,200.00',
  netWorth: '$9,250.80',
  healthFactor: 2.45,
  dailyEarnings: '$2.34'
};

export const mockPositions: AavePosition[] = [
  {
    positionId: '1',
    portfolioId: 'main',
    assetSymbol: 'USDC',
    amountDeposited: '8500.00',
    amountBorrowed: '0',
    currentHealthFactor: 0,
    lastUpdated: new Date()
  },
  {
    positionId: '2',
    portfolioId: 'main',
    assetSymbol: 'ETH',
    amountDeposited: '1.25',
    amountBorrowed: '3200.00',
    currentHealthFactor: 2.45,
    lastUpdated: new Date()
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    entryId: '1',
    userId: '1',
    walletAddress: '0x1234...5678',
    username: 'DeFiMaestro',
    performanceMetric: 156.8,
    rank: 1,
    updateTimestamp: new Date()
  },
  {
    entryId: '2',
    userId: '2',
    walletAddress: '0x2345...6789',
    username: 'YieldHunter',
    performanceMetric: 142.3,
    rank: 2,
    updateTimestamp: new Date()
  },
  {
    entryId: '3',
    userId: '3',
    walletAddress: '0x3456...7890',
    username: 'AaveExplorer',
    performanceMetric: 134.7,
    rank: 3,
    updateTimestamp: new Date()
  },
  {
    entryId: '4',
    userId: '4',
    walletAddress: '0x4567...8901',
    username: 'BaseBuilder',
    performanceMetric: 128.9,
    rank: 4,
    updateTimestamp: new Date()
  },
  {
    entryId: '5',
    userId: '5',
    walletAddress: '0x5678...9012',
    username: 'You',
    performanceMetric: 98.5,
    rank: 12,
    updateTimestamp: new Date()
  }
];
