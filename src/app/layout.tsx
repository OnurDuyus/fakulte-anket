import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Okunabilir ve kurumsal görünüm için Inter fontu
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fakülte Memnuniyet Anketi",
  description: "QR kod üzerinden erişilen fakülte öğrenci memnuniyet anketi.",
  robots: "noindex, nofollow", // Arama motorlarından gizle
};

// Mobil cihazlarda viewport ayarları
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Mobilde otomatik zoom'u engelle
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

