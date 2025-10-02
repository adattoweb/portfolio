import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "adattoweb",
  description: "Frontend developer specializing in React, Next.js, and modern web technologies.",
  keywords: ["Next.js", "React", "Frontend", "Portfolio", "Web Development", "HTML", "CSS", "JavaScript"],
};

interface RootProps {
  children: Readonly<React.ReactNode>;
}

export default function RootLayout({ children }:RootProps) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable}`}>
        <div className="wrapper" id="root">
          <Header/>
          {children}
          <Footer/>
        </div>
      </body>
    </html>
  );
}
