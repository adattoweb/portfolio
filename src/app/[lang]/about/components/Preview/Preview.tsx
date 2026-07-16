import styles from "./Preview.module.css"
import animateStyles from "@/styles/animation.module.css"
import Link from "next/link"
import { APP } from "@/constants/app"

interface PreviewProps {
   lang: string
}

export default function Preview({ lang }: PreviewProps) {
   return (
      <div className={styles.wrapper}>
         <div className={styles.preview}>
            <div className={styles.contain}>
               <div className={styles.circle} id={styles.circle1}></div>
               <div className={styles.square} id={styles.square1}></div>
               <div className={`${styles.text} ${animateStyles.slide} ${animateStyles.delay04}`}>
                  <div className={styles.name}>{APP.NAME}</div>
                  <div className={styles.description}>
                     {lang === "en" ? "Quality. Clarity. Trust" : "Якість. Чіткість. Довіра"}
                  </div>
                  <Link href="#gallery" className={styles.button} draggable={false}>
                     {lang === "en" ? "Portfolio" : "Портфоліо"}
                  </Link>
               </div>
            </div>
         </div>
      </div>
   )
}
