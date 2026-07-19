export const fallbackLng = "uk"
export const languages = [fallbackLng, "en"]
export const defaultNS = "translation"
export const namespaces = ["main", "projects", "terminal", "translation"]

export function getOptions(lng = fallbackLng, ns = namespaces) {
   return {
      supportedLngs: languages,
      fallbackLng,
      lng,
      ns,
      defaultNS,
   }
}
