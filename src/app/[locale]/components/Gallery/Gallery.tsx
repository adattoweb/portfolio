"use client"

import styles from "./Gallery.module.css"
import { motion } from "framer-motion"
import { Link } from "@/i18n/navigation"
import Image from "next/image"
import { projects } from "@/data/projects"
import { ROUTES } from "@/constants/routes"
import { useTranslations } from "next-intl"

interface ItemProps {
   id: string
   name: string
   src: string
}

export default function Gallery() {
   const t = useTranslations("main")
   const g = useTranslations("general")
   const mid = Math.ceil(projects.length / 2)
   const firstSlice = projects.slice(0, mid)
   const secondSlice = projects.slice(mid, projects.length)
   function GalleryItem({ id, name, src }: ItemProps) {
      return (
         <motion.div
            initial={{ translateY: 100, opacity: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 15, ease: "easeInOut", delay: 0.2 }}
            whileInView={{ translateY: 0, opacity: 1 }}
            viewport={{ once: true }}
         >
            <Link href={`/${ROUTES.POSTS.BYID(id)}`} className={styles.item} draggable={false}>
               <motion.div
                  className={styles.image__wrapper}
                  whileHover={{ scale: 0.95 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 15, ease: "easeInOut" }}
               >
                  <Image
                     className={styles.image}
                     width={500}
                     height={500}
                     src={src}
                     alt={`${name} ${g("image")}`}
                     draggable={false}
                  />
               </motion.div>
               <p className={styles.item__name}>{name}</p>
            </Link>
         </motion.div>
      )
   }
   return (
      <div className={styles.gallery} id="gallery">
         <motion.div
            className={styles.headers}
            initial={{ translateY: 100, opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileInView={{ translateY: 0, opacity: 1 }}
            viewport={{ once: true }}
         >
            <h2 className={styles.header}>{t("gallery.headerFirst")}</h2>
            <h2 className={styles.header}>{t("gallery.headerSecond")}</h2>
         </motion.div>
         <div className={styles.columns}>
            <div className={styles.column}>
               {firstSlice.map(el => (
                  <GalleryItem key={el.id} id={el.id} name={el.name} src={el.preview} />
               ))}
            </div>
            <div className={styles.column}>
               {secondSlice.map(el => (
                  <GalleryItem key={el.id} id={el.id} name={el.name} src={el.preview} />
               ))}
            </div>
         </div>
      </div>
   )
}
