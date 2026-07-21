import { APP } from "@/constants/app"
import Gallery from "./components/Gallery/Gallery"
import Info from "./components/Info/Info"
import LoadScreen from "@/components/LoadScreen/LoadScreen"
import Preview from "./components/Preview/Preview"

export default function Page() {
   return (
      <div className="w-full flex flex-col">
         <LoadScreen title={APP.NAME} buttonText="Enter" />
         <Preview />
         <Gallery />
         <Info />
      </div>
   )
}
