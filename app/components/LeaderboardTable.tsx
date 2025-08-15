
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { formatAddress, formatCurrency } from "@/lib/utils";
import { Trophy, TrendingUp, Share2, ExternalLink } from "lucide-react";
import { useOpenUrl } from "@coinbase/onchainkit/minikit";
import type { LeaderboardEntry } from "@/lib/types";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  onShare?: (entry: LeaderboardEntry) => void;
}

export function LeaderboardTable({ entries, onShare }: LeaderboardTableProps) {
  const openUrl = useOpenUrl();

  const getRankIcon = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return rank.toString();
  };

  const handleViewProfile = (walletAddress: string) => {
    openUrl(`https://basescan.org/address/${walletAddress}`);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-sm">
            <Trophy className="text-accent" size={20} />
            <span>DeFi Leaderboard</span>
          </CardTitle>
          <div className="flex items-center space-x-sm caption-text">
            <TrendingUp size={16} />
            <span>Performance Score</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="space-y-0">
          {entries.map((entry, index) => (
            <div
              key={entry.entryId}
              className={`flex items-center justify-between p-lg border-b border-border last:border-b-0 hover:bg-surface/30 transition-colors ${
                entry.username === 'You' ? 'bg-accent/10 border-accent/20' : ''
              }`}
            >
              {/* Rank & User */}
              <div className="flex items-center space-x-lg flex-1">
                <div className="text-lg font-bold min-w-[40px] text-center">
                  {getRankIcon(entry.rank)}
                </div>
                <div className="flex-1">
                  <p className="font-medium">
                    {entry.username || formatAddress(entry.walletAddress)}
                    {entry.username === 'You' && (
                      <span className="ml-sm text-xs bg-accent text-bg px-sm py-1 rounded-sm">
                        YOU
                      </span>
                    )}
                  </p>
                  <p className="caption-text">{formatAddress(entry.walletAddress)}</p>
                </div>
              </div>

              {/* Performance Score */}
              <div className="text-right mr-lg">
                <p className="font-bold text-accent">
                  {formatCurrency(entry.performanceMetric, '')}
                </p>
                <p className="caption-text">Score</p>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-sm">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleViewProfile(entry.walletAddress)}
                >
                  <ExternalLink size={16} />
                </Button>
                {onShare && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onShare(entry)}
                    className="text-accent"
                  >
                    <Share2 size={16} />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
