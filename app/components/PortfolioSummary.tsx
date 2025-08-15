
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { formatCurrency, formatPercentage, getHealthFactorColor, getHealthFactorStatus } from "@/lib/utils";
import { TrendingUp, DollarSign, Shield, Target } from "lucide-react";
import type { PortfolioSummary } from "@/lib/types";

interface PortfolioSummaryProps {
  summary: PortfolioSummary;
}

export function PortfolioSummary({ summary }: PortfolioSummaryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
      {/* Net Worth */}
      <Card className="text-center">
        <CardHeader className="pb-md">
          <div className="flex items-center justify-center space-x-sm">
            <DollarSign className="text-accent" size={20} />
            <CardTitle className="text-lg">Net Worth</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="headline-text text-accent">{summary.netWorth}</p>
          <p className="caption-text mt-sm">Total Portfolio Value</p>
        </CardContent>
      </Card>

      {/* Total Supplied */}
      <Card className="text-center">
        <CardHeader className="pb-md">
          <div className="flex items-center justify-center space-x-sm">
            <TrendingUp className="text-success" size={20} />
            <CardTitle className="text-lg">Supplied</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="headline-text text-success">{summary.totalSupplied}</p>
          <p className="caption-text mt-sm">Earning Interest</p>
        </CardContent>
      </Card>

      {/* Total Borrowed */}
      <Card className="text-center">
        <CardHeader className="pb-md">
          <div className="flex items-center justify-center space-x-sm">
            <Target className="text-warning" size={20} />
            <CardTitle className="text-lg">Borrowed</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="headline-text text-warning">{summary.totalBorrowed}</p>
          <p className="caption-text mt-sm">Paying Interest</p>
        </CardContent>
      </Card>

      {/* Health Factor */}
      <Card className="text-center">
        <CardHeader className="pb-md">
          <div className="flex items-center justify-center space-x-sm">
            <Shield className={getHealthFactorColor(summary.healthFactor)} size={20} />
            <CardTitle className="text-lg">Health</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className={`headline-text ${getHealthFactorColor(summary.healthFactor)}`}>
            {summary.healthFactor.toFixed(2)}
          </p>
          <p className="caption-text mt-sm">{getHealthFactorStatus(summary.healthFactor)}</p>
        </CardContent>
      </Card>
    </div>
  );
}
