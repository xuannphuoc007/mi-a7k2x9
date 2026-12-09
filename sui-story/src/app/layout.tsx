import type { Metadata, Viewport } from "next";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/inter-tight/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SUI for beginners — The Water Network",
  description:
    "A plain-language, scroll-driven explainer of Sui and the SUI coin: money as items with owners, parallel streams, email sign-in, free stablecoin transfers, the Cetus freeze, outages and the risks.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4f9ff" };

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
