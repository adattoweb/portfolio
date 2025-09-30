"use client"

import styles from "./LoadScreen.module.css"
import { useEffect, useRef } from "react"

export default function AnimatedBlock(){
    const blockRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        setTimeout(() => {
            blockRef?.current?.classList?.add(styles.loading)
        }, 4000)
    }, [])
    return <div className={styles.block} ref={blockRef}></div>
}