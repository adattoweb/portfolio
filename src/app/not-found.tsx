import { ROUTES } from "@/constants/constants"
import loadStyles from "./components/LoadScreen/LoadScreen.module.css"
import Link from "next/link"

export default function NotFound(){
    return (
        <div className={loadStyles.screen}>
                <div className={loadStyles.header}>
                    <div className={loadStyles.block}></div>
                    <div>
                        <h1 className={loadStyles.name}>404</h1>
                        <p className={loadStyles.text}>This page could not be found.</p>
                    </div>
                </div>
                <Link className={loadStyles.button} href={ROUTES.ABOUT}>Return to about page</Link>
        </div>
    )
}