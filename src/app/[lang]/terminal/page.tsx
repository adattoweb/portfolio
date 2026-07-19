"use client"

import styles from "./page.module.css"

import Paragraph from "./components/Paragraph"
import DynamicHistory from "./components/DynamicHistory"
import LoadingBar from "./components/LoadingBar"

export default function Terminal() {
   const delay = 0.7

   return (
      <div className={styles.page}>
         <div className={`${styles.wrapper} wrapper`}>
            <div className={styles.intro}>
               <Paragraph
                  style={{ animationDelay: `${0 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "SYSTEM BOOTING..." : "ЗАПУСК СИСТЕМИ..."}
               </Paragraph>
               <LoadingBar style={{ animationDelay: `${1 * delay}s` }} />
               <Paragraph
                  style={{ animationDelay: `${2 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "ACCESS TERMINAL..." : "ТЕРМІНАЛ ДОСТУПУ..."}
               </Paragraph>
               <LoadingBar style={{ animationDelay: `${3 * delay}s` }} className={styles["margin-bottom"]} />
               <Paragraph
                  style={{ animationDelay: `${4 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "PROTOCOL: AUTH-01" : "ПРОТОКОЛ: AUTH-01"}
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${5 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "INITIALIZING CONNECTION..." : "ІНІЦІАЛІЗАЦІЯ З'ЄДНАННЯ..."}
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${6 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "VERIFYING USER..." : "ВЕРИФІКАЦІЯ КОРИСТУВАЧА..."}
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${7 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "USER:" : "КОРИСТУВАЧ:"}{" "}
                  <span className={styles.yellow}>{lang === "en" ? "UNKNOWN" : "НЕВІДОМО"}</span>
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${8 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "TERMINAL ACCESS:" : "ДОСТУП ДО ТЕРМІНАЛУ:"}{" "}
                  <span className={styles.yellow}>{lang === "en" ? "APPROVED" : "НАДАНО"}</span>
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${9 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {lang === "en" ? "NAVIGATION HELP:" : "ДОПОМОГА ПО НАВІГАЦІЇ:"}{" "}
                  <span className={styles.yellow}>HELP</span>
               </Paragraph>
            </div>
            <DynamicHistory />
         </div>
      </div>
   )
}
