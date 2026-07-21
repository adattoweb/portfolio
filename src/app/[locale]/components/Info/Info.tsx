"use client"

import styles from "./Info.module.css"
import { APP } from "@/constants/app"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useRef } from "react"

export default function Info() {
   const t = useTranslations("main")
   const g = useTranslations("general")
   const copyRef = useRef<HTMLSpanElement>(null)
   let isCopied = false
   function About() {
      return (
         <div className={styles.about}>
            <motion.h3
               className={styles.about__header}
               initial={{ translateY: 50, opacity: 0 }}
               transition={{ duration: 0.2, delay: 0.2 }}
               whileInView={{ translateY: 0, opacity: 1 }}
               viewport={{ once: true }}
            >
               {t("info.about.header")}
            </motion.h3>
            <motion.p
               className={styles.about__text}
               initial={{ translateY: 50, opacity: 0 }}
               transition={{ duration: 0.2, delay: 0.4 }}
               whileInView={{ translateY: 0, opacity: 1 }}
               viewport={{ once: true }}
            >
               {g("bio")}
            </motion.p>
         </div>
      )
   }
   function Email() {
      function copy() {
         navigator.clipboard.writeText(APP.EMAIL)
         isCopied = !isCopied
         copyRef!.current!.innerHTML = `(${!isCopied ? t("info.email.clickToCopy") : t("info.email.copied")})`
      }
      return (
         <motion.div
            className={styles.email}
            onClick={copy}
            initial={{ translateY: 50, opacity: 0 }}
            transition={{ duration: 0.2, delay: 0.4 }}
            whileInView={{ translateY: 0, opacity: 1 }}
            viewport={{ once: true }}
         >
            <p className={styles.email__get}>
               {t("info.email.getInTouch")} <span ref={copyRef}>({t("info.email.clickToCopy")})</span>
            </p>
            <p className={styles.email__email}>{APP.EMAIL}</p>
         </motion.div>
      )
   }
   return (
      <div className={styles.info}>
         <About />
         <Email />
      </div>
   )
}
