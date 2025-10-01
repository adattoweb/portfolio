import styles from "../page.module.css"
import Paragraph from "./Paragraph"
import { useState, useRef, useEffect } from "react"

const nickname:string = "user"

export default function DynamicHistory(){
    const inputRef = useRef<HTMLInputElement>(null)
    const [historyArray, setHistoryArray] = useState<string[]>([])
    const historyRef = useRef<string[]>([])
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
          if (event.key === "Enter" && inputRef.current) {
            historyRef.current = [...historyRef.current, inputRef.current.value]
            setHistoryArray(historyRef.current)
            inputRef.current.value = "";
          }
        }
    
        window.addEventListener("keydown", handleKeyDown)
    
        return () => {
          window.removeEventListener("keydown", handleKeyDown)
        }
      }, [])
    return (
        <div className={styles.history}>
            {historyArray.map((el, index) => <Paragraph key={index}>{`@${nickname}: ${el}`}</Paragraph>)}
                <div className={styles.input__wrapper}>
                    <p className={styles.input__name}>@{nickname}:</p>
                    <input type="text" ref={inputRef} className={styles.input}/>
                </div>
        </div>
    )
}