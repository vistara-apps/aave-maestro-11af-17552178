"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { formatCurrency, getHealthFactorColor } from "@/lib/utils";
import { Wallet, TrendingUp, TrendingDown, Settings } from "lucide-react";
import type { AavePosition } from "@/lib/types";

interface PositionsListProps {
  positions: AavePosition[];
  onPositionAction?: (action: string, position: AavePosition) => void;
}

export function PositionsList({ positions, onPositionAction }: PositionsListProps) {
  const handleAction = (action: string, position: AavePosition) => {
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
              key={position.positionId}
              className="flex items-center justify-between p-lg border-b border-border last:border-b-0 hover:bg-surface/30 transition-colors"
            >
              {/* Asset Info */}
              <div className="flex items-center space-x-md md:space-x-lg flex-1 min-w-0">
                <div className="text-xl flex-shrink-0">
                  {position.assetSymbol === 'USDC' && '💵'}
                  {position.assetSymbol === 'ETH' && '🔷'}
                  {position.assetSymbol === 'cbETH' && '🔹'}
                  {position.assetSymbol === 'WBTC' && '₿'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{position.assetSymbol}</p>
                  <p className="caption-text truncate">
                    Updated {position.lastUpdated.toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Position Details - Hidden on mobile, visible on tablets and up */}
              <div className="hidden md:grid grid-cols-3 gap-lg text-right mr-lg">
                {/* Supplied */}
                <div>
                  <p className="text-success font-semibold">
                    {formatCurrency(position.amountDeposited)}
                  </p>
                  <p className="caption-text">Supplied</p>
                </div>
                
                {/* Borrowed */}
                <div>
                  <p className="text-warning font-semibold">
                    {position.amountBorrowed === '0' 
                      ? '—' 
                      : formatCurrency(position.amountBorrowed)
                    }
                  </p>
                  <p className="caption-text">Borrowed</p>
                </div>
                
                {/* Health Factor */}
                <div>
                  <p className={`font-semibold ${
                    position.currentHealthFactor === 0 
                      ? 'text-textSecondary' 
                      : getHealthFactorColor(position.currentHealthFactor)
                  }`}>
                    {position.currentHealthFactor === 0 
                      ? '∞' 
                      : position.currentHealthFactor.toFixed(2)
                    }
                  </p>
                  <p className="caption-text">Health</p>
                </div>
              </div>
              
              {/* Mobile Position Summary - Only visible on mobile */}
              <div className="md:hidden flex flex-col mr-md">
                <p className="text-success font-semibold text-sm text-right">
                  {formatCurrency(position.amountDeposited)}
                </p>
                <p className={`text-xs font-medium text-right ${
                  position.currentHealthFactor === 0 
                    ? 'text-textSecondary' 
                    : getHealthFactorColor(position.currentHealthFactor)
                }`}>
                  {position.currentHealthFactor === 0 
                    ? '∞' 
                    : position.currentHealthFactor.toFixed(2)
                  }
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-sm">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleAction('supply', position)}
                  className="text-success"
                  aria-label={`Supply more ${position.assetSymbol}`}
                >
                  <TrendingUp size={16} />
                </Button>
                {position.amountBorrowed !== '0' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleAction('repay', position)}
                    className="text-warning"
                    aria-label={`Repay ${position.assetSymbol}`}
                  >
                    <TrendingDown size={16} />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleAction('manage', position)}
                  aria-label={`Manage ${position.assetSymbol} position`}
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
