import { Project, Interest, SkillCategory, NowTopic, SongTrack } from '../types';

export const SONGS_DATA: SongTrack[] = [
  {
    id: 'song-1',
    title: 'Paparazzi (Dubstep)',
    artist: 'Kim',
    album: 'Single',
    genre: 'Dubstep',
    year: '2024',
    duration: '2:45',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02271b99db98cf2b320be5d6f6',
    spotifyUrl: 'https://open.spotify.com/track/5PXHWb7plr43VDkPdX4djf?si=b3c7b32a6d944723'
  },
  {
    id: 'song-2',
    title: 'Die Young',
    artist: 'LIL TEXAS',
    album: 'Die Young',
    genre: 'Hardcore',
    year: '2023',
    duration: '2:15',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026f1917a8f429cd2e25ff9673',
    spotifyUrl: 'https://open.spotify.com/track/0ya5O7wsLk1gGemufeGvrA?si=779877202c5c49cf'
  },
  {
    id: 'song-3',
    title: 'MY JEALOUSY HARDTEKK',
    artist: 'Draculaura',
    album: 'MY JEALOUSY HARDTEKK',
    genre: 'Hardtekk',
    year: '2024',
    duration: '2:10',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022bb50e684bd3ae4ba93fa0b5',
    spotifyUrl: 'https://open.spotify.com/track/6vVeTcmRlskF5ShcFyCmrN?si=d10463e83d7945b3'
  },
  {
    id: 'song-4',
    title: 'Dark Beach',
    artist: 'PASTEL GHOST',
    album: 'Abyss',
    genre: 'Dark Wave',
    year: '2015',
    duration: '3:43',
    coverUrl: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e026bbea59f1d07d69f8ca5350b',
    spotifyUrl: 'https://open.spotify.com/track/7fqjWHXf330QwnfaAWB2Dr?si=a13afb2a0b654045'
  },
  {
    id: 'song-5',
    title: 'Suffocation',
    artist: 'Crystal Castles',
    album: 'Crystal Castles (II)',
    genre: 'Electronic',
    year: '2010',
    duration: '4:02',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022acf8c820a360269715b2d6e',
    spotifyUrl: 'https://open.spotify.com/track/12oxsGACfwMozi4nK9noGQ?si=1d61f65be7cd49b2'
  },
  {
    id: 'song-6',
    title: 'Vanished',
    artist: 'Crystal Castles',
    album: 'Crystal Castles',
    genre: 'Electronic',
    year: '2008',
    duration: '4:02',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02379438a3e296d1d19bf8515f',
    spotifyUrl: 'https://open.spotify.com/track/4bQ7mjty0UVlKRalhizpGT?si=ab5fa873193f4665'
  }
];

export const HERO_DATA = {
  nameFirst: 'ANTARIP',
  nameLast: 'NANDI',
  location: 'Chennai / Siliguri, India',
  age: '18 Years Old',
  specialization: 'AI · Full-Stack Web Systems',
  avatarUrl: '/avatar-cutout.png',
  bgHeroUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCscLaIaKHKFYYnohawIk1fvObNG74L7Ff9hzq-goJgIB1ozz3l_JFaeX1TvuL5R5Wqf2XIOf8zzfAGFo9ggymxb2MVI-EJ9SrXx5QVMm8sIq0NMq_U1wHzpS0pv-qT3o-rfXOWvtfjhnqRxlrtIcwMNXr0cM3TIridX11Np9Ha7CUO1D6pn0_5THVOcsh37YjUIwxVwQ2BiPiZbAzoTk3g-EyiDFq4TkSkejeAqnBgIcwAz__Dx5-id8mia8c1ajfEKDuefpCg1nig'
};

