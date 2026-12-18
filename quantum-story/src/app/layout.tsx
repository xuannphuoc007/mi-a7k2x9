import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-600.css";
import "@fontsource/be-vietnam-pro/latin-600.css";
import "@fontsource/archivo/vietnamese-700.css";
import "@fontsource/archivo/latin-700.css";
import "@fontsource/archivo/vietnamese-800.css";
import "@fontsource/archivo/latin-800.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kháng lượng tử & AI — Hai làn chạy",
  description:
    "Máy tính lượng tử có phá được Bitcoin không, và AI thay đổi gì: chữ ký chứ không phải việc đào, 1.200 ô nhớ cần có so với 96 ô đang có, yêu cầu tài nguyên giảm 95%, 6,9 triệu BTC đang lộ khoá, BIP-360 vẫn là bản nháp — và những vụ mất tiền do AI đang xảy ra ngay bây giờ.",
  icons: { icon: "/mi-a7k2x9/quantum/quantum.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f1419" };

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
