import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TechieWise | Premium Tech, Smart Prices — South Africa",
    template: "%s | TechieWise",
  },
  description:
    "South Africa's trusted source for quality preloved and brand new computers, monitors, RAM, storage, and tech accessories. 30-day warranty. Free delivery over R2,000.",
  keywords: [
    "computers",
    "laptops",
    "monitors",
    "RAM",
    "hard drives",
    "South Africa",
    "preloved",
    "refurbished",
    "affordable tech",
    "gaming PC",
    "desktop PC",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="flex min-h-full flex-col bg-surface-900 text-text-primary">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
