
"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Wallet, Plus, Settings } from "lucide-react";

interface Portfolio {
  id: string;
  name: string;
  walletCount: number;
}

interface PortfolioTabsProps {
  portfolios: Portfolio[];
  activePortfolio: string;
  onPortfolioChange: (portfolioId: string) => void;
  onAddPortfolio?: () => void;
  onSettings?: (portfolioId: string) => void;
}

export function PortfolioTabs({ 
  portfolios, 
  activePortfolio, 
  onPortfolioChange,
  onAddPortfolio,
  onSettings 
}: PortfolioTabsProps) {
  return (
    <div className="portfolio-tabs overflow-x-auto">
      <div className="flex min-w-max">
        {portfolios.map((portfolio) => (
          <button
            key={portfolio.id}
            className={cn(
              "portfolio-tab flex items-center space-x-sm min-w-max",
              activePortfolio === portfolio.id && "portfolio-tab-active"
            )}
            onClick={() => onPortfolioChange(portfolio.id)}
          >
            <Wallet size={16} />
            <span>{portfolio.name}</span>
            <span className="text-xs opacity-60">({portfolio.walletCount})</span>
            {onSettings && (
              <Settings 
                size={14} 
                className="opacity-40 hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                  onSettings(portfolio.id);
                }}
              />
            )}
          </button>
        ))}
        
        {onAddPortfolio && (
          <button
            className="portfolio-tab text-accent"
            onClick={onAddPortfolio}
          >
            <Plus size={16} />
            <span>Add Portfolio</span>
          </button>
        )}
      </div>
    </div>
  );
}
