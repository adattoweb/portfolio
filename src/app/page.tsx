"use client"

import { APP } from "@/constants/app"
import LoadScreen from "@/app/components/LoadScreen/LoadScreen"

export default function Home() {
   return (
      <div className="w-full flex flex-col">
         <LoadScreen title={APP.NAME} buttonText={"Enter"} />
      </div>
   )
}
