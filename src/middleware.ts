import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { ROUTES } from "./constants/routes"

const locales = ["en", "uk"]

export function middleware(request: NextRequest) {
   const { pathname } = request.nextUrl

   if (pathname.startsWith("/_next") || pathname.includes("/api") || pathname.includes(".") || pathname === ROUTES.HOME)
      return NextResponse.next()

   const hasLocale = locales.some(locale => pathname.startsWith(`/${locale}`))
   if (hasLocale) return NextResponse.next()

   const lang = request.headers.get("accept-language")?.startsWith("uk") ? "uk" : "en"

   return NextResponse.redirect(new URL(`/${lang}${pathname}`, request.url))
}

export const config = {
   matcher: ["/((?!api|_next|.*\\..*).*)"],
}
