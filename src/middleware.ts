import { NextRequest, NextResponse } from "next/server"
import { languages, fallbackLng } from "./app/i18n/settings"

export function middleware(req: NextRequest) {
   const { pathname } = req.nextUrl
   const pathnameIsMissingLocale = languages.every(lng => !pathname.startsWith(`/${lng}/`) && pathname !== `/${lng}`)

   if (pathnameIsMissingLocale) {
      return NextResponse.redirect(new URL(`/${fallbackLng}${pathname}`, req.url))
   }
}

// middleware.ts
export const config = {
   matcher: ["/((?!api|_next/static|_next/image|assets|locales|favicon.ico|.*\\..*).*)"],
}
