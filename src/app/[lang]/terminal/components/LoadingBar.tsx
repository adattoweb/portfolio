import styles from "../page.module.css"

interface LoadingBarProps {
    style: React.CSSProperties;
    className?: string
}

export default function LoadingBar ({ style, className }: LoadingBarProps){
    return (
        <div className={`${styles.loading} ${className !== undefined ? className : ""}`} style={style}>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
            <div className={styles.loading__item}></div>
        </div>
    )
}