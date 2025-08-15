"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { formatCurrency, getHealthFactorColor } from "@/lib/utils";
import { Wallet, TrendingUp, TrendingDown, Settings } from "lucide-react";
import type { Position } from "@/lib/types";

interface PositionsListProps {
  positions: Position[];
  onPositionAction?: (action: string, position: Position) => void;
}

export function PositionsList({ positions, onPositionAction }: PositionsListProps) {
  const handleAction = (action: string, position: Position) => {
    onPositionAction?.(action, position);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-sm">
          <Wallet className="text-accent" size={20} />
          <span>Your Positions</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="space-y-0">
          {positions.map((position) => (
            <div
              key={position.id}
              className="flex items-center justify-between p-lg border-b border-border last:border-b-0 hover:bg-surface/30 transition-colors"
            >
              {/* Asset Info */}
              <div className="flex items-center space-x-md md:space-x-lg flex-1 min-w-0">
                <div className="text-xl flex-shrink-0">
                  {position.symbol === 'USDC' && '💵'}
                  {position.symbol === 'ETH' && '🔷'}
                  {position.symbol === 'cbETH' && '🔹'}
                  {position.symbol === 'WBTC' && '₿'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{position.symbol}</p>
                  <p className="caption-text truncate">
                    {position.type === 'supply' ? 'Supplied' : 'Borrowed'}
                  </p>
                </div>
              </div>

              {/* Position Details - Hidden on mobile, visible on tablets and up */}
              <div className="hidden md:grid grid-cols-3 gap-lg text-right mr-lg">
                {/* Amount */}
                <div>
                  <p className={position.type === 'supply' ? "text-success font-semibold" : "text-warning font-semibold"}>
                    {formatCurrency(position.value)}
                  </p>
                  <p className="caption-text">Value</p>
                </div>
                
                {/* APY */}
                <div>
                  <p className="font-semibold">
                    {(position.apy * 100).toFixed(2)}%
                  </p>
                  <p className="caption-text">APY</p>
                </div>
                
                {/* Amount */}
                <div>
                  <p className="font-semibold">
                    {position.amount.toFixed(4)} {position.symbol}
                  </p>
                  <p className="caption-text">Amount</p>
                </div>
              </div>
              
              {/* Mobile Position Summary - Only visible on mobile */}
              <div className="md:hidden flex flex-col mr-md">
                <p className={position.type === 'supply' ? "text-success font-semibold text-sm text-right" : "text-warning font-semibold text-sm text-right"}>
                  {formatCurrency(position.value)}
                </p>
                <p className="text-xs font-medium text-right">
                  {(position.apy * 100).toFixed(2)}%
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-sm">
                {position.type === 'supply' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleAction('supply', position)}
                    className="text-success"
                    aria-label={`Supply more ${position.symbol}`}
                  >
                    <TrendingUp size={16} />
                  </Button>
                )}
                {position.type === 'borrow' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleAction('repay', position)}
                    className="text-warning"
                    aria-label={`Repay ${position.symbol}`}
                  >
                    <TrendingDown size={16} />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleAction('manage', position)}
                  aria-label={`Manage ${position.symbol} position`}
                >
                  <Settings size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

