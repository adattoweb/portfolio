import "./globals.css"
import LoadScreen from "@/components/LoadScreen/LoadScreen"

export default async function NotFound() {
   return <LoadScreen title="404" text="This page could not be found" buttonText="Return to main page" />
}
