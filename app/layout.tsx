import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "The Artisan Wagon | Fine Dining & Culinary Excellence",
  description:
    "Experience the art of fine dining at The Artisan Wagon. Handcrafted dishes, local ingredients, and an unforgettable atmosphere.",
  openGraph: {
    title: "The Artisan Wagon | Fine Dining & Culinary Excellence",
    description: "Experience handcrafted culinary journeys and seasonal excellence.",
    type: "website",
  },
};

import { StoreProvider } from "@/lib/store";
import { FloatingTracker } from "@/components/shared/FloatingTracker";
import { GlobalModals } from "@/components/layout/GlobalModals";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className="min-h-screen flex flex-col selection:bg-primary selection:text-white">
        <StoreProvider>
          {children}
          <GlobalModals />
          <FloatingTracker />
        </StoreProvider>
      </body>
    </html>
  );
}
