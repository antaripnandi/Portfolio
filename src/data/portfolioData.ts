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
    audioUrl: 'https://p.scdn.co/mp3-preview/340f6a7c643c6378c750a89c89e37c2bbaad0182',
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
    audioUrl: 'https://p.scdn.co/mp3-preview/14aae8c2262bd221478ff50c44cad7309b04c3f9',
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
    audioUrl: 'https://p.scdn.co/mp3-preview/d16b02f6020ecc6e659ff33cbbe257701fabbfa4',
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
    audioUrl: 'https://p.scdn.co/mp3-preview/5356006efe8ed0b582c6f5b585a89df4736d4027',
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
    audioUrl: 'https://p.scdn.co/mp3-preview/1fbe9f7159bf38c51d50eff1248ef27d4e4c84d5',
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
    audioUrl: 'https://p.scdn.co/mp3-preview/4bcaf79fc5be2fbe1052843952c9010cbd76b870',
    spotifyUrl: 'https://open.spotify.com/track/4bQ7mjty0UVlKRalhizpGT?si=ab5fa873193f4665'
  },
  {
    id: 'song-7',
    title: 'Flawlëss (feat. Lil Uzi Vert)',
    artist: 'Yeat, Lil Uzi Vert',
    album: 'Lyfë',
    genre: 'Hip-Hop',
    year: '2022',
    duration: '2:56',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028373f87eba4f2880e92fb962',
    audioUrl: 'https://p.scdn.co/mp3-preview/063267277b7a71dc500bc181b043be92c858343c',
    spotifyUrl: 'https://open.spotify.com/track/1a019wP7IdYLexwbmfZPm3?si=6423cb646c4b47c9'
  },
  {
    id: 'song-8',
    title: 'Another One',
    artist: 'Mac DeMarco',
    album: 'Another One',
    genre: 'Indie',
    year: '2015',
    duration: '2:41',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0263bb237154c47c65da7f63c2',
    audioUrl: 'https://p.scdn.co/mp3-preview/76283107eaa9db6421d5669d364c7e195e725a44',
    spotifyUrl: 'https://open.spotify.com/track/7wISgI6yLo3FN2a1sxR2Zg?si=a14b6d59163d4a3e'
  },
  {
    id: 'song-9',
    title: 'Bad Apple!!',
    artist: 'nomico',
    album: 'Touhou',
    genre: 'Electronic',
    year: '2007',
    duration: '5:20',
    coverUrl: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e023e92ab38ddf385e28c9ca921',
    audioUrl: 'https://p.scdn.co/mp3-preview/b6c79513c615d7475c45516f7fd85f0854970ce1',
    spotifyUrl: 'https://open.spotify.com/track/3aRBTh87DIz8QEOyQsPjqp?si=fd9ebe37ef394f63'
  },
  {
    id: 'song-10',
    title: 'love potions X vacation bible school',
    artist: 'erpek, kaan.eu, Helyosv',
    album: 'Single',
    genre: 'Mashup',
    year: '2024',
    duration: '4:24',
    coverUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029425a411523b66604fd3dc30',
    audioUrl: 'https://p.scdn.co/mp3-preview/b6ff37433f9ac574380b32f9251712495a3940f8',
    spotifyUrl: 'https://open.spotify.com/track/7w7WjGJul25SEPNb7sRk7R?si=4c029ef18fb84ab6'
  }
];

export const HERO_DATA = {
  nameFirst: 'ANTARIP',
  nameLast: 'NANDI',
  location: 'Chennai / Siliguri, India',
  age: '18 Years Old',
  specialization: 'AI · Full-Stack Web Systems',
  avatarUrl: '/avatar-cutout.webp',
  bgHeroUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCscLaIaKHKFYYnohawIk1fvObNG74L7Ff9hzq-goJgIB1ozz3l_JFaeX1TvuL5R5Wqf2XIOf8zzfAGFo9ggymxb2MVI-EJ9SrXx5QVMm8sIq0NMq_U1wHzpS0pv-qT3o-rfXOWvtfjhnqRxlrtIcwMNXr0cM3TIridX11Np9Ha7CUO1D6pn0_5THVOcsh37YjUIwxVwQ2BiPiZbAzoTk3g-EyiDFq4TkSkejeAqnBgIcwAz__Dx5-id8mia8c1ajfEKDuefpCg1nig'
};

