"use client"

import styles from "./LoadScreen.module.css"
import Link from "next/link"
import { APP, ROUTES } from "@/constants/constants"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"

export default function LoadScreen(){
    const blockRef = useRef<HTMLDivElement | null>(null)
    const nameRef = useRef<HTMLHeadingElement | null>(null)
    const buttonRef = useRef<HTMLAnchorElement | null>(null)

    useGSAP(() => {
        const tl = gsap.timeline();
    
        // Блок
        tl.from(blockRef.current, {
            y: -50,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
        })
        tl.to(blockRef.current, {
            rotate: "+=90",
            duration: 0.5,
            ease: "power1.inOut",
        })
        tl.to(blockRef.current, {
            rotate: "+=90",
            duration: 0.5,
            ease: "power1.inOut",
        }, "+=0.25")
    
        tl.from(nameRef.current, {
            x: -50,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
        }, "-=1")
    
        tl.from(buttonRef.current, {
            y: -50,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
        }, "-=0.2");

        const rtl = gsap.timeline({
            repeat: -1,
            delay: 0.8,
        });
        rtl.to(blockRef.current, {
            rotate: "+=90",
            duration: 0.75,
            ease: "power3.out",
        });
        rtl.to(blockRef.current, {
            borderRadius: "50%",
            duration: 0.75,
            ease: "power3.out",
        });
        rtl.to(blockRef.current, {
            duration: 0.75,
            ease: "power3.out",
        });
        rtl.to(blockRef.current, {
            borderRadius: "0%",
            duration: 0.75,
            ease: "power3.out",
        });

        tl.add(rtl)
    });
    return (
        <section className={styles.screen}>
            <div className={styles.header}>
                <div ref={blockRef} className={styles.block}></div>
                <h1 ref={nameRef} className={styles.name}>{APP.NAME}</h1>
            </div>
            <Link ref={buttonRef} href={ROUTES.ABOUT} className={styles.button}>Enter</Link>
        </section>
    )
}