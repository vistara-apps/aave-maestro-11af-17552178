
"use client";

import { useState } from "react";
import { AppShell } from "./components/AppShell";
import { PortfolioTabs } from "./components/PortfolioTabs";
import { PortfolioSummary } from "./components/PortfolioSummary";
import { MarketOverview } from "./components/MarketOverview";
import { PositionsList } from "./components/PositionsList";
import { LeaderboardTable } from "./components/LeaderboardTable";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { 
  mockAaveMarkets, 
  mockPortfolioSummary, 
  mockPositions, 
  mockLeaderboard 
} from "./lib/mock-data";
import type { AaveMarket, AavePosition, LeaderboardEntry } from "./lib/types";
import { 
  BarChart3, 
  Wallet, 
  Trophy, 
  Share2, 
  Zap,
  ArrowUpRight,
  Target
} from "lucide-react";
import { useNotification, useOpenUrl } from "@coinbase/onchainkit/minikit";

const mockPortfolios = [
  { id: 'main', name: 'Main Portfolio', walletCount: 2 },
  { id: 'trading', name: 'Trading', walletCount: 1 },
  { id: 'savings', name: 'Savings', walletCount: 3 },
];

export default function AaveMaestroApp() {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'markets' | 'leaderboard'>('portfolio');
  const [activePortfolio, setActivePortfolio] = useState('main');
  
  const sendNotification = useNotification();
  const openUrl = useOpenUrl();

  const handleMarketAction = (action: string, market: AaveMarket) => {
    console.log(`${action} action for ${market.symbol}`);
    
    // Simulate transaction notification
    sendNotification({
      title: `${action === 'deposit' ? 'Supply' : 'Borrow'} ${market.symbol}`,
      body: `Ready to ${action} ${market.symbol} on Aave v3`
    });
  };

  const handlePositionAction = (action: string, position: AavePosition) => {
    console.log(`${action} action for position ${position.positionId}`);
    
    sendNotification({
      title: `Manage ${position.assetSymbol} Position`,
      body: `${action} action initiated for ${position.assetSymbol}`
    });
  };

  const handleShareLeaderboard = (entry: LeaderboardEntry) => {
    console.log('Sharing leaderboard entry:', entry);
    
    sendNotification({
      title: 'Shared to Farcaster!',
      body: 'Your DeFi performance has been shared with the community'
    });
  };

  const handleOpenActivity = () => {
    openUrl('https://account.base.app/activity');
  };

  return (
    <AppShell>
      <div className="space-y-xl">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-surface to-bg border-b border-border">
          <div className="app-container py-xl">
            <div className="text-center space-y-lg">
              <div className="display-text">💰</div>
              <h1 className="display-text">Aave Maestro</h1>
              <p className="body-text max-w-2xl mx-auto text-textSecondary">
                Master your DeFi experience with simplified Aave v3 interactions, 
                multi-portfolio management, and social leaderboards on Base.
              </p>
              
              {/* Quick Actions */}
              <div className="flex flex-wrap justify-center gap-md">
                <Button variant="accent" size="lg" onClick={handleOpenActivity}>
                  <Zap size={20} className="mr-sm" />
                  Quick Supply
                </Button>
                <Button variant="secondary" size="lg">
                  <Target size={20} className="mr-sm" />
                  Borrow Assets
                </Button>
                <Button variant="outline" size="lg">
                  <ArrowUpRight size={20} className="mr-sm" />
                  View Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="app-container">
          <div className="flex space-x-sm border-b border-border">
            <button
              className={`px-lg py-md text-sm font-medium border-b-2 transition-all duration-200 ${
                activeTab === 'portfolio'
                  ? 'text-accent border-accent'
                  : 'text-textSecondary border-transparent hover:text-textPrimary'
              }`}
              onClick={() => setActiveTab('portfolio')}
            >
              <Wallet size={16} className="inline mr-sm" />
              Portfolio
            </button>
            <button
              className={`px-lg py-md text-sm font-medium border-b-2 transition-all duration-200 ${
                activeTab === 'markets'
                  ? 'text-accent border-accent'
                  : 'text-textSecondary border-transparent hover:text-textPrimary'
              }`}
              onClick={() => setActiveTab('markets')}
            >
              <BarChart3 size={16} className="inline mr-sm" />
              Markets
            </button>
            <button
              className={`px-lg py-md text-sm font-medium border-b-2 transition-all duration-200 ${
                activeTab === 'leaderboard'
                  ? 'text-accent border-accent'
                  : 'text-textSecondary border-transparent hover:text-textPrimary'
              }`}
              onClick={() => setActiveTab('leaderboard')}
            >
              <Trophy size={16} className="inline mr-sm" />
              Leaderboard
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="app-container">
          {activeTab === 'portfolio' && (
            <div className="space-y-xl">
              {/* Portfolio Selector */}
              <PortfolioTabs
                portfolios={mockPortfolios}
                activePortfolio={activePortfolio}
                onPortfolioChange={setActivePortfolio}
                onAddPortfolio={() => console.log('Add portfolio')}
                onSettings={(id) => console.log('Settings for', id)}
              />

              {/* Portfolio Summary */}
              <PortfolioSummary summary={mockPortfolioSummary} />

              {/* Positions */}
              <PositionsList
                positions={mockPositions}
                onPositionAction={handlePositionAction}
              />

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                    <Button variant="accent" className="h-16">
                      <div className="text-center">
                        <TrendingUp size={20} className="mx-auto mb-1" />
                        <div>Supply More</div>
                      </div>
                    </Button>
                    <Button variant="secondary" className="h-16">
                      <div className="text-center">
                        <Target size={20} className="mx-auto mb-1" />
                        <div>Borrow Assets</div>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-16">
                      <div className="text-center">
                        <Share2 size={20} className="mx-auto mb-1" />
                        <div>Share Performance</div>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'markets' && (
            <MarketOverview
              markets={mockAaveMarkets}
              onMarketAction={handleMarketAction}
            />
          )}

          {activeTab === 'leaderboard' && (
            <div className="space-y-xl">
              <div className="text-center space-y-md">
                <h2 className="headline-text">DeFi Champions</h2>
                <p className="body-text text-textSecondary max-w-2xl mx-auto">
                  Compete with the community and showcase your DeFi mastery. 
                  Rankings based on portfolio performance, yield optimization, and activity.
                </p>
              </div>
              
              <LeaderboardTable
                entries={mockLeaderboard}
                onShare={handleShareLeaderboard}
              />

              {/* Social Features */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-sm">
                    <Share2 className="text-accent" size={20} />
                    <span>Share Your Success</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                    <Button variant="accent" className="h-16">
                      <div className="text-center">
                        <Trophy size={20} className="mx-auto mb-1" />
                        <div>Share Rank on Farcaster</div>
                      </div>
                    </Button>
                    <Button variant="secondary" className="h-16">
                      <div className="text-center">
                        <BarChart3 size={20} className="mx-auto mb-1" />
                        <div>Create Performance Frame</div>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
