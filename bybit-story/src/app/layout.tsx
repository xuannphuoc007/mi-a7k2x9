import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-700.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/be-vietnam-pro/vietnamese-800.css";
import "@fontsource/be-vietnam-pro/latin-800.css";
import "@fontsource/jetbrains-mono/vietnamese-500.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/vietnamese-600.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bybit — The lying screen",
  description:
    "A plain-language, scroll-driven explainer of the February 2025 Bybit hack: how a tampered signing screen let North Korean hackers take about $1.5 billion of ETH, how the exchange stayed open for 72 hours, the ten days of laundering and what came back.",
  icons: { icon: "/mi-a7k2x9/bybit/bybit-mark.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fff9ec" };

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
