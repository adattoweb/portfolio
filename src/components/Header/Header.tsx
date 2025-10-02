"use client"

import styles from "./Header.module.css"
import animateStyles from "@/styles/animation.module.css"
import Link from "next/link"
import { APP, ROUTES, ROUTESWITHOUTNAVIGATION } from "@/constants/constants"
import { usePathname } from "next/navigation"


export default function Header(){
    const pathname = usePathname()
    if(ROUTESWITHOUTNAVIGATION.includes(pathname)) return
    return (
        <header className={`${styles.header} ${animateStyles.slide}`}>
            <Link href={ROUTES.ABOUT} className={styles.name}>
                <h1 className={`${styles.name__header}`}>{APP.NAME}</h1>
            </Link>
            <Link href={ROUTES.TERMINAL} className={styles.terminal}>Terminal</Link>
        </header>
    )
}