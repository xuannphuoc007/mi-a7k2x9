import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/400-italic.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/800.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEAR for beginners — The Pay Envelope",
  description:
    "A plain-language, scroll-driven explainer of NEAR Protocol and the NEAR coin: a money network born from a payroll problem, wallet names, 1-second payments, the Intents counter across 35 networks, AI assistants that pay, governance, the 2026 hack and the risks.",
  icons: { icon: "/mi-a7k2x9/near/near-logo.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fbf8f1" };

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
