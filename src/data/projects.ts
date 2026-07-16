interface Description {
   ua: string
   en: string
}

interface Content {
   ua: string[]
   en: string[]
}

interface Project {
   id: string
   name: string
   description: Description
   preview: string
   content: Content
   images: string[]
}

export const projects: Project[] = [
   {
      id: "poemus",
      name: "Poemus",
      description: {
         en: "a web project for studying poems",
         ua: "веб проєкт для вивчення віршів",
      },
      preview: "/poemus.png",
      content: {
         en: [
            "POEMUS is a project created by Ukrainian developer adattoweb with the goal of making poem memorization easier and more effective.",
            "The application transforms the process of learning poetry into an interactive experience, helping users not only remember lines faster but also retain them for longer.",
            "By entering any poem and selecting a preferred training mode, users can practice in a way that suits their style—whether by reconstructing the text line by line, arranging sentences like a puzzle, or working word by word.",
            "Optional features such as hints, timers, and the ability to start from a specific line provide additional flexibility.",
            "A built-in history page allows learners to revisit previously studied poems and track their progress.",
            "With POEMUS, memorizing poetry becomes engaging, structured, and enjoyable.",
         ],
         ua: [
            "POEMUS — це проєкт, створений українським розробником adattoweb, з метою зробити запам’ятовування віршів простішим та ефективнішим.",
            "Додаток перетворює процес вивчення поезії на інтерактивний досвід, допомагаючи користувачам не лише швидше запам’ятовувати рядки, а й краще утримувати їх у пам’яті.",
            "Вводячи будь-який вірш і обираючи зручний режим тренування, користувачі можуть практикуватися у власному стилі — від відтворення тексту рядок за рядком до складання його як пазлу чи роботи з окремими словами.",
            "Додаткові можливості, такі як підказки, таймери та вибір рядка, з якого почати, надають більше гнучкості.",
            "Вбудована сторінка історії дозволяє користувачам повертатися до раніше вивчених віршів і відстежувати свій прогрес.",
            "З POEMUS вивчення поезії стає захопливим, структурованим і приємним процесом.",
         ],
      },
      images: ["/poemus.png", "/poemus-1.png", "/poemus-2.png", "/poemus-3.png"],
   },
   {
      id: "bloodcraft",
      name: "Bloodcraft",
      description: {
         en: "website for a Minecraft server",
         ua: "вебсайт для майнкрафт серверу",
      },
      preview: "/bloodcraft.jpg",
      content: {
         en: [
            "BloodCraft is the official website for the Minecraft server BloodCraft, designed to give players quick access to all essential server information and resources in one place.",
            "Developed on the WordPress platform, the site features key pages including Home, Rules, News, Events, and Gallery, each tailored to serve the community.",
            "The layout is clean and intuitive, allowing visitors to easily explore different sections and locate the content they need without hassle.",
            "Additional features such as interactive elements, embedded media, and helpful links enhance the overall browsing experience.",
            "All pages are fully mobile-friendly, ensuring smooth viewing and usability on smartphones and tablets.",
            "BloodCraft website serves as a central hub for players to stay updated on server news, participate in events, and engage with the community.",
         ],
         ua: [
            "BloodCraft — це офіційний сайт для Minecraft сервера BloodCraft, створений для того, щоб гравці швидко отримували доступ до всієї необхідної інформації та ресурсів.",
            "Сайт побудований на платформі WordPress і містить ключові сторінки: Головна, Правила, Новини, Івенти та Галерея, кожна з яких адаптована для спільноти.",
            "Макет сайту чистий та інтуїтивний, що дозволяє відвідувачам легко переходити між розділами та швидко знаходити потрібний контент.",
            "Додаткові функції, такі як інтерактивні елементи, вбудовані медіа та корисні посилання, покращують загальний досвід користувача.",
            "Усі сторінки повністю адаптовані під мобільні пристрої, забезпечуючи комфортний перегляд на смартфонах та планшетах.",
            "Сайт BloodCraft є центральним хабом для гравців, де можна дізнаватися новини сервера, брати участь в івентах та взаємодіяти зі спільнотою.",
         ],
      },
      images: ["/bloodcraft.jpg", "/bloodcraft-3.png", "/bloodcraft-2.png", "/bloodcraft-1.png"],
   },
   {
      id: "terrarium",
      name: "Terrarium",
      description: {
         en: "website for a Minecraft server",
         ua: "вебсайт для майнкрафт серверу",
      },
      preview: "/terrarium.jpg",
      content: {
         en: [
            "Terrarium is a website for the Minecraft server Terrarium Worlds, created to provide players with all the necessary information and resources in one place.",
            "Built on the WordPress platform, the site features several main pages, including Home, Rules, Shop, About the Project, and Wiki.",
            "The website offers an organized layout that makes it easy for visitors to navigate between sections and quickly find the content they need.",
            "Optional features such as interactive elements, embedded guides, and quick links enhance the user experience.",
            "Terrarium Worlds website combines functionality and aesthetics, making it a central hub for the server community.",
            "All pages are fully responsive, ensuring smooth access and readability on mobile devices and tablets.",
         ],
         ua: [
            "Terrarium — це сайт для Minecraft сервера Terrarium Worlds, створений для того, щоб гравці мали всю необхідну інформацію та ресурси в одному місці.",
            "Сайт побудований на платформі WordPress і містить декілька основних сторінок: Головна, Правила, Магазин, Про проєкт та Вікі.",
            "Організоване оформлення дозволяє відвідувачам легко переміщатися між розділами та швидко знаходити потрібний контент.",
            "Додаткові функції, такі як інтерактивні елементи, вбудовані гайди та швидкі посилання, покращують користувацький досвід.",
            "Сайт Terrarium Worlds поєднує функціональність та естетику, стаючи центральним хабом для спільноти сервера.",
            "Усі сторінки повністю адаптовані під мобільні пристрої, що забезпечує комфортний перегляд на смартфонах та планшетах.",
         ],
      },
      images: [
         "/terrarium-1.png",
         "/terrarium-2.png",
         "/terrarium-4.png",
         "/terrarium-5.png",
         "/terrarium-6.png",
         "/terrarium-3.png",
      ],
   },
   {
      id: "magma",
      name: "Magma",
      description: {
         en: "time tracking web project",
         ua: "веб проєкт для відстежування часу",
      },
      preview: "/magma.png",
      content: {
         en: [
            "Magma is a web application designed to help you track and plan your time in detail. Its main advantage is reliability and security, as all your data is stored locally in your browser cache. You can fully customize the application to your preferences, switching between light and dark themes, changing the background image, and creating a workspace that feels personal and comfortable.",
            "Magma allows you to create trackers to monitor how you spend your time, view charts to analyze your personal time usage, and track both positive and negative habits to improve your routine. The convenient calendar helps you plan your days efficiently, and customizable settings let you choose your preferred language or theme to stay comfortable while using the application.",
            "The project is built with modern web technologies, including React for creating an interactive and responsive user interface and React Router for smooth and dynamic page navigation. Magma makes time management engaging, structured, and fully under your control.",
         ],
         ua: [
            "Magma — це веб-додаток, створений для того, щоб допомогти вам детально відстежувати та планувати свій час. Головна перевага Magma — надійність і безпека, оскільки всі ваші дані зберігаються локально у кеші браузера. Ви можете повністю налаштувати додаток під свої вподобання, змінюючи тему на світлу або темну, змінюючи фонове зображення та створюючи робочий простір, який відчувається персональним і зручним.",
            "Magma дозволяє створювати трекери для відстеження вашого часу, переглядати діаграми для аналізу власного використання часу та відстежувати як позитивні, так і негативні звички для покращення вашого режиму. Зручний календар допомагає ефективно планувати дні, а налаштування дозволяють обирати бажану мову або тему, щоб користування додатком було комфортним.",
            "Проєкт побудований із використанням сучасних веб-технологій, включаючи React для створення інтерактивного та адаптивного інтерфейсу користувача та React Router для плавної і динамічної навігації між сторінками. Magma робить управління часом захопливим, структурованим та повністю під вашим контролем.",
         ],
      },
      images: ["/magma-1.png", "/magma-3.png", "/magma-4.png", "/magma.png", "/magma-2.png"],
   },
   {
      id: "neoword",
      name: "Neoword",
      description: {
         en: "web-dictionary",
         ua: "веб-словник",
      },
      preview: "/neoword.png",
      content: {
         en: [
            "Neoword is a lightweight alternative to a traditional dictionary. It allows users to create their own dictionaries and add words to them.",
            "For practice, Neoword provides flashcards that let you select which words you remember and which you do not, making learning more interactive and effective.",
            "Users can also personalize their experience by choosing an accent color, making the application more comfortable and visually appealing.",
         ],
         ua: [
            "Neoword — це легка альтернатива традиційному словнику. Він дозволяє користувачам створювати власні словники та додавати в них слова.",
            "Для практики Neoword пропонує картки, які дозволяють вибирати, які слова ви пам’ятаєте, а які ні, роблячи навчання більш інтерактивним та ефективним.",
            "Користувачі також можуть персоналізувати свій досвід, обираючи акцентний колір, що робить додаток більш комфортним та привабливим візуально.",
         ],
      },
      images: ["/neoword.png", "/neoword-4.png", "/neoword-3.png", "/neoword-2.png", "/neoword-1.png"],
   },
]
