"use client"

import styles from "./page.module.css"

import Paragraph from "./components/Paragraph"
import DynamicHistory from "./components/DynamicHistory"
import LoadingBar from "./components/LoadingBar"
import { useTranslations } from "next-intl"

export default function Terminal() {
   const t = useTranslations("terminal")
   const delay = 0.7

   return (
      <div className={styles.page}>
         <div className={`${styles.wrapper} wrapper`}>
            <div className={styles.intro}>
               <Paragraph
                  style={{ animationDelay: `${0 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.systemBooting")}
               </Paragraph>
               <LoadingBar style={{ animationDelay: `${1 * delay}s` }} />
               <Paragraph
                  style={{ animationDelay: `${2 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.accessTerminal")}
               </Paragraph>
               <LoadingBar style={{ animationDelay: `${3 * delay}s` }} className={styles["margin-bottom"]} />
               <Paragraph
                  style={{ animationDelay: `${4 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.protocol")}
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${5 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.initializingConnection")}
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${6 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.verifyingUser")}
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${7 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.user")} <span className={styles.yellow}>{t("intro.unknown")}</span>
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${8 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.terminalAccess")} <span className={styles.yellow}>{t("intro.approved")}</span>
               </Paragraph>
               <Paragraph
                  style={{ animationDelay: `${9 * delay}s` }}
                  className={`${styles["history-p"]} ${styles["text-fade"]}`}
               >
                  {t("intro.navigationHelp")} <span className={styles.yellow}>HELP</span>
               </Paragraph>
            </div>
            <DynamicHistory />
         </div>
      </div>
   )
}
