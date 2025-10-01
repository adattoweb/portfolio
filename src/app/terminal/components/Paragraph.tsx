import styles from "../page.module.css"
import { ReactNode } from "react"

interface ParagraphProps {
    children: ReactNode;
    className?: string;
    style?: React.CSSProperties
}

export default function Paragraph({ children, className, style }:ParagraphProps){
    console.log(style)
    return (
        <p className={`${styles.paragraph} ${className !== undefined ? className : ""}`} style={style}>{children}</p>
    )
}