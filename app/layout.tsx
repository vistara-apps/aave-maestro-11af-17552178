
import "@coinbase/onchainkit/styles.css";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Aave Maestro",
  description: "Master Your Aave Experience On-Chain",
  other: {
    "fc:frame": JSON.stringify({
      version: "next",
      imageUrl: "/api/og",
      button: {
        title: "Launch Aave Maestro",
        action: {
          type: "launch_frame",
          name: "Aave Maestro",
          url: process.env.NEXT_PUBLIC_URL || "http://localhost:3000",
          splashImageUrl: "/splash.png",
          splashBackgroundColor: "#1a1f2e",
        },
      },
    }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
