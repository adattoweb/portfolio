import styles from "./Footer.module.css"
import { APP } from "@/constants/constants"

const now = new Date()

export default function Footer(){
    return (
        <footer className={styles.footer}>© {APP.NAME} {now.getFullYear()}</footer>
    )
}