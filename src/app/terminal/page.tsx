"use client"

import { getCookie } from "@/utils/aCookies"
import AnimatedBlock from "../components/LoadScreen/AnimatedBlock"
import styles from "./page.module.css"
import animateStyle from "@/styles/animation.module.css"

import Paragraph from "./components/Paragraph"
import DynamicHistory from "./components/DynamicHistory"

export default function Terminal(){
    const lang = getCookie("lang") ?? "en"
    const introArray:string[] = lang === "en" ? ["PROTOCOL: NU-2545", "PROTOCOL: NDA-12", "PROTOCOL: NDA-12", "PROTOCOL: NDA-12", "PROTOCOL: NDA-12", "PROTOCOL: NDA-12", "PROTOCOL: NDA-12"] : [""]

    return (
        <div className={styles.page}>
            <AnimatedBlock className={styles.block}/>
            <div className={`${styles.wrapper} wrapper`}>
                <div className={styles.intro}>
                    {introArray.map((el, index) => <Paragraph key={index} style={{animationDelay: `${String(index * 0.3)}s`}} className={`${styles['history-p']} ${animateStyle['text-fade']}`}>{el}</Paragraph>)}
                </div>
                <DynamicHistory/>
            </div>
        </div>
    )
}