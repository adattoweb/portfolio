import styles from "./Info.module.css"
import { APP } from "@/constants/constants"

export default function Info(){
    const isEn = localStorage.getItem("adattoweb-lang") === "en"
    function About(){
        return (
            <div className={styles.about}>
                <h3 className={styles.about__header}>{isEn ? "About me" : "Про мене"}</h3>
                <p className={styles.about__text}>
                    {isEn 
                        ? "I’m adattoweb, a frontend developer from Ukraine with 1 year of experience in React development. I specialize in building web interfaces using Next.js, React, and JavaScript. I can create simple layouts from scratch and bring designs to life with clean, functional code. My focus is on delivering user-friendly solutions while continually growing my skills in modern frontend technologies." 
                        : "Я — adattoweb, фронтенд-розробник з України з 1 роком досвіду в розробці на React. Я спеціалізуюсь на створенні веб-інтерфейсів за допомогою Next.js, React та JavaScript. Можу створювати прості макети з нуля та втілювати дизайн у життя чистим, функціональним кодом. Мій фокус — надання зручних для користувача рішень і постійний розвиток навичок у сучасних фронтенд-технологіях."}
                </p>
            </div>
            
        )
    }
    function Email(){
        return (
            <div className={styles.email} onClick={() => navigator.clipboard.writeText(APP.EMAIL)}>
                <p className={styles.email__get}>{isEn ? "Get in touch" : "Зв’язатися"} <span>({isEn ? "Click to copy" : "Клікніть, щоб скопіювати"})</span></p>
                <p className={styles.email__email}>{APP.EMAIL}</p>
            </div>
        )
    }
    return (
        <div className={styles.info}>
            <About/>
            <Email/>
        </div>
    )
}