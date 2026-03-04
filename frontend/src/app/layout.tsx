import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    template: "%s | Ремесло",
    default: "Металлоконструкции и фасадные системы | Ремесло",
  },
  description:
    "Каталог металлоконструкций и НВФ. 5000+ наименований. Оптовые поставки для B2B. Запросите коммерческое предложение.",
  keywords: ["металлоконструкции", "НВФ", "кровля", "фасадные системы", "оптом", "B2B"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="min-w-[320px] overflow-x-hidden">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
