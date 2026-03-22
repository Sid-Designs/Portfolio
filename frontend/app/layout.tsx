import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import DynamicIsland from "./components/DynamicIsland/DynamicIsland";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
})
export const metadata: Metadata = {
  title: "Siddhesh | Portfolio",
  description: "Designed and developed by Siddhesh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${montserrat.variable} antialiased`}
      >
        <Navbar />
        {children}
        <DynamicIsland/>
      </body>
    </html>
  );
}
