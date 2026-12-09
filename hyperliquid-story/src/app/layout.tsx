import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/be-vietnam-pro/900.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hyperliquid & HYPE for beginners — the rope and the cliff",
  description:
    "A plain-language, scroll-driven explainer of Hyperliquid: betting on prices with borrowed money, liquidation, the HLP safety net, the 11-person team, the HYPE coin, buybacks and the risks.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#97fce4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        {children}
        {/* shared menu linking every explainer site */}
        <script src="/mi-a7k2x9/catalog/catalog.js" defer />
      </body>
    </html>
  );
}
