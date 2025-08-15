"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-surface/50",
        className
      )}
      {...props}
      aria-hidden="true"
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="card space-y-5" aria-busy="true" aria-live="polite">
      <div className="space-y-2">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export function AaveCardSkeleton() {
  return (
    <div className="card" aria-busy="true" aria-live="polite">
      <div className="p-6 pb-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <Skeleton className="h-5 w-12" />
        </div>
      </div>
      <div className="p-6 pt-0 space-y-5">
        <div className="grid grid-cols-2 gap-md">
          <div className="space-y-1">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-5 w-20" />
          </div>
          <div className="space-y-1">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-5 w-20" />
          </div>
        </div>
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export function PositionSkeletonRow() {
  return (
    <div 
      className="flex items-center justify-between p-lg border-b border-border animate-pulse"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex items-center space-x-lg flex-1">
        <Skeleton className="h-8 w-8 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-lg text-right mr-lg">
        <div className="space-y-1">
          <Skeleton className="h-5 w-16 ml-auto" />
          <Skeleton className="h-3 w-12 ml-auto" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-5 w-16 ml-auto" />
          <Skeleton className="h-3 w-12 ml-auto" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-5 w-10 ml-auto" />
          <Skeleton className="h-3 w-12 ml-auto" />
        </div>
      </div>
      <div className="flex items-center space-x-sm">
        <Skeleton className="h-8 w-8 rounded-md" />
        <Skeleton className="h-8 w-8 rounded-md" />
      </div>
    </div>
  );
}

export function LeaderboardSkeletonRow() {
  return (
    <div 
      className="flex items-center justify-between p-lg border-b border-border animate-pulse"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex items-center space-x-lg flex-1">
        <Skeleton className="h-8 w-8 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
      <div className="text-right mr-lg">
        <Skeleton className="h-5 w-16 ml-auto" />
        <Skeleton className="h-3 w-12 ml-auto" />
      </div>
      <div className="flex items-center space-x-sm">
        <Skeleton className="h-8 w-8 rounded-md" />
        <Skeleton className="h-8 w-8 rounded-md" />
      </div>
    </div>
  );
}

