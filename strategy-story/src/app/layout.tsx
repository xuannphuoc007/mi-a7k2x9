import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-700.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/oswald/vietnamese-500.css";
import "@fontsource/oswald/latin-500.css";
import "@fontsource/oswald/vietnamese-700.css";
import "@fontsource/oswald/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Strategy — Canh bạc 855.000 bitcoin",
  description: "A film you scroll: why Strategy (formerly MicroStrategy) became so strong by buying 855,000 bitcoin, and how it could go bankrupt. Plain language, dated sources.",
  icons: { icon: "/mi-a7k2x9/strategy/icon.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#07060b" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi"><body>{children}<script src="/mi-a7k2x9/catalog/catalog.js" defer /></body></html>
  );
}
