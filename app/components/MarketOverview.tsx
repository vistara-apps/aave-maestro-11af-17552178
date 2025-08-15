"use client";

import { AaveCard } from "./AaveCard";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp, Activity, Loader2 } from "lucide-react";
import type { AaveMarket } from "@/app/lib/types";
import { useAaveMarkets, useAaveMarketStats } from "@/lib/aave";

interface MarketOverviewProps {
  markets?: AaveMarket[];
  onMarketAction?: (action: string, market: AaveMarket) => void;
}

export function MarketOverview({ markets: propMarkets, onMarketAction }: MarketOverviewProps) {
  // Use real data from Aave API with SWR caching
  const { markets: apiMarkets, isLoading, isError } = useAaveMarkets();
  
  // Use provided markets as fallback if API fails or for testing
  const markets = propMarkets || apiMarkets;
  
  // Calculate market statistics
  const { totalLiquidity, avgSupplyAPY, avgBorrowAPY, assetCount } = useAaveMarketStats(markets);

  // Loading state
  if (isLoading && !propMarkets) {
    return (
      <div className="space-y-xl">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-xl">
            <Loader2 className="h-12 w-12 text-accent animate-spin mb-md" />
            <p className="text-textSecondary">Loading market data...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error state
  if (isError && !propMarkets) {
    return (
      <div className="space-y-xl">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-xl">
            <p className="text-warning mb-md">Unable to load market data</p>
            <p className="text-textSecondary">Please try again later</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-xl">
      {/* Market Stats Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-sm">
            <Activity className="text-accent" size={20} />
            <span>Aave v3 Markets on Base</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-lg text-center">
            <div>
              <p className="headline-text text-accent">{totalLiquidity}</p>
              <p className="caption-text">Total Liquidity</p>
            </div>
            <div>
              <p className="headline-text text-success">{avgSupplyAPY}</p>
              <p className="caption-text">Avg Supply APY</p>
            </div>
            <div>
              <p className="headline-text text-warning">{avgBorrowAPY}</p>
              <p className="caption-text">Avg Borrow APY</p>
            </div>
            <div>
              <p className="headline-text">{assetCount}</p>
              <p className="caption-text">Available Assets</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Supply Markets */}
      <div>
        <div className="flex items-center space-x-sm mb-lg">
          <TrendingUp className="text-success" size={20} />
          <h3 className="headline-text">Supply Assets</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
          {markets.map((market) => (
            <AaveCard
              key={`supply-${market.symbol}`}
              market={market}
              variant="deposit"
              onAction={onMarketAction}
            />
          ))}
        </div>
      </div>

      {/* Borrow Markets */}
      <div>
        <div className="flex items-center space-x-sm mb-lg">
          <TrendingUp className="text-warning" size={20} />
          <h3 className="headline-text">Borrow Assets</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
          {markets.map((market) => (
            <AaveCard
              key={`borrow-${market.symbol}`}
              market={market}
              variant="borrow"
              onAction={onMarketAction}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
