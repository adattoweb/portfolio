import styles from "./Header.module.css"
import { APP } from "@/constants/constants"
import { Geist } from "next/font/google";
import Link from "next/link";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
  });

export default function Header(){
    return (
        <header className={styles.header}>
            <Link href="/" className={styles.name}>
                <h1 className={`${styles.name__header} ${geistSans.variable}`}>{APP.NAME}</h1>
            </Link>
        </header>
    )
}