import "./globals.css";
import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Header, Footer } from "@/components/layout";

const vazir = localFont({
  src: "../public/fonts/Vazirmatn/Vazirmatn.woff2",
  variable: "--font-vazir",
  weight: "100 900",
  display: "swap",
  fallback: ["Tahoma", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "آموزشگاه آرایش | یادگیری و تمرین حرفه‌ای",
    template: "%s | آموزشگاه آرایش",
  },
  description: "با همراهی استادهای باتجربه، مهارت‌های زیبایی را یاد بگیر و زمان تمرینت را آنلاین رزرو کن.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f1e8",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main-content" className="skip-link">
          رفتن به محتوای اصلی
        </a>
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 focus:outline-none sm:px-6 sm:py-8 lg:px-8 lg:py-10"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
