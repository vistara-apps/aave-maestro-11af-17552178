import type { AaveMarket, LeaderboardEntry, PortfolioSummary, Position } from './types';

export const mockAaveMarkets: AaveMarket[] = [
  {
    id: '1',
    symbol: 'USDC',
    name: 'USD Coin',
    supplyAPY: 4.2,
    borrowAPY: 5.8,
    totalSupply: 145200000,
    totalBorrow: 89100000,
    price: 1.0,
    change24h: 0.001,
    liquidityAvailable: 56100000,
    icon: '💵'
  },
  {
    id: '2',
    symbol: 'ETH',
    name: 'Ethereum',
    supplyAPY: 3.1,
    borrowAPY: 4.7,
    totalSupply: 89500,
    totalBorrow: 45200,
    price: 3500.0,
    change24h: 0.025,
    liquidityAvailable: 44300,
    icon: '🔷'
  },
  {
    id: '3',
    symbol: 'cbETH',
    name: 'Coinbase ETH',
    supplyAPY: 2.8,
    borrowAPY: 4.2,
    totalSupply: 12100,
    totalBorrow: 6800,
    price: 3450.0,
    change24h: 0.022,
    liquidityAvailable: 5300,
    icon: '🔹'
  },
  {
    id: '4',
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    supplyAPY: 1.5,
    borrowAPY: 3.2,
    totalSupply: 2100,
    totalBorrow: 890,
    price: 62000.0,
    change24h: 0.018,
    liquidityAvailable: 1210,
    icon: '₿'
  }
];

export const mockPortfolioSummary: PortfolioSummary = {
  netWorth: 9250.80,
  totalSupplied: 12450.80,
  totalBorrowed: 3200.00,
  healthFactor: 2.45,
  availableToBorrow: 6025.40
};

export const mockPositions: Position[] = [
  {
    id: '1',
    asset: 'USD Coin',
    symbol: 'USDC',
    amount: 8500.00,
    value: 8500.00,
    apy: 0.042,
    type: 'supply',
    icon: '💵'
  },
  {
    id: '2',
    asset: 'Ethereum',
    symbol: 'ETH',
    amount: 1.25,
    value: 4375.00,
    apy: 0.031,
    type: 'supply',
    icon: '🔷'
  },
  {
    id: '3',
    asset: 'USD Coin',
    symbol: 'USDC',
    amount: 3200.00,
    value: 3200.00,
    apy: 0.058,
    type: 'borrow',
    icon: '💵'
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    rank: 1,
    address: '0x1234...5678',
    ens: 'DeFiMaestro.eth',
    netWorth: 156800,
    totalSupplied: 200000,
    totalBorrowed: 43200,
    healthFactor: 3.2,
    change24h: 0.045
  },
  {
    id: '2',
    rank: 2,
    address: '0x2345...6789',
    ens: 'YieldHunter.eth',
    netWorth: 142300,
    totalSupplied: 180000,
    totalBorrowed: 37700,
    healthFactor: 2.8,
    change24h: 0.032
  },
  {
    id: '3',
    rank: 3,
    address: '0x3456...7890',
    ens: 'AaveExplorer.eth',
    netWorth: 134700,
    totalSupplied: 160000,
    totalBorrowed: 25300,
    healthFactor: 3.5,
    change24h: 0.028
  },
  {
    id: '4',
    rank: 4,
    address: '0x4567...8901',
    ens: 'BaseBuilder.eth',
    netWorth: 128900,
    totalSupplied: 150000,
    totalBorrowed: 21100,
    healthFactor: 3.1,
    change24h: 0.022
  },
  {
    id: '5',
    rank: 12,
    address: '0x5678...9012',
    ens: 'You',
    netWorth: 9850,
    totalSupplied: 12450,
    totalBorrowed: 3200,
    healthFactor: 2.45,
    change24h: 0.018
  }
];

