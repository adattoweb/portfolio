"use client"

import styles from "./LoadScreen.module.css"
import { useEffect, useRef } from "react"

interface AnimatedProps{
    className?: string;
}

export default function AnimatedBlock({ className }:AnimatedProps){
    console.log(className)
    const blockRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        setTimeout(() => {
            blockRef?.current?.classList?.add(styles.loading)
        }, 4000)
    }, [])
    return <div className={`${styles.block} ${className !== undefined ? className : ""}`} ref={blockRef}></div>
}