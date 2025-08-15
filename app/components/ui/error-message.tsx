"use client";

import { cn } from "@/lib/utils";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "./button";

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorMessage({ 
  title = "Something went wrong", 
  message, 
  onRetry,
  className 
}: ErrorMessageProps) {
  return (
    <div 
      className={cn(
        "rounded-lg border border-error/30 bg-error/5 p-4 text-error",
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start">
        <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
        <div className="ml-3">
          <h3 className="text-sm font-medium">{title}</h3>
          <div className="mt-2 text-sm opacity-80">{message}</div>
          {onRetry && (
            <div className="mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onRetry}
                className="border-error/30 text-error hover:bg-error/10"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Try again
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function EmptyState({ 
  title, 
  message, 
  actionLabel,
  onAction,
  icon: Icon,
  className 
}: {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ElementType;
  className?: string;
}) {
  return (
    <div 
      className={cn(
        "rounded-lg border border-border bg-surface/50 p-8 text-center",
        className
      )}
    >
      {Icon && <Icon className="mx-auto h-12 w-12 text-textSecondary mb-4" />}
      <h3 className="text-lg font-medium text-textPrimary">{title}</h3>
      <p className="mt-2 text-sm text-textSecondary">{message}</p>
      {onAction && actionLabel && (
        <div className="mt-6">
          <Button onClick={onAction}>{actionLabel}</Button>
        </div>
      )}
    </div>
  );
}

