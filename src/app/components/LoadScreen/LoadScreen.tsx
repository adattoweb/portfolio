"use client"

import styles from "./LoadScreen.module.css"
import Link from "next/link"
import { APP, ROUTES } from "@/constants/constants"
import { useEffect } from "react"


export default function LoadScreen(){
    useEffect(() => {
        document.getElementById("root")?.classList.add("withoutnav")
    }, [])
    return (
        <div className={styles.screen}>
            <div className={styles.header}>
                <div className={styles.block}></div>
                <div className={styles.name}>{APP.NAME}</div>
            </div>
            <Link href={ROUTES.ABOUT} className={styles.button}>Enter</Link>
        </div>
    )
}