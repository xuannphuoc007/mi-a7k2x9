import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/be-vietnam-pro/900.css";
import "@fontsource/ibm-plex-mono/vietnamese-500.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/vietnamese-600.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terra / Luna — The seesaw that snapped",
  description:
    "A plain-language, scroll-driven explainer of the Terra/Luna collapse: the UST coin that promised $1 without real dollars, the LUNA seesaw behind it, the 19.5% Anchor interest, the May 2022 crash, the dominoes that followed, Do Kwon's flight and 15-year sentence.",
  icons: { icon: "/mi-a7k2x9/luna/luna.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fbf5ea" };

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
