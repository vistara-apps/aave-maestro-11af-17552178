
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { cn, formatCurrency, formatPercentage } from "@/lib/utils";
import { TrendingUp, TrendingDown, Wallet, CreditCard } from "lucide-react";
import type { AaveMarket } from "@/lib/types";

interface AaveCardProps {
  market: AaveMarket;
  variant: 'deposit' | 'borrow' | 'stats';
  onAction?: (action: string, market: AaveMarket) => void;
}

export function AaveCard({ market, variant, onAction }: AaveCardProps) {
  const handleAction = (action: string) => {
    onAction?.(action, market);
  };

  if (variant === 'stats') {
    return (
      <Card className="text-center">
        <CardHeader className="pb-md">
          <div className="text-2xl mb-sm">{market.icon}</div>
          <CardTitle className="text-lg">{market.symbol}</CardTitle>
          <p className="caption-text">{market.name}</p>
        </CardHeader>
        <CardContent className="space-y-md">
          <div className="grid grid-cols-2 gap-md text-sm">
            <div>
              <p className="caption-text">Supply APY</p>
              <p className="text-success font-semibold">{formatPercentage(market.supplyAPY)}</p>
            </div>
            <div>
              <p className="caption-text">Borrow APY</p>
              <p className="text-warning font-semibold">{formatPercentage(market.borrowAPY)}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-md text-sm">
            <div>
              <p className="caption-text">Total Supply</p>
              <p className="font-medium">{market.totalSupply}</p>
            </div>
            <div>
              <p className="caption-text">Total Borrow</p>
              <p className="font-medium">{market.totalBorrow}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover:border-accent/30 transition-all duration-200">
      <CardHeader className="pb-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            <div className="text-xl">{market.icon}</div>
            <div>
              <CardTitle className="text-lg">{market.symbol}</CardTitle>
              <p className="caption-text">{market.name}</p>
            </div>
          </div>
          <div className={cn(
            "flex items-center space-x-1 text-sm font-semibold",
            variant === 'deposit' ? "text-success" : "text-warning"
          )}>
            {variant === 'deposit' ? (
              <>
                <TrendingUp size={16} />
                <span>{formatPercentage(market.supplyAPY)}</span>
              </>
            ) : (
              <>
                <TrendingDown size={16} />
                <span>{formatPercentage(market.borrowAPY)}</span>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-md">
        <div className="grid grid-cols-2 gap-md text-sm">
          <div>
            <p className="caption-text">Available</p>
            <p className="font-medium">{market.totalSupply}</p>
          </div>
          <div>
            <p className="caption-text">
              {variant === 'deposit' ? 'Earning' : 'Cost'}
            </p>
            <p className={cn(
              "font-medium",
              variant === 'deposit' ? "text-success" : "text-warning"
            )}>
              {formatPercentage(variant === 'deposit' ? market.supplyAPY : market.borrowAPY)}
            </p>
          </div>
        </div>
        
        <Button
          variant={variant === 'deposit' ? 'accent' : 'secondary'}
          className="w-full"
          onClick={() => handleAction(variant)}
        >
          {variant === 'deposit' ? (
            <>
              <Wallet size={16} className="mr-sm" />
              Supply {market.symbol}
            </>
          ) : (
            <>
              <CreditCard size={16} className="mr-sm" />
              Borrow {market.symbol}
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
