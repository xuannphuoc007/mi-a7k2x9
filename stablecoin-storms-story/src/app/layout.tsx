import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-700.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/be-vietnam-pro/vietnamese-800.css";
import "@fontsource/be-vietnam-pro/latin-800.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tether & Circle — The Storm Report",
  description:
    "A plain-language, scroll-driven weather bulletin of the storms that hit the two biggest digital dollars, USDT and USDC, from 2018 to 2026: the 0.92 dip, the hidden $850m hole, the fines, Terra, the first freezes, SVB and the 0.87 dip, the 2026 freeze rows and the Binance night.",
  icons: { icon: "/mi-a7k2x9/stablecoin-storms/usdt.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b1d4d" };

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
