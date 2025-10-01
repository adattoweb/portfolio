import { ReactNode } from "react"
import styles from "../page.module.css"

interface ParagraphProps {
    children: ReactNode
    className?: string
    style?: React.CSSProperties
}

const nickname:string = "user"

export default function Paragraph({ children, className, style }:ParagraphProps){
    return (
        <p className={`${styles.paragraph} ${className !== undefined ? className : ""} ${(children as string).includes(nickname) ? styles['margin-top'] : ""}`} style={style}>{children}</p>
    )
}