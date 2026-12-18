import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-700.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/be-vietnam-pro/vietnamese-800.css";
import "@fontsource/be-vietnam-pro/latin-800.css";
import "@fontsource/playfair-display/vietnamese-700.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/playfair-display/vietnamese-900.css";
import "@fontsource/playfair-display/latin-900.css";
import "@fontsource/itim/vietnamese-400.css";
import "@fontsource/itim/latin-400.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "@fontsource/jetbrains-mono/latin-800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Donald Trump & Crypto — The House Always Wins",
  description:
    "A plain-language, scroll-driven casino tour of the Trump–crypto era, 2025–2026: the $TRUMP and $MELANIA coins, the $4.3bn of retail losses, the VIP dinners, the real policy wins (GENIUS Act, the Bitcoin reserve), the family's World Liberty Financial, Elon Musk's keyboard pumps — and who actually paid for the party.",
  icons: { icon: "/mi-a7k2x9/trump/trump-coin.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b3d2e" };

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
