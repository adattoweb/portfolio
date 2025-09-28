import posts from "../../../data/posts.json"
import galleryStyles from "@/app/about/components/Gallery/Gallery.module.css"
import animateStyles from "@/styles/animation.module.css"
import styles from "./page.module.css"
import Image from "next/image"

import { cookies } from "next/headers"

export default async function PostPage({ params }: { params: { id: string } }) {
  const cookieStore = await cookies()
  const lang = cookieStore.get('lang')?.value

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
        <div className={`${galleryStyles.image__wrapper} ${animateStyles.slide} ${animateStyles.delay04}`}>
          <Image className={`${galleryStyles.image} ${styles.image}`} width={500} height={500} src={src} alt={`${post?.name} image`} draggable={false} />
        </div>
      )
    }
    return (
      <div className={`${styles.project} content`}>
        <h1 className={`${styles.header} ${animateStyles.slide} ${animateStyles.delay01}`}>{post?.name}</h1>
        <p className={`${styles.description} ${animateStyles.slide} ${animateStyles.delay02}`}>{lang === "en" ? post?.description : post?.descriptionua}</p>
        <div className={`${styles.content} ${animateStyles.slide} ${animateStyles.delay03}`}>
          {lang === "en" ? post?.content.map((el, index) => <p key={index} className={styles.text}>{el}</p>) : post?.contentua.map((el, index) => <p key={index} className={styles.text}>{el}</p>)}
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