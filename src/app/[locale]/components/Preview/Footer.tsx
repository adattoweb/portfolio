"use client"

import { WithClassName } from "@/types/global.types"
import { RevealText } from "@/ui/RevealText"
import clsx from "clsx"
import { useTranslations } from "next-intl"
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

export function Footer() {
   const t = useTranslations("main")
   return (
      <footer className="flex w-full border-t border-[#888888] playfair-display text-2xl font-medium text-[#d8d8d8] py-8 justify-between relative">
         <FooterBar>
            <FooterLink href="/terminal" text={t("footer.version")} />
         </FooterBar>
         <FooterBar className="absolute left-1/2 -translate-x-1/2">
            <FooterLink href="/terminal" text={t("footer.linkedin")} />
            <FooterLink href="/terminal" text={t("footer.github")} />
         </FooterBar>
         <FooterBar>
            <FooterLink href="/terminal" text={t("footer.info")} />
            <FooterLink href="/terminal" text={t("footer.contact")} />
         </FooterBar>
      </footer>
   )
}
