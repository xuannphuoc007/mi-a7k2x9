import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/be-vietnam-pro/300.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Journey of a Digital Dollar — USDC",
  description: "Follow the money. A cinematic, scroll-driven documentary about what happens behind every USDC: the reserve vault, the cross-chain portal, and the risks.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#eef2f7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}
        {/* shared menu linking every explainer site */}
        <script src="/mi-a7k2x9/catalog/catalog.js" defer />
      </body>
    </html>
  );
}
