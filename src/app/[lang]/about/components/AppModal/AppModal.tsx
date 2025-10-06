"use client"

import styles from "./AppModal.module.css"
import Modal from "@/components/Modal/Modal"
import { getCookie, setCookie } from "@/utils/aCookies";
import { useState, useEffect } from "react";
import { motion } from "framer-motion"

export default function AppModal(){
    const [isOpen, setIsOpen] = useState(false)
    useEffect(() => {
        const lang = getCookie("lang")
        setTimeout(() => {
            setIsOpen(lang === null)
        }, 1000)
    }, [])
    function switchLang(lang:string){
        setCookie("lang", lang, 60 * 60 * 24 * 1000)
        setIsOpen(false)
    }
    return (
        <Modal isOpen={isOpen} onClose={() => {}} isCross={false}>
            <div className={styles.header}>Choose a lang</div>
            <div className={styles.buttons}>
                <motion.div className={styles.button} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} onClick={() => switchLang("en")}>EN</motion.div>
                <motion.div className={styles.button} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} onClick={() => switchLang("ua")}>UA</motion.div>
            </div>
        </Modal>
    )
}