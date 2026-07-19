import { createInstance } from "i18next"
import { initReactI18next } from "react-i18next/initReactI18next"
import { getOptions, namespaces } from "./settings"
import fs from "fs/promises"
import path from "path"

async function loadResources(lng: string) {
   const resources: Record<string, string> = {}
   for (const ns of namespaces) {
      const filePath = path.join(process.cwd(), "public", "locales", lng, `${ns}.json`)
      const file = await fs.readFile(filePath, "utf-8")
      resources[ns] = JSON.parse(file)
   }
   return resources
}

export async function initI18next(lng: string) {
   const i18nInstance = createInstance()
   const resources = await loadResources(lng)

   await i18nInstance.use(initReactI18next).init({
      ...getOptions(lng),
      resources: { [lng]: resources },
   })

   return i18nInstance
}

// ns тепер опційний параметр або масив — можна взяти конкретний namespace чи одразу кілька
export async function getT(lng: string, ns: string | string[] = "translation") {
   const i18nextInstance = await initI18next(lng)
   return { t: i18nextInstance.getFixedT(lng, Array.isArray(ns) ? ns[0] : ns) }
}
