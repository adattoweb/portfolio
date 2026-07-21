interface Project {
   id: string
   name: string
   preview: string
   images: string[]
}

export const projects: Project[] = [
   {
      id: "poemus",
      name: "Poemus",
      preview: "/images/projects/poemus-0.png",
      images: [
         "/images/projects/poemus-0.png",
         "/images/projects/poemus-1.png",
         "/images/projects/poemus-2.png",
         "/images/projects/poemus-3.png",
      ],
   },
   {
      id: "bloodcraft",
      name: "Bloodcraft",
      preview: "/images/projects/bloodcraft-0.jpg",
      images: [
         "/images/projects/bloodcraft-0.jpg",
         "/images/projects/bloodcraft-3.png",
         "/images/projects/bloodcraft-2.png",
         "/images/projects/bloodcraft-1.png",
      ],
   },
   {
      id: "terrarium",
      name: "Terrarium",
      preview: "/images/projects/terrarium-0.jpg",
      images: [
         "/images/projects/terrarium-1.png",
         "/images/projects/terrarium-2.png",
         "/images/projects/terrarium-4.png",
         "/images/projects/terrarium-5.png",
         "/images/projects/terrarium-6.png",
         "/images/projects/terrarium-3.png",
      ],
   },
   {
      id: "magma",
      name: "Magma",
      preview: "/images/projects/magma-0.png",
      images: [
         "/images/projects/magma-1.png",
         "/images/projects/magma-3.png",
         "/images/projects/magma-4.png",
         "/images/projects/magma-0.png",
         "/images/projects/magma-2.png",
      ],
   },
   {
      id: "neoword",
      name: "Neoword",
      preview: "/images/projects/neoword-0.png",
      images: [
         "/images/projects/neoword-0.png",
         "/images/projects/neoword-4.png",
         "/images/projects/neoword-3.png",
         "/images/projects/neoword-2.png",
         "/images/projects/neoword-1.png",
      ],
   },
]
