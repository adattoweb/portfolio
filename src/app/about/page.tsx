import AppModal from "./components/AppModal/AppModal"
import Gallery from "./components/Gallery/Gallery"
import Info from "./components/Info/Info"
import Preview from "./components/Preview/Preview"

import styles from "./page.module.css"

export default function Container() {
    return (
        <div className={styles.page}>
            <AppModal/>
            <Preview />
            <Gallery />
            <Info />
        </div>
    )
}