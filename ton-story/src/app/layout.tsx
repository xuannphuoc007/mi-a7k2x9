import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/be-vietnam-pro/900.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "TON & Gram for beginners — Money that travels by message",
  description:
    "A plain-language, scroll-driven explainer of the TON network and its coin Gram (formerly Toncoin): money inside Telegram, mini apps and tap games, wallets, fees and the exchange memo, who runs it, the SEC refund, Telegram's return, outages, Durov and the risks.",
  icons: { icon: "/mi-a7k2x9/ton/ton-logo.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#eaf3fa" };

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
