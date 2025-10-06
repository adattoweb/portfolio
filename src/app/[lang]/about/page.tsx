import AppModal from "./components/AppModal [DU]/AppModal"
import Gallery from "./components/Gallery/Gallery"
import Info from "./components/Info/Info"
import Preview from "./components/Preview/Preview"

import styles from "./page.module.css"

interface ContainterProps {
    params: {
        lang: string
    }
}

export default function Container({ params }:ContainterProps) {
    const lang = params.lang
    return (
        <div className={styles.page}>
            <AppModal/>
            <Preview lang={lang}/>
            <Gallery lang={lang}/>
            <Info lang={lang}/>
        </div>
    )
}