"use client"

import { usePathname } from "next/navigation"
import styles from "./Footer.module.css"
import { ROUTESWITHOUTNAVIGATION } from "@/constants/routes"
import { APP } from "@/constants/app"

const now = new Date()

export default function Footer() {
   const pathname = usePathname()
   if (ROUTESWITHOUTNAVIGATION.includes(pathname)) return
   return (
      <footer className={styles.footer}>
         © {APP.NAME} {now.getFullYear()}
      </footer>
   )
}
