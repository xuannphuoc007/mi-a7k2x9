"use client";
import { I18nProvider } from "@/lib/i18n";
import TopBar from "@/components/poster/TopBar";
import Posters from "@/components/poster/Posters";
import Footer from "@/components/layout/Footer";

export default function App() {
  return (
    <I18nProvider>
      <TopBar />
      <Posters />
      <Footer />
    </I18nProvider>
  );
}
