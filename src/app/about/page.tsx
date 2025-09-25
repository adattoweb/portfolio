"use client"

import { useEffect, useState } from "react"
import AppModal from "./components/AppModal/AppModal"
import Gallery from "./components/Gallery/Gallery"
import Info from "./components/Info/Info"
import Preview from "./components/Preview/Preview"

import styles from "./page.module.css"

export default function Container() {
    const lang = localStorage.getItem("adattoweb-lang")
    useEffect(() => {
        document.getElementById("root")?.classList.remove("withoutnav")
        setTimeout(() => {
            setIsOpen(lang === null)
        }, 1000)
    }, [])
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className={styles.page}>
            <AppModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
            <Preview />
            <Gallery />
            <Info />
        </div>
    )
}