export const ABOUT_DATA = {
  sectionLabel: '01 — ABOUT',
  bioPrimary: `I’m Antarip Nandi, a first-year CSE student specializing in AI/ML in Chennai, originally from Siliguri, West Bengal. I build AI agents, Minecraft mods, the Sakido student workspace and Windows utilities like Poppy and Arcis.`,
  bioSecondary: `I build software that balances high technical performance with clean, responsive design — from Windows desktop tools and multi-agent AI workflows to custom gameplay mods and student workspaces.`,
  skills: [
    { title: 'AI Systems & Agents', subtitle: 'Python / LLMs', tag: 'AI/ML' },
    { title: 'Sakido', subtitle: 'Student Workspace & Live Sync', tag: 'React / TS' },
    { title: 'Poppy', subtitle: 'Windows Dynamic Notch (In Dev)', tag: 'PySide6' },
    { title: 'Arcis', subtitle: 'Windows 11 Radial Launcher', tag: 'Rust / Win32' },
    { title: 'Minecraft Modding', subtitle: '7 Mods · Modrinth & CurseForge', tag: 'Java' },
    { title: 'Video Editing', subtitle: 'DaVinci Resolve', tag: 'Creative' }
  ] as SkillCategory[]
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'sakido',
    title: 'SAKIDO',
    year: '2026',
    category: 'STUDENT WORKSPACE',
    description: 'A unified workspace designed to help students organize academic life without feeling overwhelmed — bringing class timetables, assignment deadlines, watch-later study videos, course notes, flashcards, and live 2-way Google Calendar sync into one distraction-free focus app.',
    tags: ['REACT 19', 'TYPESCRIPT', 'SUPABASE', 'GOOGLE CALENDAR', 'GOOGLE DRIVE', 'GMAIL', 'TAILWIND CSS', 'VERCEL'],
    longDescription: 'Sakido helps students eliminate distraction and manage their academic schedules by replacing five scattered tools with one unified workspace. Built with live 2-way Google Calendar sync, hourly timetables, flashcards, coursework notes, and an in-app study video player.',
    features: [
      'Consolidates notes, tasks, courses, flashcards, and schedules into one workspace',
      'Live 2-Way Google Calendar API synchronization for real-time schedule updates',
      'Hourly timetable view with live current-time indicator',
      'In-App video player modal for YouTube & Vimeo study videos without tab clutter',
      'Course grade average tracking, day inspector modal, and workspace themes'
    ],
    tradeOffs: [
      'Used Supabase Auth + Row-Level Security directly from the client instead of maintaining a custom Express API layer, keeping sync latency low while isolating per-student data.',
      'Scoped Google Calendar 2-way sync around idempotent event tokens and last-modified timestamps to resolve timetable edits cleanly without duplicate calendar entries.',
      'Built an embedded YouTube/Vimeo study modal so students never lose timetable focus by opening extra browser tabs.'
    ],
    architecture: 'React 19 · TypeScript · Supabase Auth & Postgres · Google Calendar / Drive / Gmail APIs · Vite',
    githubUrl: 'https://github.com/antaripnandi/Sakido',
    liveUrl: 'https://sakido.antarip.in',
    previewImage: '/sakido-monitor.webp',
    previewAlt: 'Sakido Student Workspace displayed on desktop monitor',
    demoType: 'sakido',
    caseStudy: {
      typeLabel: 'Web app',
      heroImage: '/case-studies/sakido/dashboard.webp',
      heroAlt: 'Sakido Student Workspace dashboard overview with stats, tasks, calendar widget, and courses',
      overviewTitle: 'Sakido: One Unified Workspace Instead of Five Separate Apps',
      overviewParagraphs: [
        'Sakido is a student productivity platform designed to bring scattered academic workflows—class timetables, coursework deadlines, lecture notes, flashcards, saved study links, and Google Calendar events—under one calm roof.',
        'Built from the ground up with React 19, TypeScript, Tailwind CSS, and Supabase, it turns everyday student planning into a single connected system rather than bouncing between Notion, Google Calendar, Todoist, and YouTube tabs.',
        'Every course, deadline, flashcard deck, and synced calendar block lives in one PostgreSQL-backed workspace protected by Supabase Auth and per-user Row-Level Security.'
      ],
      whatDoesItDo: [
        'Students log in once, connect their Google account via OAuth if they want external sync, and immediately manage courses, weekly timetables, deadlines, and notes inside a single keyboard-friendly dashboard.',
        'Edits made in Sakido push cleanly to Google Calendar while incoming schedule changes sync back automatically—and saved YouTube or Vimeo lectures play right inside an embedded modal so studying never derails into browser tab clutter.'
      ],
      calloutQuote: 'One workspace. Live calendar sync. Zero tab chaos.',
      visuals: [
        {
          src: '/case-studies/sakido/dashboard.webp',
          alt: 'Sakido Workspace Overview displaying daily tasks, urgency counters, streak tracker, calendar, and course sidebar',
          caption: 'Workspace Overview — Tasks, urgency counts, focus streak, calendar, and enrolled courses at a glance'
        },
        {
          src: '/case-studies/sakido/calendar.webp',
          alt: 'Sakido Academic Calendar week view with Google Calendar time slots and class/exam layers',
          caption: 'Academic Calendar — Hourly timetable grid with Google Calendar sync and filterable event layers'
        },
        {
          src: '/case-studies/sakido/notes.webp',
          alt: 'Sakido Notes and Study Scratchpad with course tagging, checklists, and Google Drive backup',
          caption: 'Notes & Scratchpad — Color-coded study notes, checklists, and course linking backed up to Google Drive'
        },
        {
          src: '/case-studies/sakido/flashcards.webp',
          alt: 'Sakido Flashcards study module for active recall and exam preparation',
          caption: 'Flashcards & Active Recall — Dedicated deck and card study module built inside the student portal'
        }
      ],
      featureGroups: [
        {
          title: 'Timetable & Academic Schedule',
          items: [
            'Hourly class timetable view with a live current-time indicator bar.',
            'Course grade average tracking and day inspector modal for upcoming exams and deadlines.',
            'Habit tracking and focused Pomodoro blocks tied directly to active courses.'
          ]
        },
        {
          title: 'Live 2-Way Google Integrations',
          items: [
            'Bidirectional Google Calendar v3 synchronization with idempotent event tokens to prevent duplicates.',
            'Serverless OAuth token refresh endpoint deployed cleanly for persistent background sync.',
            'Connected Google Drive & Gmail workflows alongside local coursework storage.'
          ]
        },
        {
          title: 'Notes, Flashcards & Knowledge Inbox',
          items: [
            'Course-linked markdown notes organized by semester and subject.',
            'Built-in Flashcard study module for spaced active recall before exams.',
            'In-app YouTube and Vimeo study modal plus saved links inbox and Cmd+K command palette.'
          ]
        }
      ],
      engineeringSummary: [
        'Sakido was engineered to feel instant even with live external calendar sync. State updates stay optimistic in the client while Supabase Postgres enforces strict Row-Level Security boundaries per student.',
        'Instead of writing fragile polling loops, calendar edits reconcile deterministically via last-modified timestamps and token refresh serverless hooks.'
      ],
      stackServices: [
        'Frontend & UI: React 19, TypeScript, Tailwind CSS v4, Vite',
        'Auth & Database: Supabase (PostgreSQL, Auth, Row-Level Security)',
        'Integrations: Google Calendar v3, Google Drive, Gmail via Supabase OAuth',
        'Server & Deployment: Node/Express SSR dev middleware, Vercel Serverless token refresh'
      ],
      ideaBehind: [
        'As a first-year CSE student balancing lectures, labs, assignments, and side builds, I noticed how quickly academic tools fragment—notes in one app, timetables in screenshots, deadlines scattered across emails and calendars.',
        'Sakido was built to strip away visual noise and replace five disconnected apps with one dependable student workstation that stays out of your way.'
      ]
    }
  },
  {
    id: 'poppy',
    title: 'POPPY',
    year: '2026',
    category: 'WINDOWS DESKTOP UTILITY',
    description: 'A top-bezel Dynamic Notch and productivity island for Windows 10/11 built with Python and PySide6 — putting compact media controls, synced lyrics, per-app audio mixing, file staging, clipboard history, screen time, focus timer, and a voice assistant at the top of your screen.',
    tags: ['PYTHON 3.11', 'PYSIDE6 (QT 6)', 'WIN32 API', 'CORE AUDIO', 'LRCLIB', 'DPAPI', 'OPEN SOURCE'],
    longDescription: 'Poppy is an open-source Windows desktop notch utility bringing music controls, synced lyrics, per-app mixer, file Shelf staging, voice typing, notes, and everyday productivity tools to the top edge of your screen.',
    features: [
      '4-state Dynamic Notch window (Collapsed pill, Hover peek, Notification island, Expanded dashboard)',
      'Compact media player with live synced LRCLIB lyrics and per-app Windows Core Audio mixer',
      'Drag-and-drop file Shelf staging, download folder alerts, and clipboard history',
      'Screen time tracking, Pomodoro focus timer, floating notes, and voice typing / live assistant',
      '9 layout themes with Dark, Light, and Follow Windows appearance modes'
    ],
    tradeOffs: [
      'Chose Python + PySide6 (Qt 6) with direct Win32 ctypes/COM bindings instead of Electron so idle memory stays lightweight while accessing Windows Core Audio and DPAPI natively.',
      'Modeled the notch UI as an explicit 4-state machine (pill, peek, alert, expanded) so hover timers, drag-and-drop shelf drops, and notification interrupts never race.',
      'Backed Win32 wrappers and state transitions with 375 pytest tests to keep desktop behavior reliable across Windows 10/11 DPI scaling.'
    ],
    architecture: 'Python 3.11 · PySide6 (Qt 6) · ctypes Win32 API · Core Audio COM · LRCLIB · Inno Setup',
    githubUrl: 'https://github.com/antaripnandi/poppy',
    liveUrl: 'https://poppy.antarip.in',
    previewImage: '/poppy-monitor.webp',
    previewAlt: 'Poppy Dynamic Notch expanded dashboard displayed on desktop monitor',
    demoType: 'poppy-preview',
    caseStudy: {
      typeLabel: 'Windows Desktop App',
      heroImage: '/case-studies/poppy/app-home.webp',
      heroAlt: 'Poppy expanded Home dashboard showing live clock, Spotify media player, system vitals, notes, and file Shelf',
      overviewTitle: 'Poppy: A Native Top-Bezel Dynamic Notch & Productivity Island for Windows',
      overviewParagraphs: [
        'Poppy turns the dead center bezel at the top of any Windows 10 or Windows 11 display into a quiet, always-ready productivity island inspired by native OS hardware notches.',
        'At rest it sits as a minimal collapsed pill showing track status or live alerts; hovering glides open compact playback and volume controls, while clicking expands a full modular desktop dashboard without breaking your workflow.',
        'Built natively in Python 3.11 and PySide6 (Qt 6) with direct Win32 and Core Audio COM bindings, Poppy avoids heavy browser-runtime memory bloat while integrating deeply with Windows.'
      ],
      whatDoesItDo: [
        'Scroll over the pill to tweak master volume, Shift+scroll for display brightness, or drag-and-drop any file onto the top edge to stage it cleanly on the Shelf until you need to drop it into Discord, Figma, or Slack.',
        'Inside the expanded drawer, jump effortlessly between live-synced lyrics, per-app Windows audio mixing, screen time analytics, floating sticky notes, calendar Agenda, Pomodoro timers, and a hands-free voice typing assistant.'
      ],
      calloutQuote: 'Hover for playback. Click for your whole desktop.',
      visuals: [
        {
          src: '/case-studies/poppy/app-home.webp',
          alt: 'Poppy Home view with track bar, CPU/GPU/RAM/Battery gauges, system sliders, notes, and file shelf',
          caption: 'Expanded Home Dashboard — Live media, CPU/GPU/RAM/Battery gauges, brightness/volume & Shelf'
        },
        {
          src: '/case-studies/poppy/app-music-lyrics.webp',
          alt: 'Poppy Music tab displaying album artwork, playback timeline, and real-time synced lyrics',
          caption: 'Music & Synced Lyrics — Real-time word/line lyric tracking via LRCLIB alongside playback controls'
        },
        {
          src: '/case-studies/poppy/app-mixer.webp',
          alt: 'Poppy per-app Windows Core Audio mixer showing individual app volume sliders and mute controls',
          caption: 'Per-App Core Audio Mixer — Pin priority apps and control individual Windows audio sessions (plus optional Spotify API volume)'
        },
        {
          src: '/case-studies/poppy/app-shelf.webp',
          alt: 'Poppy File Shelf view staging dropped files and watched downloads',
          caption: 'Drag-and-Drop File Shelf — Stage screenshots, watched downloads, and documents at the top bezel'
        },
        {
          src: '/case-studies/poppy/app-home-screen-time.webp',
          alt: 'Poppy Screen Time breakdown and daily app focus view',
          caption: 'Screen Time & Focus — Per-app activity breakdown paired with Pomodoro and floating window tools'
        }
      ],
      featureGroups: [
        {
          title: '4-State Dynamic Notch Architecture',
          items: [
            'Smooth transitions between Collapsed Pill, Hover Peek, Transient Notification Island, and Expanded Dashboard.',
            'Scroll-over-pill volume control and Shift+scroll DDC/CI display brightness adjustment.',
            '9 layout presets with Dark, Light, and Follow Windows theme modes plus customizable notch geometry.'
          ]
        },
        {
          title: 'Music, Synced Lyrics & Core Audio Mixer',
          items: [
            'Windows GSMTC playback integration with seek support and live synced lyrics powered by LRCLIB.',
            'Per-app Windows Core Audio COM session mixer with app pinning and instant mute.',
            'Optional Spotify Web API OAuth hook so the Spotify mixer row directly controls active Spotify device volume.'
          ]
        },
        {
          title: 'Shelf, Clipboard, Notes & Screen Time',
          items: [
            'Drag-and-drop file Shelf plus watched download folder notifications.',
            'Local clipboard text history, screenshot staging, floating pop-out tabs, and Keep Awake.',
            'Screen time analytics by app, Pomodoro timer, stopwatch, and Cmd-style Commands search (Ctrl+Shift+Space).'
          ]
        },
        {
          title: 'Voice Typing & Live Desktop Assistant',
          items: [
            'Hold-to-talk dictation into focused fields plus spoken text revision with user-supplied provider keys.',
            'Local-first privacy: credentials encrypted via Windows DPAPI and state stored under %LOCALAPPDATA%\\Poppy.'
          ]
        }
      ],
      engineeringSummary: [
        'Avoided Electron intentionally: Qt 6 (PySide6) + ctypes Win32 API keeps resident memory low while handling crisp per-monitor DPI scaling, frameless top-most masks, and native COM audio endpoints.',
        'All state transitions (pill hover delays, notification preemption, drag-and-drop shelf triggers) are modeled deterministically and verified by a 375-test pytest suite alongside automated frozen runtime builds via Inno Setup.'
      ],
      stackServices: [
        'Runtime & UI: Python 3.11, PySide6 (Qt 6), Custom QML/QWidget Animations',
        'OS & Audio: ctypes Win32 API, Windows Core Audio COM, GSMTC Media Session API, DPAPI',
        'Media & Voice: LRCLIB Synced Lyrics, Optional Spotify Web API, Configurable Speech/LLM Providers',
        'Testing & Packaging: 375 pytest unit/integration tests, PyInstaller frozen staging, Inno Setup 7'
      ],
      ideaBehind: [
        'I wanted macOS-grade top-bezel utility on Windows without bloated background overlays or subscription paywalls. Every time I switched tracks, tweaked Discord vs. game volume, or dragged a screenshot between apps, it cost unnecessary Alt-Tabs.',
        'Poppy puts all of those daily micro-actions literally an inch above your cursor—open source, hackable, and private by default.'
      ]
    }
  },
  {
    id: 'arcis',
    title: 'ARCIS',
    year: '2026',
    category: 'WINDOWS DESKTOP UTILITY',
    description: 'A radial launcher for Windows 11. Hold a shortcut, flick toward an app, window or setting, and release to open it. Your favorite shortcuts stay in the same directions so you can reach them by feel.',
    tags: ['RUST', 'WIN32', 'GDI+', 'C#', 'WPF'],
    githubUrl: 'https://github.com/antaripnandi/Arcis',
    previewImage: '/case-studies/arcis/open-windows.png',
    previewAlt: 'Arcis wheel with the open windows branch expanded',
    caseStudy: {
      typeLabel: 'Windows 11 launcher',
      heroImage: '/case-studies/arcis/studio.png',
      heroAlt: 'Arcis Studio layout and appearance controls',
      overviewTitle: 'A shortcut you can remember by direction',
      overviewParagraphs: [
        'When several windows are open, finding the right taskbar icon can take longer than the switch itself. Arcis puts a wheel of shortcuts at the pointer. If the browser sits at twelve o’clock, the same upward flick opens it every time.',
        'Dotted segments expand into smaller fans for things that change throughout the day, like running apps and recent items.'
      ],
      whatDoesItDo: [
        'Press Ctrl + Shift + Space to bring up the wheel. Hold the trigger, move toward a shortcut and release to select it. Move back to the center to cancel.',
        'Hover over Open Windows to restore a minimized window, or expand Settings to jump straight to Bluetooth or Sound. For an app you rarely use, start typing its name and press Enter.'
      ],
      calloutQuote: 'The windows change. The direction you reach for them stays the same.',
      visuals: [
        {
          src: '/case-studies/arcis/open-windows.png',
          alt: 'Running applications arranged in a fan outside the main wheel',
          caption: 'Open Windows — Switch between running apps without moving your pinned shortcuts.'
        },
        {
          src: '/case-studies/arcis/settings-fan.png',
          alt: 'Arcis Quick Settings branch expanded around the wheel',
          caption: 'Quick Settings — Open a Windows settings page directly from the wheel.'
        }
      ],
      featureGroups: [
        { title: 'Navigation', items: [
          'Set up 4 to 12 segments per wheel and page through branches of up to six items.',
          'Use click mode near screen edges or navigate with arrow keys and Enter.',
          'Search installed apps and Start Menu shortcuts from the keyboard.'
        ] },
        { title: 'Arcis Studio', items: [
          'Press F4 to edit slots, build custom groups and change the hotkey.',
          'Tune the accent color, opacity, icon size and animation speed.'
        ] }
      ],
      engineeringSummary: [
        'The Rust launcher waits for Windows messages while idle. Timers run during animations, and hiding the wheel frees icon handles for closed windows.',
        'On a Windows 11 x64 test machine, the idle launcher used about 8.1 MB of private memory and a 27.6 MB working set. Display scaling and cached icons affect those figures.'
      ],
      stackServices: ['Rust and Win32 for hotkeys and window switching', 'GDI+ for drawing the wheel and native icons', 'C# and WPF for the standalone editor'],
      ideaBehind: [
        'I wanted switching to a familiar app to feel like a single gesture. A list sorted by recent use would keep moving the target, so I gave everyday shortcuts fixed positions and put changing lists one level out.',
        'That same distinction shaped the app itself. The wheel needs to be ready all day. The editor only needs to run when I change something.'
      ]
    },
    tradeOffs: [
      'Fixed slots make gestures predictable but limit how many apps fit on the first ring. Branches add a hover step while keeping the main wheel readable.',
      'A separate editor means shipping two executables. In return, the WPF interface exits completely when customization is finished.'
    ]
  },
  {
    id: 'minecraft-mods',
    title: 'MINECRAFT MODS',
    year: '2026',
    category: 'GAME DEV · 25K+ DOWNLOADS',
    description: 'Seven Java mods for storage, mining and survival. Together they have over 25,000 downloads across Modrinth and CurseForge.',
    tags: ['JAVA 17/21', 'FABRIC', 'NEOFORGE', 'MIXINS', 'MODRINTH', 'CURSEFORGE', '25K+ DOWNLOADS'],
    longDescription: 'Seven gameplay, storage and HUD mods written in Java for Fabric and NeoForge, published across Modrinth and CurseForge.',
    features: [
      'Bigger Ender Chest (15.9K+ downloads): Expands vanilla Ender Chest storage from 27 to 54 slots',
      'Veinminer Crouch (2.9K+ downloads): Crouch + correct-tool BFS ore vein mining with safe block cap and server config (Fabric & NeoForge)',
      'F3 Advance (2K+ downloads): Color-coded, organized F3 debug HUD with per-line toggles and performance metrics',
      'Barrel Extender (1.2K+ downloads): Expands vanilla barrels from 27 to 54 slots',
      'Bigger Shulker Boxes (940+ downloads): Expands Shulker Box container storage to 54-slot double-chest capacity',
      'Smart Harvest (210+ downloads): Lightweight crop harvesting convenience mod on Modrinth'
    ],
    tradeOffs: [
      'Used surgical Fabric/NeoForge Mixins rather than replacing container classes wholesale, preserving vanilla inventory compatibility and minimizing per-tick overhead.',
      'Capped Veinminer Crouch’s BFS traversal with configurable block limits and tool-durability checks so massive ore veins cannot stall multiplayer server ticks.'
    ],
    architecture: 'Java 17/21 · Fabric API · NeoForge · SpongePowered Mixins & OpenGL HUD Rendering',
    modrinthUrl: 'https://modrinth.com/user/antarip',
    demoType: 'minecraft-mod',
    caseStudy: {
      typeLabel: 'Java Mods · Modrinth & CurseForge',
      overviewTitle: 'Seven Minecraft mods across Modrinth and CurseForge',
      overviewParagraphs: [
        'My survival multiplayer tweaks grew into seven Java mods with over 25,000 downloads across Modrinth and CurseForge.',
        'Every mod focuses on vanilla-plus restraint: expanding container depth without breaking world saves, adding smarter ore mining with server-safe block caps, and turning Minecraft’s cramped F3 debug screen into readable, color-coded telemetry.',
        'Bigger Ender Chest is available on both platforms. Quick Leaf Decay brings the collection to seven distinct mods. The chart uses the Modrinth API, while the CurseForge counts come from the linked project pages.'
      ],
      whatDoesItDo: [
        'Bigger Ender Chest, Barrel Extender, and Bigger Shulker Boxes upgrade classic 27-slot vanilla storage blocks cleanly into 54-slot containers using minimal Mixin hooks.',
        'Veinminer Crouch mines connected ore veins with bounded BFS traversal while respecting tool tiers, durability, and server config limits; F3 Advance reorganizes debug HUD telemetry with crisp color coding and per-line toggles.'
      ],
      calloutQuote: 'Seven mods. Two platforms. 25K+ downloads.',
      featureGroups: [
        {
          title: 'CurseForge releases',
          items: [
            'Quick Leaf Decay (Fabric) clears unsupported leaves within one to two seconds after logs are removed, in singleplayer and on servers.',
            'Bigger Ender Chest doubles private storage from 27 to 54 slots while preserving the contents of the original slots.'
          ]
        },
        {
          title: 'Storage Expansion Suite (18K+ Combined Downloads)',
          items: [
            'Bigger Ender Chest (15.9K+ downloads) — Doubles Ender Chest inventory capacity from 27 to 54 slots while preserving player data serialization.',
            'Barrel Extender (1.2K+ downloads) — Upgrades oak barrels into full 54-slot single-block storage.',
            'Bigger Shulker Boxes (940+ downloads) — Expands portable Shulker Box containers safely in both singleplayer and multiplayer.'
          ]
        },
        {
          title: 'Gameplay & Survival Mining',
          items: [
            'Veinminer Crouch (2.9K+ downloads) — Triggers when crouching with the proper mining tool across Fabric and NeoForge loaders.',
            'Bounded BFS connected-block discovery prevents tick lag and stops automatically before breaking tools.',
            'Smart Harvest — Lightweight quality-of-life farming utility.'
          ]
        },
        {
          title: 'HUD & Telemetry Overhaul',
          items: [
            'F3 Advance (2K+ downloads) — Replaces cluttered debug text with structured, color-coded coordinates, chunk data, and FPS/MSPT metrics.',
            'Configurable per-line visibility toggles so builders and speedrunners keep only the metrics they care about.'
          ]
        }
      ],
      engineeringSummary: [
        'Instead of overriding vanilla BlockEntities—which frequently breaks cross-mod compatibility—each storage mod injects targeted SpongePowered Mixins around slot bounds, menu screen handlers, and NBT save/load paths.',
        'Cross-loader support (Fabric + NeoForge) separates loader-agnostic logic from platform entrypoints so releases stay fast to ship whenever Mojang updates Minecraft versions.'
      ],
      stackServices: [
        'Languages & Loaders: Java 17 / Java 21, Fabric API, NeoForge',
        'Bytecode & UI: SpongePowered Mixins, Minecraft Container Menus, OpenGL HUD Rendering',
        'Distribution through Modrinth and CurseForge, with download statistics from the Modrinth v2 API and CurseForge project pages'
      ],
      ideaBehind: [
        'Vanilla Minecraft already feels great—until chests overflow on a long survival world or you squint at thirty lines of monochrome white text just to read your biome and Y-level.',
        'Building these mods taught me strict JVM performance discipline, multiplayer server-client state synchronization, and what real players care about once thousands of people install your code.'
      ]
    }
  },
  {
    id: 'other-small-projects',
    title: 'OTHER SMALL PROJECTS',
    year: '2025–2026',
    category: 'UTILITIES & LEARNING TOOLS',
    description: 'Focused side builds including Netzwerk Trainer (a beginner German A1.1 study web app with audio & quizzes) and a multi-provider RAG Textbook Assistant.',
    tags: ['PYTHON', 'GRADIO', 'GEMINI / GROQ', 'HTML5 / CSS3', 'VANILLA JS'],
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
    tradeOffs: [
      'Kept Netzwerk Trainer zero-framework (pure HTML5/CSS3/Vanilla JS) with pre-generated normal and slow audio files so lessons load instantaneously even offline.',
      'Implemented automatic multi-key rotation across Gemini and Groq endpoints in RAG Textbook Assistant so long study sessions never stall on single-key rate limits.'
    ],
    architecture: 'Vanilla JS / Static Web · Python · Gradio · Gemini & Groq Multi-Key Rotation',
    demoType: 'small-projects',
    caseStudy: {
      typeLabel: 'Web & AI Study Tools',
      heroImage: '/case-studies/netzwerk-trainer.webp',
      heroAlt: 'Netzwerk neu A1.1 Trainer interface with German lessons, chapter cards, and XP tracker',
      overviewTitle: 'Focused Side Builds: Language Training & Resilient RAG Study Workflows',
      overviewParagraphs: [
        'Alongside Sakido, Poppy and Arcis, I build smaller tools to solve problems I run into during coursework.',
        'Netzwerk Trainer turns dense German A1.1 textbook chapters into bite-sized interactive lessons with dual-speed spoken audio and XP progression—zero framework runtime required.',
        'RAG Textbook Assistant pairs textbook retrieval with streaming Q&A, chapter digests, and auto-graded MCQs powered by an automatic multi-provider LLM key rotation pool.'
      ],
      whatDoesItDo: [
        'Netzwerk Trainer runs directly from static HTML/CSS/JS with over 100 pre-generated normal and slow-speed German pronunciation MP3s, interactive quizzes, and persistent XP progress.',
        'RAG Textbook Assistant ingests course PDFs cleanly so students can ask page-grounded questions, generate revision summaries, or drill exam-style MCQs without hitting single-API rate limits.'
      ],
      calloutQuote: 'Zero framework bloat for static drills. Automatic provider failover for AI study.',
      visuals: [
        {
          src: '/case-studies/netzwerk-trainer.webp',
          alt: 'Netzwerk neu A1.1 German Trainer home view showing Hallo Deutsch banner, Chapter 1 & 2 cards, and Quick Review',
          caption: 'Netzwerk neu A1.1 Trainer — Zero-framework German study web app with dual-speed MP3 audio and lesson XP'
        }
      ],
      featureGroups: [
        {
          title: 'Netzwerk neu A1.1 Trainer',
          items: [
            'Structured tracks covering German basics (alphabet, numbers, greetings) plus Chapters 1 & 2.',
            'Pre-generated Python TTS MP3 tracks with normal and slow playback modes for clear listening practice.',
            'Instant local XP bar, lesson unlocking flow, and quick 5-question cross-chapter review.'
          ]
        },
        {
          title: 'RAG Textbook Assistant',
          items: [
            'Streaming document-grounded Q&A built in Python + Gradio.',
            'On-demand structured chapter summaries and auto-graded multiple-choice practice quizzes.',
            'Resilient multi-key rotation seamlessly falling back between Google Gemini and Groq endpoints.'
          ]
        }
      ],
      engineeringSummary: [
        'Matched architecture complexity to actual problem size: a static 3-chapter language drill performs better in plain Vanilla JS + pre-baked MP3 assets than behind a Node build pipeline.',
        'In the RAG assistant, abstracting inference behind a key-rotating router eliminated mid-session 429 interruptions during exam prep.'
      ],
      stackServices: [
        'Netzwerk Trainer: HTML5, CSS3, Vanilla JS, Python Audio Generation Script',
        'RAG Assistant: Python, Gradio, Vector Chunk Retrieval, Gemini & Groq APIs'
      ],
      ideaBehind: [
        'Not every useful piece of software needs a six-month roadmap. Sometimes learning a language faster or cramming an engineering textbook efficiently just takes building the exact tool you wish existed that afternoon.'
      ]
    }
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
      { icon: 'apps', text: 'Arcis', detail: 'Building a Windows 11 launcher with flick gestures in Rust and a separate WPF editor for customizing shortcuts.' },
      { icon: 'layers', text: 'Minecraft Mods', detail: 'Maintaining seven Java mods across Modrinth and CurseForge.' }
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
    { name: 'Beyond', targetId: 'beyond' },
    { name: 'Contact', targetId: 'contact' }
  ],
  elsewhere: [
    { name: 'GitHub', url: 'https://github.com/antaripnandi' },
    { name: 'Modrinth', url: 'https://modrinth.com/user/antarip' },
    { name: 'CurseForge', url: 'https://www.curseforge.com/members/user_c7whd4p17izwgli5/projects' },
    { name: 'YouTube', url: 'https://youtube.com/@TITANANTARIP' },
    { name: 'Instagram', url: 'https://www.instagram.com/antaripbozoo/' },
    { name: 'Discord: e5g._', isDiscord: true, discordHandle: 'e5g._' }
  ],
  sayHello: [
    { name: 'Email me', url: 'mailto:bantarip4@gmail.com' },
    { name: 'Buy me a chai', url: 'https://buymeachai.in/bantarip4' }
  ]
};
