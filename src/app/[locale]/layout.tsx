import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Playfair_Display } from "next/font/google"
import { NextIntlClientProvider, hasLocale } from "next-intl"
import "../globals.css"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"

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
   params: Promise<{ locale: string }>
}

export default async function RootLayout({ children, params }: RootProps) {
   const { locale } = await params
   if (!hasLocale(routing.locales, locale)) {
      notFound()
   }
   return (
      <html lang="en">
         <body className={`${geistSans.variable} ${playfairDisplay.variable}`}>
            <div className="wrapper" id="root">
               <NextIntlClientProvider>
                  {children}
                  <Footer />
               </NextIntlClientProvider>
            </div>
         </body>
      </html>
   )
}
