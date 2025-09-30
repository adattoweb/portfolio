import { ROUTES } from "@/constants/constants"
import styles from "./components/LoadScreen/LoadScreen.module.css"
import Link from "next/link"
import AnimatedBlock from "./components/LoadScreen/AnimatedBlock"
import { cookies } from "next/headers"

export default async function NotFound(){
    const cookieStore = await cookies()
    const lang = cookieStore.get('lang')?.value
    return (
        <div className={`${styles.screen} ${styles.notfound}`}>
                <div className={styles.header}>
                    <AnimatedBlock/>
                    <div>
                        <h1 className={styles.name}>404</h1>
                        <p className={styles.text}>{lang === "en" ? "This page could not be found" : "Ця сторінка не знайдена"}</p>
                    </div>
                </div>
                <Link className={styles.button} href={ROUTES.ABOUT}>{lang === "en" ? "Return to about page" : "На головну сторінку"}</Link>
        </div>
    )
}