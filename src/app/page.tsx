"use client"

import { APP } from "@/constants/app"
import styles from "./page.module.css"
import LoadScreen from "@/app/components/LoadScreen/LoadScreen"

export default function Home() {
   return (
      <div className={styles.page}>
         <LoadScreen title={APP.NAME} buttonText={"Enter"} />
      </div>
   )
}
