import { projects } from "@/data/projects"
import galleryStyles from "@/app/[lang]/about/components/Gallery/Gallery.module.css"
import animateStyles from "@/styles/animation.module.css"
import styles from "./page.module.css"
import Image from "next/image"

interface ProjectProps {
   params: {
      id: string
      lang: "en" | "ua"
   }
}

export default function projectPage({ params }: ProjectProps) {
   const lang = params.lang

   const project = projects.find(p => p.id === params.id)

   if (!project) return <h1>Пост не знайдено</h1>

   const mid = Math.ceil(project.images.length / 2)
   const firstSlice = project.images.slice(0, mid)
   const secondSlice = project.images.slice(mid, project.images.length)
   console.log(firstSlice)
   console.log(secondSlice)
   function Project() {
      function ProjectImage({ src }: { src: string }) {
         return (
            <div className={`${galleryStyles.image__wrapper} ${animateStyles.slide} ${animateStyles.delay04}`}>
               <Image
                  className={`${galleryStyles.image} ${styles.image}`}
                  width={500}
                  height={500}
                  src={src}
                  alt={`${project?.name} image`}
                  draggable={false}
               />
            </div>
         )
      }
      return (
         <div className={`${styles.project} content`}>
            <h1 className={`${styles.header} ${animateStyles.slide} ${animateStyles.delay01}`}>{project?.name}</h1>
            <p className={`${styles.description} ${animateStyles.slide} ${animateStyles.delay02}`}>
               {project?.description[lang]}
            </p>
            <div className={`${styles.content} ${animateStyles.slide} ${animateStyles.delay03}`}>
               {project?.content[lang].map((el, index) => (
                  <p key={index} className={styles.text}>
                     {el}
                  </p>
               ))}
            </div>
            <div className={`${galleryStyles.columns} ${styles.columns}`}>
               <div className={galleryStyles.column}>
                  {firstSlice.map((el, index) => (
                     <ProjectImage key={index} src={el} />
                  ))}
               </div>
               <div className={galleryStyles.column}>
                  {secondSlice.map((el, index) => (
                     <ProjectImage key={index} src={el} />
                  ))}
               </div>
            </div>
         </div>
      )
   }

   return (
      <div className={styles.project}>
         <Project />
      </div>
   )
}
