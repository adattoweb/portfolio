"use client"

import styles from "./page.module.css";
import LoadScreen from "@/app/about/components/LoadScreen/LoadScreen";

export default function Home() {
  return (
    <div className={styles.page}>
      <LoadScreen/>
    </div>
  );
}
