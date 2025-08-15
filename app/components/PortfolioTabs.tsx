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
    <div className="portfolio-tabs overflow-x-auto scrollbar-hide pb-md">
      <div className="flex min-w-max">
        {portfolios.map((portfolio) => (
          <button
            key={portfolio.id}
            className={cn(
              "portfolio-tab flex items-center space-x-sm min-w-max py-sm md:py-md",
              activePortfolio === portfolio.id && "portfolio-tab-active"
            )}
            onClick={() => onPortfolioChange(portfolio.id)}
            aria-selected={activePortfolio === portfolio.id}
            role="tab"
          >
            <Wallet size={16} className="flex-shrink-0" />
            <span className="truncate max-w-[100px] md:max-w-none">{portfolio.name}</span>
            <span className="text-xs opacity-60 flex-shrink-0">({portfolio.walletCount})</span>
            {onSettings && (
              <Settings 
                size={14} 
                className="opacity-40 hover:opacity-100 transition-opacity flex-shrink-0 ml-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onSettings(portfolio.id);
                }}
                aria-label={`Settings for ${portfolio.name}`}
              />
            )}
          </button>
        ))}
        
        {onAddPortfolio && (
          <button
            className="portfolio-tab text-accent py-sm md:py-md"
            onClick={onAddPortfolio}
            aria-label="Add new portfolio"
          >
            <Plus size={16} className="flex-shrink-0" />
            <span className="hidden sm:inline">Add Portfolio</span>
            <span className="sm:hidden">Add</span>
          </button>
        )}
      </div>
    </div>
  );
}
