"use client"
import { getCookie } from "@/utils/aCookies"
import styles from "../page.module.css"
import Paragraph from "./Paragraph"
import { useState, useRef, useEffect } from "react"
import { projects } from "@/data/projects"
import { ROUTES } from "@/constants/routes"
import { APP } from "@/constants/app"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { lang } from "@/app/types/global.types"

const nickname: string = "user"

export default function DynamicHistory() {
   const router = useRouter()
   const lang: lang = getCookie<lang>("lang") ?? "en"
   const inputRef = useRef<HTMLInputElement>(null)
   const [historyArray, setHistoryArray] = useState<string[]>([])
   const historyRef = useRef<string[]>([])
   function addHistory(newValue: string) {
      historyRef.current = [...historyRef.current, newValue]
      setHistoryArray(historyRef.current)
   }
   const findProject = (name: string) => projects.find(el => el.name.toLowerCase() === name.toLowerCase())
   useEffect(() => {
      function handleKeyDown(event: KeyboardEvent) {
         if (event.key === "Enter" && inputRef.current) {
            const inputValue = inputRef.current.value.toLowerCase().trim()
            if (inputValue !== "") addHistory(`${nickname}: ${inputRef.current.value}`.toLowerCase())
            if (inputValue === "help") {
               addHistory("---------------")
               addHistory(lang === "en" ? "portfolio - list of projects" : "portfolio - список проєктів")
               addHistory(
                  lang === "en" ? "portfolio [name] - get project info" : "portfolio [назва] - отримати опис проєкту",
               )
               addHistory(lang === "en" ? "get bio - get biography" : "get bio - отримати біографію")
               addHistory(lang === "en" ? "get email - get email address" : "get email - отримати пошту")
               addHistory(lang === "en" ? "clear - clear the terminal" : "clear - очистити термінал")
               addHistory(lang === "en" ? "home - return to the home page" : "home - повернутися на головну сторінку")
               addHistory(
                  lang === "en" ? "back - return to the previous page" : "back - повернутися на попередню сторінку",
               )
            } else if (inputValue === "portfolio") {
               addHistory(lang === "en" ? "Usage: portfolio [name]" : "Використання: portfolio [назва]")
               const getText = (name: string) =>
                  `${name.toUpperCase()} - ${findProject(name.toLowerCase())?.description[lang]}`
               addHistory("---------------")
               addHistory(getText("magma"))
               addHistory(getText("neoword"))
               addHistory(getText("poemus"))
               addHistory(getText("bloodcraft"))
               addHistory(getText("terrarium"))
            } else if (inputValue.includes("portfolio")) {
               const projectName = inputValue.split(" ")[1]
               const project = findProject(projectName)
               if (project !== undefined) {
                  addHistory("---------------")
                  const content = project.content[lang]
                  for (let i = 0; i < content!.length; i++) {
                     addHistory(content![i])
                  }
                  for (let i = 0; i < project.images.length; i++) {
                     addHistory(`###${project.images[i]}`)
                  }
               } else {
                  addHistory(lang === "en" ? "Unknown project" : "Невідомий проєкт")
               }
            } else if (inputValue === "clear") {
               setHistoryArray([])
               historyRef.current = []
            } else if (inputValue === "get") {
               addHistory("get bio/email")
            } else if (inputValue === "get bio") {
               addHistory(
                  lang === "en"
                     ? "I’m adattoweb, a frontend developer from Ukraine with 1 year of experience in React development. I specialize in building web interfaces using Next.js, React, and JavaScript. I can create simple layouts from scratch and bring designs to life with clean, functional code. My focus is on delivering user-friendly solutions while continually growing my skills in modern frontend technologies."
                     : "Я — adattoweb, фронтенд-розробник з України з 1 роком досвіду в розробці на React. Я спеціалізуюсь на створенні веб-інтерфейсів за допомогою Next.js, React та JavaScript. Можу створювати прості макети з нуля та втілювати дизайн у життя чистим, функціональним кодом. Мій фокус — надання зручних для користувача рішень і постійний розвиток навичок у сучасних фронтенд-технологіях.",
               )
            } else if (inputValue === "get email") {
               addHistory(APP.EMAIL)
            } else if (inputValue === "") {
               // просто пропускаємо цей випадок
            } else if (inputValue === "home") {
               router.push(ROUTES.ABOUT)
            } else if (inputValue === "back") {
               router.back()
            } else {
               addHistory(
                  lang === "en"
                     ? "Invalid command. Use help to view commands"
                     : "Невідома команда. Використовуйте help щоб подивитись усі команди",
               )
            }
            inputRef.current.value = ""
         }
      }

      window.addEventListener("keydown", handleKeyDown)

      return () => {
         window.removeEventListener("keydown", handleKeyDown)
      }
   }, [])
   return (
      <div className={styles.history}>
         {historyArray.map((el, index) =>
            el.includes("###") ? (
               <Link key={index} href={el.replaceAll("###", "")} target="new blank">
                  {el.replaceAll("###", "")}
               </Link>
            ) : (
               <Paragraph key={index}>{el}</Paragraph>
            ),
         )}
         <div className={styles.input__wrapper}>
            <p className={styles.input__name} style={{ animationDelay: `${10 * 0.7}s` }}>
               {nickname}:
            </p>
            <input type="text" ref={inputRef} className={styles.input} />
         </div>
      </div>
   )
}
