import { ROUTES } from "@/constants/constants"
import styles from "./components/LoadScreen/LoadScreen.module.css"
import Link from "next/link"
import AnimatedBlock from "./components/LoadScreen/AnimatedBlock"

export default function NotFound(){
    return (
        <div className={`${styles.screen} ${styles.notfound}`}>
                <div className={styles.header}>
                    <AnimatedBlock/>
                    <div>
                        <h1 className={styles.name}>404</h1>
                        <p className={styles.text}>This page could not be found.</p>
                    </div>
                </div>
                <Link className={styles.button} href={ROUTES.ABOUT}>Return to about page</Link>
        </div>
    )
}