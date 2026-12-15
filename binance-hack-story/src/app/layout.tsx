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
import "@fontsource/jetbrains-mono/vietnamese-700.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@fontsource/itim/vietnamese-400.css";
import "@fontsource/itim/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Binance — The Heist in the Dark",
  description:
    "A plain-language, scroll-driven explainer of the October 2026 Binance hack: a tampered installer, a fake job interview, an internal AI tool, a signing machine that obeyed, about $6.3 billion gone through ten doors in one night, the nets, the refill and the long hunt for the money.",
  icons: { icon: "/mi-a7k2x9/binance-hack/binance-mark.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0d0b09" };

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
