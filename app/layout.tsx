import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🚕 Тезкор Такси - Telegram Mini App",
  description: "Тезкор ва ишончли такси хизмати - йўловчи ва ҳайдовчилар учун энг қулай Telegram Mini App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className="antialiased">{children}</body>
    </html>
  );
}
