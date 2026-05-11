import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MicroRental — Rent out your gear without the chaos",
  description: "Booking and management tool for solo rental operators. Availability calendar, online booking, deposit collection, and inventory tracking at $15-29/month.",
  keywords: ["rental management", "booking software", "solo operator", "equipment rental", "inventory tracking"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}