import type { Metadata } from "next";
import { Geist, Geist_Mono, Smooch } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const smooch = Smooch({
  variable: "--font-smooch",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Rudder",
  description: "A ticket support project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`   flex h-full ${geistSans.variable} ${geistMono.variable} ${smooch.variable} antialiased`}
      >
        <Sidebar />
        <div className=" flex flex-col h-screen  w-screen  ">
          <Header />
          <main className="flex-1    overflow-y-auto p-3">{children}</main>
        </div>
      </body>
    </html>
  );
}
