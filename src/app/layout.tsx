import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Playfair_Display } from "next/font/google"
import "./globals.css"

import Footer from "@/components/Footer/Footer"

const geistSans = Geist({
   variable: "--font-geist-sans",
   subsets: ["latin", "cyrillic"],
})

const playfairDisplay = Playfair_Display({
   variable: "--font-playfair-display",
   subsets: ["latin", "cyrillic"],
})

export const metadata: Metadata = {
   title: "adattoweb",
   description: "Frontend developer specializing in React, Next.js, and modern web technologies.",
   keywords: ["Next.js", "React", "Frontend", "Portfolio", "Web Development", "HTML", "CSS", "JavaScript"],
}

interface RootProps {
   children: Readonly<React.ReactNode>
}

export default function RootLayout({ children }: RootProps) {
   return (
      <html lang="en">
         <body className={`${geistSans.variable} ${playfairDisplay.variable}`}>
            <div className="wrapper" id="root">
               {children}
               <Footer />
            </div>
         </body>
      </html>
   )
}
