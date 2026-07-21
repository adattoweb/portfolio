"use client"
import styles from "../page.module.css"
import Paragraph from "./Paragraph"
import { useState, useRef, useEffect } from "react"
import { projects } from "@/data/projects"
import { ROUTES } from "@/constants/routes"
import { APP } from "@/constants/app"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTranslations, useLocale } from "next-intl"

const nickname: string = "user"

type Translator = ReturnType<typeof useTranslations>

interface CommandContext {
   args: string[]
   t: Translator
   g: Translator
   p: Translator
   locale: string
   router: ReturnType<typeof useRouter>
   addHistory: (value: string) => void
   clearHistory: () => void
}

type CommandHandler = (ctx: CommandContext) => void

class CommandRegistry {
   private commands = new Map<string, CommandHandler>()

   register(name: string, handler: CommandHandler): this {
      this.commands.set(name, handler)
      return this
   }

   execute(rawInput: string, ctx: Omit<CommandContext, "args">): void {
      if (rawInput === "") return
      const [name, ...args] = rawInput.split(" ")
      const handler = this.commands.get(name)
      if (handler) {
         handler({ ...ctx, args })
      } else {
         ctx.addHistory(ctx.t("history.invalidCommand"))
      }
   }
}

const findProject = (name: string) => projects.find(el => el.name.toLowerCase() === name.toLowerCase())

const commandRegistry = new CommandRegistry()
   .register("help", ({ t, addHistory }) => {
      addHistory("---------------")
      addHistory(t("history.help.portfolioList"))
      addHistory(t("history.help.portfolioInfo"))
      addHistory(t("history.help.getBio"))
      addHistory(t("history.help.getEmail"))
      addHistory(t("history.help.clear"))
      addHistory(t("history.help.home"))
      addHistory(t("history.help.back"))
   })
   .register("portfolio", ({ args, t, p, addHistory }) => {
      const projectName = args[0]
      if (!projectName) {
         addHistory(t("history.portfolioUsage"))
         const getText = (name: string) => `${name.toUpperCase()} - ${p(`${name}.description`)}`
         addHistory("---------------")
         addHistory(getText("magma"))
         addHistory(getText("neoword"))
         addHistory(getText("poemus"))
         addHistory(getText("bloodcraft"))
         addHistory(getText("terrarium"))
         return
      }
      const project = findProject(projectName)
      if (!project) {
         addHistory(t("history.unknownProject"))
         return
      }
      addHistory("---------------")
      const content = p.raw(`${project.id}.content`) as string[]
      for (let i = 0; i < content.length; i++) {
         addHistory(content[i])
      }
      for (let i = 0; i < project.images.length; i++) {
         addHistory(`###${project.images[i]}`)
      }
   })
   .register("clear", ({ clearHistory }) => {
      clearHistory()
   })
   .register("get", ({ args, g, addHistory }) => {
      const subcommand = args[0]
      if (subcommand === "bio") {
         addHistory(g("bio"))
      } else if (subcommand === "email") {
         addHistory(APP.EMAIL)
      } else {
         addHistory("get bio/email")
      }
   })
   .register("home", ({ router }) => {
      router.push(ROUTES.ABOUT)
   })
   .register("back", ({ router }) => {
      router.back()
   })

export default function DynamicHistory() {
   const router = useRouter()
   const t = useTranslations("terminal")
   const g = useTranslations("general")
   const p = useTranslations("projects")
   const locale = useLocale()
   const inputRef = useRef<HTMLInputElement>(null)
   const [historyArray, setHistoryArray] = useState<string[]>([])
   const historyRef = useRef<string[]>([])

   function addHistory(newValue: string) {
      historyRef.current = [...historyRef.current, newValue]
      setHistoryArray(historyRef.current)
   }

   function clearHistory() {
      historyRef.current = []
      setHistoryArray([])
   }

   useEffect(() => {
      function handleKeyDown(event: KeyboardEvent) {
         if (event.key !== "Enter" || !inputRef.current) return
         const inputValue = inputRef.current.value.toLowerCase().trim()
         if (inputValue !== "") addHistory(`${nickname}: ${inputRef.current.value}`.toLowerCase())

         commandRegistry.execute(inputValue, { t, g, p, locale, router, addHistory, clearHistory })

         inputRef.current.value = ""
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
