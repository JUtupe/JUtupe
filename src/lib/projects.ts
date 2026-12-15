type Project = {
  id: string;
  title: string;
  description?: string;
  about?: string;
  link?: string;
  images: string[];
  technologies?: string[];
}

export const projects: Project[] = [
  {
    id: 'retromachine',
    title: 'Retromachine',
    link: 'https://retromachine.eu',
    about: "Retromachine solves the problem of unstructured retrospectives in agile teams. It provides a structured approach to retrospectives, allowing teams to reflect on their work, identify areas for improvement, and plan actionable steps for future sprints. The tool offers features like voting, and action item tracking.",
    images: [
      './images/retromachine/retro_main.webp',
      './images/retromachine/retro_backlog.webp',
      './images/retromachine/retro_reflection.webp',
    ],
    technologies: ['nestjs', 'React', 'Tailwind'],
  },
  {
    id: 'newbies',
    title: 'Newbies.pl',
    link: 'https://newbies.pl',
    description: 'Community of junior developers and tech enthusiasts that helps each other grow.',
    about: "Hackathons, lectures and code reviews are our main activities. We organize events both online and offline. Our goal is to create a supportive environment where beginners can learn, share knowledge, and build connections in the tech industry.",
    images: [
      './images/newbies/newbies.webp',
    ],
  },
  {
    id: 'jeteo',
    title: "Jeteo",
    link: 'https://jeteo.newbies.pl',
    description: "The jeteo portal was created to address the need to create RST CodeMeetings events and collect feedback.",
    about: "The project was created using Next.js with Tailwind CSS for the frontend, and Prisma with PostgreSQL for the backend. It features user authentication, event management, and feedback collection functionalities.",
    images: [
      './images/jeteo/jeteo_event.webp',
      './images/jeteo/jeteo_main.webp',
      './images/jeteo/jeteo_rate.webp',
      './images/jeteo/jeteo_summary.webp',
    ],
    technologies: ['Next.js', 'Tailwind', 'Prisma', 'PostgreSQL']
  },
  {
    id: 'wypozyczajka',
    title: "Wypożyczajka",
    description: 'React native app for managing car rentals.',
    about: "The app allows users to view available cars, make reservations, and manage their rentals. It features a user-friendly interface and integrates with a backend API for data management. Wypożyczajka offers functionalities such as tracking car availability, creating rental agreements, signatures, and generating invoices.",
    technologies: ['React Native', 'Expo', 'TypeScript'],
    images: [
      './images/wypozyczajka/wypozyczajka_main.webp',
      './images/wypozyczajka/wypozyczajka_form.webp',
    ]
  },
  {
    id: 'webdrive',
    title: 'Webdrive',
    link: 'https://webdrive.petryszyn.dev',
    description: 'A co-op road trip for up to eight players, right in your browser.',
    about: "Share an invite code, meet your friends at the workshop and put an old car back together. Pack fuel and supplies before you head out. The road takes you through procedurally generated grasslands, forests and snowy taiga.",
    images: [
      './images/webdrive/webdrive_lobby.webp',
      './images/webdrive/webdrive_workshop.webp',
      './images/webdrive/webdrive_forest.webp',
      './images/webdrive/webdrive_steppe.webp',
      './images/webdrive/webdrive_taiga.webp',
    ],
    technologies: ['React', 'Three.js', 'Rapier', 'Colyseus'],
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    link: 'https://play.google.com/store/search?q=pub%3Apetryszyn.dev&c=apps',
    description: 'Android games and apps by petryszyn.dev.',
    about: "The collection ranges from quick puzzles like Water Sort and Sudoku to simulations where you run a café, tend a farm or drive a steam train. Guitar Buddy helps you practise guitar at your own pace.",
    images: [
      './images/mobile/mobile_watersort.webp',
      './images/mobile/mobile_sudoku.webp',
      './images/mobile/mobile_coffee.webp',
      './images/mobile/mobile_train.webp',
      './images/mobile/mobile_guitar-buddy.webp',
      './images/mobile/mobile_fishing.webp',
      './images/mobile/mobile_farm.webp',
      './images/mobile/mobile_mahjong.webp',
      './images/mobile/mobile_oncoming.webp',
      './images/mobile/mobile_nonogram.webp',
      './images/mobile/mobile_tower.webp',
      './images/mobile/mobile_garagelock.webp',
      './images/mobile/mobile_timber.webp',
      './images/mobile/mobile_chibistreet.webp',
    ],
  },
  {
    id: 'theholyslop',
    title: 'TheHolySlop',
    link: 'https://theholyslop.com/',
    description: 'A studio for making short 3D films about everyday life in Poland.',
    about: "Each film starts with a one-sentence idea. AI agents draft the script, cast the characters and direct the scenes. I can preview the result in the browser, leave notes on the timeline and adjust voices or camera angles before publishing to TikTok and YouTube.",
    images: [
      './images/theholyslop/cover.webp',
      './images/theholyslop/studio.webp',
      './images/theholyslop/timeline.webp',
      './images/theholyslop/locations.webp',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'Remotion'],
  },
  {
    id: 'krasnalgo',
    title: 'Krasnal GO',
    link: 'https://krasnalgo.eu/en/',
    description: 'A treasure hunt through Wrocław for the city’s bronze gnomes.',
    about: "Follow the map and get within 15 metres of a statue to add it to your collection. You can save a photo of each find, unlock achievements and track your progress across the city’s districts. In Territory mode, teams compete for control of the map.",
    images: [
      './images/krasnalgo/map.webp',
      './images/krasnalgo/catch.webp',
      './images/krasnalgo/collection.webp',
      './images/krasnalgo/details.webp',
      './images/krasnalgo/achievements.webp',
      './images/krasnalgo/profile.webp',
    ],
    technologies: ['React Native', 'Expo', 'TypeScript'],
  }
]
