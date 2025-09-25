import styles from "./Header.module.css"
import animateStyles from "@/styles/animation.module.css"
import Link from "next/link"
import { APP, ROUTES } from "@/constants/constants"


export default function Header(){
    return (
        <header className={`${styles.header} ${animateStyles.slide}`}>
            <Link href={ROUTES.ABOUT} className={styles.name}>
                <h1 className={`${styles.name__header}`}>{APP.NAME}</h1>
            </Link>
        </header>
    )
}