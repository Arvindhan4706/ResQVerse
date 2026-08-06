import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthGuard from "@/components/AuthGuard";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResQVerse AI",
  description: "Intelligent Disaster Response",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased bg-slate-950 text-slate-100 min-h-screen selection:bg-red-500/30 selection:text-red-200`}
      >
        <AuthGuard>{children}</AuthGuard>
      </body>
    </html>
  );
}
