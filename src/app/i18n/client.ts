"use client"
import { useEffect } from "react"
import i18next from "i18next"
import { initReactI18next, useTranslation as useTranslationOrg } from "react-i18next"
import HttpBackend from "i18next-http-backend"
import { getOptions, namespaces } from "./settings"

i18next
   .use(HttpBackend)
   .use(initReactI18next)
   .init({
      ...getOptions(),
      ns: namespaces,
      lng: undefined,
      backend: {
         loadPath: "/locales/{{lng}}/{{ns}}.json",
      },
   })

export function useTranslation(lng: string, ns: string | string[] = "translation") {
   const ret = useTranslationOrg(ns)

   useEffect(() => {
      if (i18next.resolvedLanguage !== lng) {
         i18next.changeLanguage(lng)
      }
   }, [lng])

   return ret
}
