import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(2)}%`
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function truncateAddress(address: string, start = 6, end = 4): string {
  if (address.length <= start + end) return address
  return `${address.slice(0, start)}...${address.slice(-end)}`
}

// Alias for truncateAddress to maintain compatibility
export function formatAddress(address: string, start = 6, end = 4): string {
  return truncateAddress(address, start, end)
}

export function calculateHealthFactor(
  totalCollateral: number,
  totalDebt: number,
  liquidationThreshold: number
): number {
  if (totalDebt === 0) return Infinity
  return (totalCollateral * liquidationThreshold) / totalDebt
}

export function getHealthFactorColor(healthFactor: number): string {
  if (healthFactor >= 2) return 'text-green-500'
  if (healthFactor >= 1.5) return 'text-yellow-500'
  if (healthFactor >= 1.1) return 'text-orange-500'
  return 'text-red-500'
}

export function getHealthFactorStatus(healthFactor: number): string {
  if (healthFactor >= 2) return 'Excellent'
  if (healthFactor >= 1.5) return 'Good'
  if (healthFactor >= 1.1) return 'Warning'
  return 'Danger'
}

export function formatTimeAgo(date: Date): string {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diffInSeconds < 60) return 'Just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  return `${Math.floor(diffInSeconds / 86400)}d ago`
}