export const ABOUT_DATA = {
  sectionLabel: '01 — ABOUT',
  bioPrimary: `I am Antarip Nandi, a developer focused on AI Systems & Agents, desktop utilities like Poppy, Sakido Student Workspace, and Minecraft modding. Currently a first-year CSE student studying in Chennai, originally from Siliguri, West Bengal, and specializing in AI/ML.`,
  bioSecondary: `I build software that balances high technical performance with clean, responsive design — from Windows desktop tools and multi-agent AI workflows to custom gameplay mods and student workspaces.`,
  skills: [
    { title: 'AI Systems & Agents', subtitle: 'Python / LLMs', tag: 'AI/ML' },
    { title: 'Sakido', subtitle: 'Student Workspace & Live Sync', tag: 'React / TS' },
    { title: 'Poppy', subtitle: 'Windows Dynamic Notch (In Dev)', tag: 'PySide6' },
    { title: 'Minecraft Modding', subtitle: '20K+ Downloads · 5 Mods', tag: 'Java' },
    { title: 'Video Editing', subtitle: 'DaVinci Resolve', tag: 'Creative' }
  ] as SkillCategory[]
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'sakido',
    title: 'SAKIDO',
    year: '2026',
    category: 'STUDENT WORKSPACE',
    description: 'A unified workspace designed to help students organize academic life without feeling overwhelmed — bringing class timetables, assignment deadlines, watch-later study videos, course notes, and live 2-way Google Calendar sync into one distraction-free focus app.',
    tags: ['REACT', 'TYPESCRIPT', 'SUPABASE', 'GOOGLE CALENDAR API', 'TAILWIND CSS'],
    longDescription: 'Sakido helps students eliminate distraction and manage their academic schedules by replacing five scattered tools with one unified workspace. Built with live 2-way Google Calendar sync, hourly timetables, and an in-app study video player.',
    features: [
      'Consolidates notes, tasks, courses, and schedules into one workspace',
      'Live 2-Way Google Calendar API synchronization for real-time schedule updates',
      'Hourly timetable view with live current-time indicator',
      'In-App video player modal for YouTube & Vimeo study videos without tab clutter',
      'Course grade average tracking, day inspector modal, and workspace themes'
    ],
    architecture: 'React 19 · TypeScript · Supabase Auth · Google Calendar v3 API · Vite',
    githubUrl: 'https://github.com/antaripnandi/Sakido',
    liveUrl: 'https://sakidoapp.vercel.app',
    previewImage: '/sakido-monitor.png',
    previewAlt: 'Sakido Student Workspace displayed on desktop monitor',
    demoType: 'sakido'
  },
  {
    id: 'poppy',
    title: 'POPPY',
    year: '2026',
    category: 'WINDOWS DESKTOP UTILITY',
    description: 'A top-bezel Dynamic Notch and productivity island for Windows 10/11 built with Python and PySide6 — putting compact media controls, synced lyrics, per-app audio mixing, file staging, clipboard history, screen time, and a voice assistant at the top of your screen.',
    tags: ['PYTHON', 'PYSIDE6', 'WIN32 API', 'OPEN SOURCE'],
    longDescription: 'Poppy is an open-source Windows desktop notch utility bringing music controls, synced lyrics, voice typing, notes, and everyday productivity tools to the top edge of your screen. Currently finalizing the Windows installer release while source and web walkthrough are live.',
    features: [
      '4-state Dynamic Notch window (Collapsed pill, Hover peek, Notification island, Expanded dashboard)',
      'Compact media player with live synced LRCLIB lyrics and per-app Windows Core Audio mixer',
      'Drag-and-drop file Shelf staging, download folder alerts, and clipboard history',
      'Screen time tracking, Pomodoro focus timer, floating notes, and voice typing / live assistant',
      '9 layout themes with Dark, Light, and Follow Windows appearance modes'
    ],
    architecture: 'Python 3.11 · PySide6 (Qt 6) · ctypes Win32 API · LRCLIB · Inno Setup',
    githubUrl: 'https://github.com/antaripnandi/poppy',
    liveUrl: 'https://poppy-omega.vercel.app',
    previewImage: '/poppy-monitor.png',
    previewAlt: 'Poppy Dynamic Notch expanded dashboard displayed on desktop monitor',
    demoType: 'poppy-preview'
  },
  {
    id: 'minecraft-mods',
    title: 'MINECRAFT MODS',
    year: '2026',
    category: 'GAME DEV · 20K+ DOWNLOADS',
    description: 'Over 20,000 combined downloads across five published Java mods on Modrinth — Bigger Ender Chest, Veinminer Crouch, F3 Advance, Barrel Extender, and Bigger Shulker Boxes.',
    tags: ['Java', 'Fabric / NeoForge', '20K+ Downloads', 'Modding'],
    longDescription: 'A suite of five gameplay, storage, and HUD mods written in Java for Minecraft Fabric and NeoForge. Built for clean vanilla balance, minimal tick overhead, and over 20,000 downloads on Modrinth.',
    features: [
      'Bigger Ender Chest (14.8K+ downloads): Expands vanilla Ender Chest storage from 27 to 54 slots',
      'Veinminer Crouch (2.4K+ downloads): Crouch + correct-tool BFS ore vein mining with safe block cap and server config (Fabric & NeoForge)',
      'F3 Advance (1.7K+ downloads): Color-coded, organized F3 debug HUD with per-line toggles and performance metrics',
      'Barrel Extender (1K+ downloads): Expands vanilla barrels from 27 to 54 slots',
      'Bigger Shulker Boxes (520+ downloads): Expands Shulker Box container storage to 54-slot double-chest capacity'
    ],
    architecture: 'Java 17/21 · Fabric API · NeoForge · Mixins & OpenGL HUD Rendering',
    modrinthUrl: 'https://modrinth.com/user/antarip',
    demoType: 'minecraft-mod'
  },
  {
    id: 'other-small-projects',
    title: 'OTHER SMALL PROJECTS',
    year: '2025–2026',
    category: 'UTILITIES & LEARNING TOOLS',
    description: 'Focused side builds including Netzwerk Trainer (a beginner German A1.1 study web app with audio & quizzes) and a multi-provider RAG Textbook Assistant.',
    tags: ['PYTHON', 'GRADIO', 'GEMINI / GROQ', 'VANILLA JS'],
    longDescription: 'Smaller standalone web and AI tools built for language study and coursework — designed to stay fast, lightweight, and free of unnecessary framework bloat.',
    subProjects: [
      {
        name: 'Netzwerk Trainer',
        year: '2026',
        stack: 'HTML5 · CSS3 · Vanilla JS · Python Audio Script',
        summary: 'Beginner German A1.1 study trainer covering basics and Chapters 1–2 of Netzwerk neu A1.1, with English explanations, normal/slow German pronunciation audio, XP tracking, and lesson quizzes.',
        githubUrl: 'https://github.com/antaripnandi/netzwerk-trainer'
      },
      {
        name: 'RAG Textbook Assistant',
        year: '2026',
        stack: 'Python · Gradio · Gemini & Groq APIs',
        summary: 'Interactive study assistant with streaming textbook Chat Q&A, structured Chapter Summaries, and auto-graded MCQ Quizzes backed by automatic multi-key Gemini and Groq LLM rotation.'
      }
    ],
    architecture: 'Vanilla JS / Static Web · Python · Gradio · Gemini & Groq Multi-Key Rotation',
    demoType: 'small-projects'
  }
];

