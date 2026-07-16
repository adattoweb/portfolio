"use client"

import styles from "./LoadScreen.module.css"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"

interface ScreenProps {
   title: string
   text?: string
   buttonText: string
}

export default function LoadScreen({ title, text, buttonText }: ScreenProps) {
   const blockRef = useRef<HTMLDivElement | null>(null)
   const contentRef = useRef<HTMLHeadingElement | null>(null)
   const buttonRef = useRef<HTMLAnchorElement | null>(null)

   useGSAP(() => {
      const tl = gsap.timeline()

      // Блок
      tl.to(blockRef.current, {
         y: 0,
         opacity: 1,
         duration: 0.6,
         ease: "power2.out",
      })
      tl.to(blockRef.current, {
         rotate: "+=90",
         duration: 0.5,
         ease: "power1.inOut",
      })
      tl.to(
         blockRef.current,
         {
            rotate: "+=90",
            duration: 0.5,
            ease: "power1.inOut",
         },
         "+=0.25",
      )

      tl.to(
         contentRef.current,
         {
            x: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
         },
         "-=1",
      )

      tl.to(
         buttonRef.current,
         {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
         },
         "-=0.25",
      )

      const rtl = gsap.timeline({
         repeat: -1,
         delay: 1,
      })
      rtl.to(blockRef.current, {
         rotate: "+=90",
         duration: 0.75,
         ease: "power3.out",
      })
      rtl.to(blockRef.current, {
         borderRadius: "50%",
         duration: 0.75,
         ease: "power3.out",
      })
      rtl.to(blockRef.current, {
         duration: 0.75,
         ease: "power3.out",
      })
      rtl.to(blockRef.current, {
         borderRadius: "0%",
         duration: 0.75,
         ease: "power3.out",
      })

      tl.add(rtl)
   })
   return (
      <section className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
         <div className="flex items-center gap-5 max-112.5:gap-3.75">
            <div
               ref={blockRef}
               className="w-17.5 h-17.5 bg-[#FEF62A] -translate-y-12.5 opacity-0 max-200:w-15 max-200:h-15 max-87.5:w-11.25 max-87.5:h-11.25"
            ></div>
            <div ref={contentRef} className="-translate-x-12.5 opacity-0">
               <h1 className="font-semibold text-4xl text-[#FEF62A] max-200:text-[30px] max-87.5:text-2xl">{title}</h1>
               {text !== undefined && <p className="font-semibold text-base text-[#FEF62A] max-200:text-sm">{text}</p>}
            </div>
         </div>
         <Link
            ref={buttonRef}
            href={ROUTES.ABOUT}
            className="w-full border-2 border-white flex justify-center items-center font-semibold text-xl mt-5 text-white py-1.25 px-0 cursor-pointer transition-[background-color,border-color] duration-200 ease-in-out select-none -translate-y-12.5 opacity-0 hover:bg-white hover:text-black! max-200:text-lg max-87.5:text-base"
         >
            {buttonText}
         </Link>
      </section>
   )
}
