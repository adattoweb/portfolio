"use client"

import DarkVeil from "@/components/DarkVeil/DarkVeil"
import Beams from "@/components/Beams/Beams"
import Grainient from "@/components/Grainient"
import Silk from "@/components/Silk"
import GradientText from "@/components/GradientText"
import { PreviewFooter } from "./Footer"
import { APP } from "@/constants/app"

export default function Preview() {
   return (
      <div className="h-[calc(100vh-75px)]">
         <div className="absolute top-0 left-0 w-screen h-screen">
            {/* <DarkVeil
               hueShift={210}
               noiseIntensity={0}
               scanlineIntensity={0}
               speed={1}
               scanlineFrequency={0}
               warpAmount={0}
            /> */}
            {/* <Beams
               beamWidth={2}
               beamHeight={30}
               beamNumber={20}
               lightColor="
#ff0000"
               speed={2}
               noiseIntensity={0.9}
               scale={0.2}
               rotation={30}
            /> */}
            {/* <Grainient
               color1="#202024"
               color2="#3e3e42"
               color3="#16161a"
               timeSpeed={1}
               colorBalance={0}
               warpStrength={1}
               warpFrequency={5}
               warpSpeed={2}
               warpAmplitude={50}
               blendAngle={0}
               blendSoftness={0.05}
               rotationAmount={500}
               noiseScale={2}
               grainAmount={0.1}
               grainScale={2}
               grainAnimated={false}
               contrast={1.5}
               gamma={1}
               saturation={1}
               centerX={0}
               centerY={0}
               zoom={0.9}
            /> */}
            {/* <Silk speed={5} scale={1} color="#303136" noiseIntensity={1.5} rotation={0} /> */}
            <div className="absolute inset-0 flex flex-col justify-end items-center px-20">
               <GradientText
                  colors={["#fef62a", "#ff8b00"]}
                  animationSpeed={3}
                  showBorder={false}
                  className="text-[10vw] font-normal mb-8 playfair-display cursor-default select-none"
               >
                  {APP.NAME}
               </GradientText>
               <PreviewFooter />
            </div>
         </div>
      </div>
   )
}
