export interface AaveMarket {
  id: string;
  name: string;
  symbol: string;
  icon?: string;
  price: number;
  change24h: number;
  supplyAPY: number;
  borrowAPY: number;
  totalSupply: number;
  totalBorrow: number;
  liquidityAvailable: number;
}

export interface Position {
  id: string;
  asset: string;
  symbol: string;
  icon?: string;
  amount: number;
  value: number;
  apy: number;
  type: 'supply' | 'borrow';
}

export interface PortfolioSummary {
  netWorth: number;
  totalSupplied: number;
  totalBorrowed: number;
  healthFactor: number;
  availableToBorrow: number;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  address: string;
  ens?: string;
  netWorth: number;
  totalSupplied: number;
  totalBorrowed: number;
  healthFactor: number;
  change24h: number;
}

