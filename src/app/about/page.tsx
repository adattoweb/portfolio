import AppModal from "./components/AppModal/AppModal"
import Gallery from "./components/Gallery/Gallery"
import Info from "./components/Info/Info"
import Preview from "./components/Preview/Preview"

import styles from "./page.module.css"

interface ContainterProps {
    searchParams: { lang: string }
}

export default function Container({ searchParams }:ContainterProps) {
    const lang = searchParams.lang ?? "en"
    return (
        <div className={styles.page}>
            <AppModal/>
            <Preview lang={lang}/>
            <Gallery />
            <Info />
        </div>
    )
}