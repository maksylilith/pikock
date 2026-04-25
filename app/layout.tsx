import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { HumanityProviderWrapper } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Peacock Hill - Learn-to-Earn Platform for AI & Web3",
  description: "The world's first learn-to-earn platform powered by Algorand blockchain. Earn tokens, win NFT certificates, and master AI and Web3 at scale.",
  keywords: ["education", "web3", "AI", "blockchain", "Algorand", "learn-to-earn", "NFT", "certificates"],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  openGraph: {
    title: "Peacock Hill - Learn-to-Earn Platform for AI & Web3",
    description: "Master AI and Web3 while earning tokens and NFT certificates on Algorand.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <HumanityProviderWrapper>{children}</HumanityProviderWrapper>
      </body>
    </html>
  );
}
