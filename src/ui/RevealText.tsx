"use client"

import { useRef } from "react"
import gsap from "gsap"
import { WithClassName } from "@/types/global.types"

interface RevealTextProps extends WithClassName {
   text: string
   stagger?: number
}

export function RevealText({ text, className = "", stagger = 0.03 }: RevealTextProps) {
   const topRef = useRef<HTMLSpanElement>(null)
   const bottomRef = useRef<HTMLSpanElement>(null)
   const tlRef = useRef<gsap.core.Timeline | null>(null)

   const chars = text.split("")

   const handleEnter = () => {
      tlRef.current?.kill()
      const topChars = topRef.current?.children
      const bottomChars = bottomRef.current?.children
      if (!topChars || !bottomChars) return

      tlRef.current = gsap.timeline()

      tlRef.current.to(
         topChars,
         {
            yPercent: -100,
            duration: 0.5,
            ease: "power3.inOut",
            stagger,
         },
         0,
      )

      tlRef.current.to(
         bottomChars,
         {
            yPercent: -100,
            duration: 0.5,
            ease: "power3.inOut",
            stagger,
         },
         0,
      )
   }

   const handleLeave = () => {
      tlRef.current?.kill()
      const topChars = topRef.current?.children
      const bottomChars = bottomRef.current?.children
      if (!topChars || !bottomChars) return

      tlRef.current = gsap
         .timeline()
         .to(
            topChars,
            {
               yPercent: 0,
               duration: 0.5,
               ease: "power3.inOut",
               stagger,
            },
            0,
         )
         .to(
            bottomChars,
            {
               yPercent: 0,
               duration: 0.5,
               ease: "power3.inOut",
               stagger,
            },
            0,
         )
   }

   return (
      <span
         onMouseEnter={handleEnter}
         onMouseLeave={handleLeave}
         className={`relative inline-block overflow-hidden leading-none align-top ${className}`}
      >
         <span className="invisible whitespace-pre">{text}</span>
         <span ref={topRef} className="absolute inset-0 flex whitespace-pre" aria-hidden="true">
            {chars.map((char, i) => (
               <span key={`top-${i}`} className="inline-block">
                  {char === " " ? "\u00A0" : char}
               </span>
            ))}
         </span>
         <span ref={bottomRef} className="absolute inset-0 flex whitespace-pre translate-y-full">
            {chars.map((char, i) => (
               <span key={`bottom-${i}`} className="inline-block">
                  {char === " " ? "\u00A0" : char}
               </span>
            ))}
         </span>
      </span>
   )
}
