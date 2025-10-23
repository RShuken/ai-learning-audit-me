import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Learning Audit Me - Discover Your AI Opportunities",
  description: "Get a personalized audit of how AI can transform your work and boost your productivity. Free AI career assessment.",
  keywords: "AI learning, AI audit, career development, AI tools, productivity, upskilling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
