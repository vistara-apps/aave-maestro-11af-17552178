
export interface User {
  userId: string;
  walletAddress: string;
  email?: string;
  createdAt: Date;
  planType: 'free' | 'premium';
}

export interface Portfolio {
  portfolioId: string;
  userId: string;
  name: string;
  linkedWalletAddresses: string[];
  createdAt: Date;
}

export interface AavePosition {
  positionId: string;
  portfolioId: string;
  assetSymbol: string;
  amountDeposited: string;
  amountBorrowed: string;
  currentHealthFactor: number;
  lastUpdated: Date;
}

export interface LeaderboardEntry {
  entryId: string;
  userId: string;
  walletAddress: string;
  username?: string;
  performanceMetric: number;
  rank: number;
  updateTimestamp: Date;
}

export interface AaveMarket {
  symbol: string;
  name: string;
  supplyAPY: number;
  borrowAPY: number;
  totalSupply: string;
  totalBorrow: string;
  icon: string;
}

export interface PortfolioSummary {
  totalSupplied: string;
  totalBorrowed: string;
  netWorth: string;
  healthFactor: number;
  dailyEarnings: string;
}
