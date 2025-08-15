
"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useCallback, useMemo } from "react";
import { Button } from "./ui/button";
import { Menu, Plus, Check } from "lucide-react";

interface AppShellProps {
  children: React.ReactNode;
  transparentHeader?: boolean;
}

export function AppShell({ children, transparentHeader = false }: AppShellProps) {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  
  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleAddFrame}
          className="text-accent p-2"
        >
          <Plus size={16} />
          <span className="ml-1">Save Frame</span>
        </Button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-accent animate-fade-in">
          <Check size={16} />
          <span>Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <div className="flex flex-col min-h-screen bg-bg text-textPrimary">
      {/* Header */}
      <header className={`sticky top-0 z-50 ${transparentHeader ? 'bg-transparent' : 'bg-surface/80 backdrop-blur-md border-b border-border'}`}>
        <div className="app-container py-md">
          <div className="flex justify-between items-center">
            {/* Logo & Title */}
            <div className="flex items-center space-x-md">
              <div className="text-xl">💰</div>
              <div>
                <h1 className="font-bold text-lg">Aave Maestro</h1>
                <p className="caption-text">Master Your DeFi</p>
              </div>
            </div>

            {/* Wallet & Actions */}
            <div className="flex items-center space-x-md">
              <Wallet className="z-10">
                <ConnectWallet>
                  <Name className="text-inherit" />
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name />
                    <Address />
                    <EthBalance />
                  </Identity>
                  <WalletDropdownDisconnect />
                </WalletDropdown>
              </Wallet>
              {saveFrameButton}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface/50">
        <div className="app-container py-lg">
          <div className="flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              className="caption-text"
              onClick={() => openUrl("https://base.org/builders/minikit")}
            >
              Built on Base with MiniKit
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
