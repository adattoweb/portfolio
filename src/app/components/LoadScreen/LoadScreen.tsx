import styles from "./LoadScreen.module.css"
import Link from "next/link"
import { APP, ROUTES } from "@/constants/constants"
import AnimatedBlock from "./AnimatedBlock"


export default function LoadScreen(){
    return (
        <div className={styles.screen}>
            <div className={styles.header}>
                <AnimatedBlock/>
                <div className={styles.name}>{APP.NAME}</div>
            </div>
            <Link href={ROUTES.ABOUT} className={styles.button}>Enter</Link>
        </div>
    )
}