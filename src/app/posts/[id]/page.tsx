"use client"

import posts from "../../../data/posts.json"
import galleryStyles from "@/app/about/components/Gallery/Gallery.module.css"
import animateStyles from "@/styles/animation.module.css"
import styles from "./page.module.css"

import { motion } from "framer-motion"
import Image from "next/image"

export default function PostPage({ params }: { params: { id: string } }) {
  const isEn = localStorage.getItem("adattoweb-lang") === "en"
  const post = posts.find(p => p.id === params.id)

  if (!post) return <h1>Пост не знайдено</h1>

  const mid = Math.ceil(post.images.length / 2)
  const firstSlice = post.images.slice(0, mid)
  const secondSlice = post.images.slice(mid, post.images.length)
  console.log(firstSlice)
  console.log(secondSlice)
  function Project(){
    function ProjectImage({ src }:{src: string}){
      return (
        <motion.div className={galleryStyles.image__wrapper} whileHover={{ scale: 0.95 }} transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 15, ease: "easeInOut" }} initial={{translateY: 100, opacity: 0}} whileInView={{translateY: 0, opacity: 1}} viewport={{once: true}}>
          <Image className={galleryStyles.image} width={500} height={500} src={src} alt={`${post?.name} image`} draggable={false} />
        </motion.div>
      )
    }
    return (
      <div className={`${styles.project} content`}>
        <h1 className={`${styles.header} ${animateStyles.slide} ${animateStyles.delay01}`}>{post?.name}</h1>
        <p className={`${styles.description} ${animateStyles.slide} ${animateStyles.delay02}`}>{isEn ? post?.description : post?.descriptionua}</p>
        <div className={`${styles.content} ${animateStyles.slide} ${animateStyles.delay03}`}>
          {isEn ? post?.content.map((el, index) => <p key={index} className={styles.text}>{el}</p>) : post?.contentua.map((el, index) => <p key={index} className={styles.text}>{el}</p>)}
        </div>
        <div className={`${galleryStyles.columns} ${styles.columns}`}>
                <div className={galleryStyles.column}>
                    {firstSlice.map((el, index) => <ProjectImage key={index} src={el}/>)}
                </div>
                <div className={galleryStyles.column}>
                    {secondSlice.map((el, index) => <ProjectImage key={index} src={el}/>)}
                </div>
            </div>
      </div>
    )
  }

  return (
    <div className={styles.post}>
      <Project/>
    </div>
  )
}