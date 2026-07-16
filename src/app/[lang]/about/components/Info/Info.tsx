"use client"

import styles from "./Info.module.css"
import { APP } from "@/constants/app"
import { motion } from "framer-motion"
import { useRef } from "react"

interface InfoProps {
   lang: string
}

export default function Info({ lang }: InfoProps) {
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
               {lang === "en" ? "About me" : "Про мене"}
            </motion.h3>
            <motion.p
               className={styles.about__text}
               initial={{ translateY: 50, opacity: 0 }}
               transition={{ duration: 0.2, delay: 0.4 }}
               whileInView={{ translateY: 0, opacity: 1 }}
               viewport={{ once: true }}
            >
               {lang === "en"
                  ? "I’m adattoweb, a frontend developer from Ukraine with 1 year of experience in React development. I specialize in building web interfaces using Next.js, React, and JavaScript. I can create simple layouts from scratch and bring designs to life with clean, functional code. My focus is on delivering user-friendly solutions while continually growing my skills in modern frontend technologies."
                  : "Я — adattoweb, фронтенд-розробник з України з 1 роком досвіду в розробці на React. Я спеціалізуюсь на створенні веб-інтерфейсів за допомогою Next.js, React та JavaScript. Можу створювати прості макети з нуля та втілювати дизайн у життя чистим, функціональним кодом. Мій фокус — надання зручних для користувача рішень і постійний розвиток навичок у сучасних фронтенд-технологіях."}
            </motion.p>
         </div>
      )
   }
   function Email() {
      function copy() {
         navigator.clipboard.writeText(APP.EMAIL)
         isCopied = !isCopied
         copyRef!.current!.innerHTML = `(${lang === "en" ? (!isCopied ? "Click to copy" : "Copied") : !isCopied ? "Клікніть, щоб скопіювати" : "Скопійовано"})`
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
               {lang === "en" ? "Get in touch" : "Зв’язатися"}{" "}
               <span ref={copyRef}>({lang === "en" ? "Click to copy" : "Клікніть, щоб скопіювати"})</span>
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
