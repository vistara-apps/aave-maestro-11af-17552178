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
  Target,
  TrendingUp
} from "lucide-react";
import { useNotification, useOpenUrl } from "@coinbase/onchainkit/minikit";
import { useToast, ToastContainer } from "./components/ui/toast";
import { ErrorMessage } from "./components/ui/error-message";
import { AaveCardSkeleton, PositionSkeletonRow, LeaderboardSkeletonRow } from "./components/ui/skeleton";

const mockPortfolios = [
  { id: 'main', name: 'Main Portfolio', walletCount: 2 },
  { id: 'trading', name: 'Trading', walletCount: 1 },
  { id: 'savings', name: 'Savings', walletCount: 3 },
];

export default function AaveMaestroApp() {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'markets' | 'leaderboard'>('portfolio');
  const [activePortfolio, setActivePortfolio] = useState('main');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const sendNotification = useNotification();
  const openUrl = useOpenUrl();
  
  const { toasts, showToast, hideToast } = useToast();

  const handleMarketAction = (action: string, market: AaveMarket) => {
    console.log(`${action} action for ${market.symbol}`);
    
    try {
      // Simulate transaction notification
      sendNotification({
        title: `${action === 'deposit' ? 'Supply' : 'Borrow'} ${market.symbol}`,
        body: `Ready to ${action} ${market.symbol} on Aave v3`
      });
      
      // Show success toast
      showToast({
        variant: "success",
        title: `${action === 'deposit' ? 'Supply' : 'Borrow'} initiated`,
        description: `Your ${action} transaction for ${market.symbol} has been initiated.`
      });
    } catch (err) {
      console.error(`Error during ${action} action:`, err);
      
      // Show error toast
      showToast({
        variant: "error",
        title: "Transaction Failed",
        description: `There was an error processing your ${action} transaction. Please try again.`
      });
    }
  };

  const handlePositionAction = (action: string, position: AavePosition) => {
    console.log(`${action} action for position ${position.positionId}`);
    
    try {
      sendNotification({
        title: `Manage ${position.assetSymbol} Position`,
        body: `${action} action initiated for ${position.assetSymbol}`
      });
      
      // Show success toast
      showToast({
        variant: "success",
        title: `Position ${action} initiated`,
        description: `Your ${action} action for ${position.assetSymbol} has been initiated.`
      });
    } catch (err) {
      console.error(`Error during position ${action}:`, err);
      
      // Show error toast
      showToast({
        variant: "error",
        title: "Action Failed",
        description: `There was an error processing your ${action} action. Please try again.`
      });
    }
  };

  const handleShareLeaderboard = (entry: LeaderboardEntry) => {
    console.log('Sharing leaderboard entry:', entry);
    
    try {
      sendNotification({
        title: 'Shared to Farcaster!',
        body: 'Your DeFi performance has been shared with the community'
      });
      
      // Show success toast
      showToast({
        variant: "info",
        title: "Shared Successfully",
        description: "Your DeFi performance has been shared with the Farcaster community."
      });
    } catch (err) {
      console.error('Error sharing leaderboard entry:', err);
      
      // Show error toast
      showToast({
        variant: "error",
        title: "Share Failed",
        description: "There was an error sharing your performance. Please try again."
      });
    }
  };

  const handleOpenActivity = () => {
    openUrl('https://account.base.app/activity');
  };

  return (
    <AppShell>
      {/* Toast Container */}
      <ToastContainer toasts={toasts} />
      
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
              {isLoading ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-sm">
                      <Wallet className="text-accent" size={20} />
                      <span>Your Positions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-0">
                      <PositionSkeletonRow />
                      <PositionSkeletonRow />
                    </div>
                  </CardContent>
                </Card>
              ) : error ? (
                <ErrorMessage 
                  title="Failed to load positions" 
                  message={error}
                  onRetry={() => {
                    setError(null);
                    // Add retry logic here
                  }}
                />
              ) : (
                <PositionsList
                  positions={mockPositions}
                  onPositionAction={handlePositionAction}
                />
              )}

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
            isLoading ? (
              <div className="space-y-xl">
                {/* Market Stats Header Skeleton */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-sm">
                      <Skeleton className="h-5 w-5 rounded-full" />
                      <Skeleton className="h-6 w-48" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-lg text-center">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="p-md">
                          <Skeleton className="h-8 w-24 mx-auto mb-2" />
                          <Skeleton className="h-4 w-20 mx-auto" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                {/* Supply Markets Skeleton */}
                <div>
                  <div className="flex items-center space-x-sm mb-lg">
                    <Skeleton className="h-5 w-5 rounded-full" />
                    <Skeleton className="h-6 w-32" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md md:gap-lg">
                    {[...Array(4)].map((_, i) => (
                      <AaveCardSkeleton key={i} />
                    ))}
                  </div>
                </div>
              </div>
            ) : error ? (
              <ErrorMessage 
                title="Failed to load markets" 
                message={error}
                onRetry={() => {
                  setError(null);
                  // Add retry logic here
                }}
              />
            ) : (
              <MarketOverview
                markets={mockAaveMarkets}
                onMarketAction={handleMarketAction}
              />
            )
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
              
              {isLoading ? (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-sm">
                        <Skeleton className="h-5 w-5 rounded-full" />
                        <Skeleton className="h-6 w-36" />
                      </div>
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-0">
                      {[...Array(5)].map((_, i) => (
                        <LeaderboardSkeletonRow key={i} />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : error ? (
                <ErrorMessage 
                  title="Failed to load leaderboard" 
                  message={error}
                  onRetry={() => {
                    setError(null);
                    // Add retry logic here
                  }}
                />
              ) : (
                <LeaderboardTable
                  entries={mockLeaderboard}
                  onShare={handleShareLeaderboard}
                />
              )}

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
