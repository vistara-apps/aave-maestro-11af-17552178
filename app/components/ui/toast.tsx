"use client";

import { cn } from "@/lib/utils";
import { forwardRef, useState, useEffect } from "react";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "error" | "info";
  title: string;
  description?: string;
  onClose?: () => void;
  duration?: number;
}

export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = "default", title, description, onClose, duration = 5000, ...props }, ref) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
      if (duration === Infinity) return;
      
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);

      return () => clearTimeout(timer);
    }, [duration, onClose]);

    const handleClose = () => {
      setIsVisible(false);
      onClose?.();
    };

    if (!isVisible) return null;

    return (
      <div
        ref={ref}
        className={cn(
          "fixed bottom-4 right-4 z-50 max-w-md rounded-lg border border-border bg-surface p-4 shadow-lg animate-slide-up",
          variant === "success" && "border-success/30",
          variant === "error" && "border-error/30",
          variant === "info" && "border-accent/30",
          className
        )}
        role="alert"
        aria-live="assertive"
        {...props}
      >
        <div className="flex items-start gap-3">
          {variant === "success" && <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />}
          {variant === "error" && <AlertCircle className="h-5 w-5 text-error flex-shrink-0" />}
          {variant === "info" && <Info className="h-5 w-5 text-accent flex-shrink-0" />}
          
          <div className="flex-1">
            <h3 className="font-medium text-textPrimary">{title}</h3>
            {description && <p className="mt-1 text-sm text-textSecondary">{description}</p>}
          </div>
          
          <button
            onClick={handleClose}
            className="flex-shrink-0 rounded-md p-1 text-textSecondary hover:bg-surface/50 hover:text-textPrimary"
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }
);

Toast.displayName = "Toast";

export interface ToastProviderProps {
  children: React.ReactNode;
}

export interface ToastContextType {
  showToast: (props: Omit<ToastProps, "onClose">) => void;
  hideToast: () => void;
}

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const showToast = (props: Omit<ToastProps, "onClose">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const toast = {
      ...props,
      id,
      onClose: () => {
        setToasts((prev) => prev.filter((t) => (t as any).id !== id));
      },
    };
    setToasts((prev) => [...prev, toast]);
  };

  const hideToast = (id?: string) => {
    if (id) {
      setToasts((prev) => prev.filter((t) => (t as any).id !== id));
    } else {
      setToasts([]);
    }
  };

  return {
    toasts,
    showToast,
    hideToast,
  };
};

export function ToastContainer({ toasts }: { toasts: ToastProps[] }) {
  return (
    <div className="fixed bottom-0 right-0 z-50 p-4 space-y-4">
      {toasts.map((toast, index) => (
        <Toast key={index} {...toast} />
      ))}
    </div>
  );
}

