import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getDictionary, getDirection } from "@/i18n";
import "./globals.css";

const cairo = localFont({
  src: [
    {
      path: "../fonts/Cairo-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Cairo-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/Cairo-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cairo",
  display: "swap",
});

const dict = getDictionary("ar");

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#F8FAFC",
};

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  icons: {
    icon: "/images/logo.png",
    apple: "/images/play_store.png",
  },
  openGraph: {
    title: dict.meta.title,
    description: dict.meta.description,
    type: "website",
    locale: "ar_YE",
    images: ["/images/play_store.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dir = getDirection("ar");

  return (
    <html lang="ar" dir={dir} className={`${cairo.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
