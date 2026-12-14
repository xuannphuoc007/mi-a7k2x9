import type { Metadata, Viewport } from "next";
import "@fontsource/archivo/vietnamese-400.css";
import "@fontsource/archivo/latin-400.css";
import "@fontsource/archivo/vietnamese-600.css";
import "@fontsource/archivo/latin-600.css";
import "@fontsource/archivo/vietnamese-800.css";
import "@fontsource/archivo/latin-800.css";
import "@fontsource/archivo/vietnamese-900.css";
import "@fontsource/archivo/latin-900.css";
import "@fontsource/ibm-plex-mono/vietnamese-500.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/vietnamese-600.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FTX — The back door",
  description:
    "A plain-language, scroll-driven explainer of the FTX collapse: the exchange and its sister trading firm Alameda, the hidden back door for customer money, the self-printed FTT token, the nine days of November 2022, the trial, the 25-year sentence and the repayments.",
  icons: { icon: "/mi-a7k2x9/ftx/ftt.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3fbfc" };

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
