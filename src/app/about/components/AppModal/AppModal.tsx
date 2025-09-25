"use client"

import styles from "./AppModal.module.css"
import Modal from "@/components/Modal/Modal"
import { motion } from "framer-motion"

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AppModal({ isOpen, onClose }:ModalProps){
    function switchLang(lang:string){
        localStorage.setItem("adattoweb-lang", lang)
        onClose()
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