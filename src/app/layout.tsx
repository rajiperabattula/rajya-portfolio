import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rajya Lakshmi Siva P — Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer specializing in React, Next.js, TypeScript, and GenAI-enabled UX. Based in Toronto, ON.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0a192f] text-[#ccd6f6] antialiased`}>
        <Navbar />
        <main className="max-w-5xl mx-auto px-6 lg:px-12">{children}</main>
      </body>
    </html>
  );
}
