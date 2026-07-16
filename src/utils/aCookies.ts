export const getCookie = <T>(name: string): T | null => {
   const cookies = document.cookie.split("; ")
   for (const c of cookies) {
      const [key, value] = c.split("=")
      if (key === name) return value as T
   }
   return null
}

export const setCookie = (name: string, key: string, maxAge: number, path: string = "/") => {
   document.cookie = `${name}=${key}; max-age=${maxAge}; path=${path}`
}
