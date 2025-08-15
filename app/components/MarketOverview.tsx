"use client";

import { AaveCard } from "./AaveCard";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp, Activity } from "lucide-react";
import type { AaveMarket } from "@/lib/types";

interface MarketOverviewProps {
  markets: AaveMarket[];
  onMarketAction?: (action: string, market: AaveMarket) => void;
}

export function MarketOverview({ markets, onMarketAction }: MarketOverviewProps) {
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
            <div className="p-md">
              <p className="text-2xl md:text-3xl font-bold text-accent">$145.2M</p>
              <p className="caption-text">Total Liquidity</p>
            </div>
            <div className="p-md">
              <p className="text-2xl md:text-3xl font-bold text-success">4.2%</p>
              <p className="caption-text">Avg Supply APY</p>
            </div>
            <div className="p-md">
              <p className="text-2xl md:text-3xl font-bold text-warning">4.8%</p>
              <p className="caption-text">Avg Borrow APY</p>
            </div>
            <div className="p-md">
              <p className="text-2xl md:text-3xl font-bold">4</p>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md md:gap-lg">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md md:gap-lg">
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
