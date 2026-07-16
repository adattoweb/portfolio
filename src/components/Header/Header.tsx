"use client"

import styles from "./Header.module.css"
import animateStyles from "@/styles/animation.module.css"
import Link from "next/link"
import { ROUTES, ROUTESWITHOUTNAVIGATION } from "@/constants/routes"
import { APP } from "@/constants/app"
import { usePathname } from "next/navigation"

export default function Header() {
   const pathname = usePathname()
   const lang = pathname.split("/")[1]
   if (ROUTESWITHOUTNAVIGATION.includes(pathname)) return
   return (
      <header className={`${styles.header} ${animateStyles.slide}`}>
         <Link href={`/${lang}/${ROUTES.ABOUT}`} className={styles.name}>
            <h1 className={`${styles.name__header}`}>{APP.NAME}</h1>
         </Link>
         <Link href={`/${lang}/${ROUTES.TERMINAL}`} className={styles.terminal}>
            Terminal
         </Link>
      </header>
   )
}
