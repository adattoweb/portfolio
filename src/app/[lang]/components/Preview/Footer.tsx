"use client"

import { useTranslation } from "react-i18next"
import { useLng } from "@/hooks/useLng"
import { WithClassName } from "@/types/global.types"
import { RevealText } from "@/ui/RevealText"
import clsx from "clsx"
import Link, { LinkProps } from "next/link"
import { PropsWithChildren } from "react"

interface FooterLinkProps extends LinkProps {
   text: string
}

function FooterLink({ href, text }: FooterLinkProps) {
   return (
      <Link href={href} className="align-middle">
         <RevealText text={text} />
      </Link>
   )
}

function FooterBar({ className, children }: PropsWithChildren<WithClassName>) {
   return <div className={clsx(className, "flex gap-8")}>{children}</div>
}

export function PreviewFooter() {
   const lng = useLng()
   const { t } = useTranslation(lng)
   return (
      <footer className="flex w-full border-t border-[#888888] playfair-display text-3xl py-8 justify-between relative">
         <FooterBar>
            <FooterLink href="/terminal" text="V 1.0" />
         </FooterBar>
         <FooterBar className="absolute left-1/2 -translate-x-1/2">
            <FooterLink href="/terminal" text={t("terminal")} />
         </FooterBar>
         <FooterBar>
            <FooterLink href="/terminal" text="TERMINAL" />
         </FooterBar>
      </footer>
   )
}
