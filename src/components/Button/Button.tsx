import clsx from "clsx"
import Link from "next/link"
import { ReactNode } from "react"
import PixelBackground from "../PixelBackground/PixelBackground"

interface ButtonProps {
   className?: string
   children: ReactNode
   href?: string
   variant?: "default" | "blue" | "yellow" | "pink"
}

export function Button({ className, children, href, variant = "yellow" }: ButtonProps) {
   const classes = clsx(className, "w-160 mt-4 mx-auto b")

   if (href) {
      return (
         <Link
            href={href}
            className={clsx(
               className,
               "relative min-w-50 py-2 mt-4 mx-auto border-2 border-white text-2xl font-semibold text-white cursor-pointer delay-200 ease-in-out transition-all select-none inline-block",
            )}
            draggable={false}
         >
            <PixelBackground variant={variant}></PixelBackground>
            {children}
         </Link>
      )
   }

   return (
      <div className={classes} draggable={false}>
         {children}
      </div>
   )
}