export const NOW_DATA = {
  sectionLabel: '03 — NOW',
  learning: {
    title: 'Learning',
    items: [
      { icon: 'bolt', text: 'Advanced Agent Design', detail: 'Exploring multi-agent workflows and tool orchestration.' },
      { icon: 'desktop_windows', text: 'Desktop Systems & Qt', detail: 'Refining Win32 window masking, Core Audio routing, and layout themes in Poppy.' },
      { icon: 'palette', text: 'Blender & Video Editing', detail: '3D motion graphics and DaVinci Resolve color grading.' }
    ]
  },
  building: {
    title: 'Building',
    items: [
      { icon: 'widgets', text: 'Poppy', detail: 'Polishing the Windows Dynamic Notch layouts, audio mixer, and installer before release.' },
      { icon: 'school', text: 'Sakido', detail: 'Consolidating timetables, tasks, course notes, and live 2-way Google Calendar sync for students.' },
      { icon: 'layers', text: 'Minecraft Mods', detail: 'Maintaining five published Fabric & NeoForge mods past 20K+ downloads.' }
    ]
  }
};

export const BEYOND_DATA: Interest[] = [
  {
    id: 'chess',
    title: 'CHESS',
    description: '1500–1600 ELO rating. Strategic thinker on and off the board.',
    tag: 'CHESS',
    highlight: '1500-1600 ELO'
  },
  {
    id: 'fitness',
    title: 'FITNESS',
    description: 'Daily discipline and physical conditioning.',
    tag: 'FITNESS',
    highlight: 'Daily Discipline'
  },
  {
    id: 'gaming',
    title: 'GAMING',
    description: 'Deep systems and strategy-focused games.',
    tag: 'GAMING',
    highlight: 'Systems & RPGs'
  },
  {
    id: 'youtube',
    title: 'YOUTUBE',
    description: 'Creating high-energy gaming montages.',
    tag: 'YOUTUBE',
    highlight: '@TITANANTARIP'
  },
  {
    id: 'sports',
    title: 'SPORTS',
    description: 'Competitive play and team dynamics.',
    tag: 'SPORTS',
    highlight: 'Team Play'
  },
  {
    id: 'reading',
    title: 'READING',
    description: 'Deep dives into AI research papers.',
    tag: 'READING',
    highlight: 'AI Papers'
  }
];

export const FOOTER_DATA = {
  wordmark: 'ANTARIP',
  copyright: '© 2026 ANTARIP NANDI',
  siteLinks: [
    { name: 'About', targetId: 'about' },
    { name: 'Work', targetId: 'work' },
    { name: 'Now', targetId: 'now' },
    { name: 'Beyond', targetId: 'beyond' }
  ],
  elsewhere: [
    { name: 'GitHub', url: 'https://github.com/antaripnandi' },
    { name: 'Modrinth', url: 'https://modrinth.com/user/antarip' },
    { name: 'YouTube', url: 'https://youtube.com/@TITANANTARIP' },
    { name: 'Instagram', url: 'https://www.instagram.com/antaripbozoo/' },
    { name: 'Discord: e5g._', isDiscord: true, discordHandle: 'e5g._' }
  ],
  sayHello: [
    { name: 'Email me', url: 'mailto:bantarip4@gmail.com' },
    { name: 'Buy me a chai', url: 'https://buymeachai.in/bantarip4' }
  ]
};
