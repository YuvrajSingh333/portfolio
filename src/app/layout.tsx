import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Yuvraj Singh - Adwiser.co.in",
  description: "Founder of Adwiser.co.in. A performance marketing agency which helps you build a strong online presence and convert leads into money through advanced sales funnels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#121212] text-white antialiased`}>{children}</body>
    </html>
  );
}
