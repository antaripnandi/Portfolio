export interface CvEducation {
  school: string;
  location: string;
  period: string;
  detail: string;
}

export interface CvSkillGroup {
  label: string;
  items: string[];
}

export interface CvProject {
  title: string;
  stack: string;
  date: string;
  linkLabel?: string;
  linkUrl?: string;
  repoLabel?: string;
  repoUrl?: string;
  bullets: string[];
  // Backwards-compatible summary fields
  lead: string;
  detail: string;
}

export const CV_DATA = {
  name: 'Antarip Nandi',
  role: 'Software Developer · CS Undergraduate (AI & ML)',
  location: 'Chennai / Siliguri, India',
  email: 'bantarip4@gmail.com',
  portfolioDisplay: 'antarip.in',
  portfolioUrl: 'https://antarip.in',
  githubDisplay: 'github.com/antaripnandi',
  githubUrl: 'https://github.com/antaripnandi',
  modrinthDisplay: 'modrinth.com/user/antarip',
  modrinthUrl: 'https://modrinth.com/user/antarip',
  summaryLead: 'Full-Stack, Desktop Systems & AI Builder:',
  summaryBody:
    'B.Tech CSE (AI & ML) student building web apps, Windows utilities and Java game mods. Projects include Sakido, Poppy, the Arcis radial launcher and Minecraft mods with over 25,000 downloads across Modrinth and CurseForge.',
  education: [
    {
      school: 'SRM Institute of Science and Technology',
      location: 'Chennai, India',
      period: '2026 – 2030 (Expected)',
      detail: 'B.Tech in Computer Science & Engineering (AI & ML)',
    },
    {
      school: 'Birla Divya Jyoti',
      location: 'Siliguri, India',
      period: '2026',
      detail: 'Higher Secondary (CBSE Class XII — Computer Science)',
    },
  ] as CvEducation[],
  skillGroups: [
    {
      label: 'Languages',
      items: ['Python', 'Rust', 'C#', 'Java', 'TypeScript', 'JavaScript', 'SQL (PostgreSQL / MySQL)', 'HTML5 / CSS3', 'C++ (Coursework)'],
    },
    {
      label: 'Frameworks & Systems',
      items: ['React 19', 'Tailwind CSS', 'PySide6 (Qt 6)', 'Vite', 'Gradio', 'Win32 API', 'GDI+', 'WPF', 'Windows winsdk'],
    },
    {
      label: 'Backend, AI & Tooling',
      items: ['Supabase', 'Google OAuth / Calendar API', 'ChromaDB', 'Gemini & Groq APIs', 'Git', 'Linux', 'pytest'],
    },
  ] as CvSkillGroup[],
  coreSkills: [
    'Python',
    'Rust',
    'C#',
    'WPF',
    'Java',
    'TypeScript',
    'JavaScript',
    'React 19',
    'Tailwind CSS',
    'HTML5 / CSS3',
    'PySide6 (Qt 6)',
    'Supabase',
    'SQL (PostgreSQL / MySQL)',
    'Vite',
    'Git / GitHub',
    'Linux (Bash)',
  ],
  learningSkills: ['C++', 'PyTorch', 'Win32 API (ctypes / COM)', 'ChromaDB', 'Google OAuth & REST APIs'],
  projects: [
    {
      title: 'Sakido — Student Academic Workspace',
      stack: 'React 19 · TypeScript · Tailwind CSS · Supabase · Google Calendar API',
      date: '2026',
      linkLabel: 'sakido.antarip.in',
      linkUrl: 'https://sakido.antarip.in',
      repoLabel: 'GitHub',
      repoUrl: 'https://github.com/antaripnandi/Sakido',
      lead: 'Full-stack student productivity app with live calendar sync.',
      detail:
        'Built with React 19, TypeScript, Tailwind CSS, and Supabase Auth/Postgres, unifying hourly timetables, task and course tracking, an in-app study player, and live 2-way Google Calendar v3 synchronization.',
      bullets: [
        'Built a student workspace for timetables, grades, notes, and study video using React 19, TypeScript, and Supabase.',
        'Implemented live 2-way Google Calendar v3 OAuth synchronization alongside Express/esbuild server prerendering.',
      ],
    },
    {
      title: 'Poppy — Windows Dynamic Notch & Desktop Utility',
      stack: 'Python · PySide6 (Qt 6) · Win32 ctypes/COM · winsdk · pytest',
      date: '2026 · Active',
      linkLabel: 'poppy.antarip.in',
      linkUrl: 'https://poppy.antarip.in',
      repoLabel: 'GitHub',
      repoUrl: 'https://github.com/antaripnandi/poppy',
      lead: 'Open-source Windows 10/11 productivity notch and desktop toolkit.',
      detail:
        'Multi-state desktop notch in Python and PySide6 featuring Win32 ctypes/COM integrations, media controls, synced lyrics, file shelf staging, clipboard history, Pomodoro timer, screen time tracking, and opt-in voice helpers.',
      bullets: [
        'Built a 4-state Windows notch shell using Win32 ctypes/COM (per-app audio mixer, DPAPI) and winsdk synced lyrics.',
        'Added drop Shelf, Pomodoro timer, clipboard history, screen time, drawing overlay, and voice tools (375 pytest tests).',
      ],
    },
    {
      title: 'Arcis — Windows 11 Radial Launcher',
      stack: 'Rust · Win32 · GDI+ · C# · WPF',
      date: '2026',
      repoLabel: 'GitHub',
      repoUrl: 'https://github.com/antaripnandi/Arcis',
      lead: 'Native Windows launcher with customizable mouse gestures.',
      detail: 'Launch apps, switch windows and open settings with a flick. Arcis Studio handles customization separately.',
      bullets: [
        'Built a Rust launcher with 4–12 configurable segments, expandable shortcut groups and keyboard search.',
        'Separated the WPF editor from the launcher, which used about 8.1 MB of private memory at idle on Windows 11.',
      ],
    },
    {
      title: 'Minecraft Java Modding Suite',
      stack: 'Java 17/21 · Fabric API · NeoForge · Mixins · OpenGL',
      date: '2026',
      linkLabel: 'modrinth.com/user/antarip',
      linkUrl: 'https://modrinth.com/user/antarip',
      repoLabel: 'CurseForge',
      repoUrl: 'https://www.curseforge.com/members/user_c7whd4p17izwgli5/projects',
      lead: 'Seven Java mods with 25,000+ downloads across Modrinth and CurseForge.',
      detail:
        'Shipped Bigger Ender Chest (15.9K+), Veinminer Crouch (2.9K+), F3 Advance (2K+), Barrel Extender (1.2K+), and Bigger Shulker Boxes (940+) engineered for low tick overhead across Fabric & NeoForge.',
      bullets: [
        'Reached 25,000+ downloads across seven Java mods on Modrinth and CurseForge, including Bigger Ender Chest and Quick Leaf Decay.',
        'Built cross-loader Fabric/NeoForge support using Mixins, OpenGL HUD overlays, and block-capped BFS ore vein mining.',
      ],
    },
    {
      title: 'RAG Textbook Assistant & Netzwerk German Trainer',
      stack: 'Python · Gradio · ChromaDB · Gemini/Groq · Vanilla JS/HTML5/CSS3',
      date: '2025 – 2026',
      repoLabel: 'GitHub',
      repoUrl: 'https://github.com/antaripnandi/netzwerk-trainer',
      lead: 'Coursework AI retrieval tool and zero-framework language study app.',
      detail:
        'RAG Textbook Assistant delivers streaming textbook Q&A, summaries, and auto-graded MCQs with multi-key Gemini/Groq rotation; Netzwerk Trainer provides offline-friendly German A1.1 vocabulary audio, XP tracking, and quizzes.',
      bullets: [
        'Built RAG Textbook Assistant (Python, Gradio, pypdf, ChromaDB) with streaming Q&A, summaries, and Gemini/Groq MCQs.',
        'Created Netzwerk Trainer, a zero-framework German A1.1 web app in Vanilla JS/HTML/CSS with audio, quizzes, and XP tracking.',
      ],
    },
  ] as CvProject[],
  languagesSpoken: 'English (Fluent), Hindi (Fluent), Bengali (Native)',
  interests: 'Desktop UX engineering, JVM/game tooling, competitive chess, video editing (DaVinci Resolve)',
};

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderProjectLinks(p: CvProject): string {
  const parts: string[] = [];
  if (p.linkUrl && p.linkLabel) {
    parts.push(`<a href="${escapeHtml(p.linkUrl)}" target="_blank" rel="noreferrer">${escapeHtml(p.linkLabel)}</a>`);
  }
  if (p.repoUrl && p.repoLabel) {
    parts.push(`<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noreferrer">${escapeHtml(p.repoLabel)}</a>`);
  }
  return parts.length ? `<span class="proj-links">(${parts.join(' · ')})</span>` : '';
}

export function buildCvHtml(includePrintBanner = false): string {
  const eduHtml = CV_DATA.education
    .map(
      (e) => `    <div class="entry">
      <div class="row-head">
        <div><span class="entry-title">${escapeHtml(e.school)}</span> <span class="entry-sub">— ${escapeHtml(e.location)}</span></div>
        <div class="date">${escapeHtml(e.period)}</div>
      </div>
      <div class="entry-detail">${escapeHtml(e.detail)}</div>
    </div>`
    )
    .join('\n');

  const skillsHtml = CV_DATA.skillGroups
    .map(
      (g) => `    <div class="skill-row"><span class="skill-cat">${escapeHtml(g.label)}:</span> ${escapeHtml(g.items.join(', '))}</div>`
    )
    .join('\n');

  const projectsHtml = CV_DATA.projects
    .map(
      (p) => `    <div class="entry">
      <div class="row-head">
        <div class="entry-heading">
          <span class="entry-title">${escapeHtml(p.title)}</span>
          ${renderProjectLinks(p)}
        </div>
        <div class="date">${escapeHtml(p.date)}</div>
      </div>
      <div class="proj-stack">${escapeHtml(p.stack)}</div>
      <ul class="bullets">
${p.bullets.map((b) => `        <li>${escapeHtml(b)}</li>`).join('\n')}
      </ul>
    </div>`
    )
    .join('\n');

  const banner = includePrintBanner
    ? `  <div class="no-print" style="margin-bottom: 18px; padding: 10px 14px; background: #EEF5F2; border: 1px solid #C5DDD3; border-radius: 6px; font-family: system-ui, sans-serif; font-size: 12.5px; display: flex; justify-content: space-between; align-items: center;">
    <span><strong>Print / PDF Export:</strong> Choose <strong>Save as PDF</strong> with margins set to Default or None.</span>
    <button onclick="window.print()" style="padding: 6px 14px; background: #164E3F; color: #fff; border: none; border-radius: 5px; font-weight: 600; cursor: pointer;">Save as PDF</button>
  </div>\n\n`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Antarip_Nandi_CV</title>
  <style>
    @page {
      size: letter;
      margin: 0.5in 0.58in;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: #111827;
      --body: #27303F;
      --muted: #4B5563;
      --accent: #145340;
      --rule: #CBD5E1;
    }

    body {
      font-family: 'Segoe UI', 'Calibri', 'Helvetica Neue', Arial, sans-serif;
      color: var(--body);
      background: #FFFFFF;
      max-width: 790px;
      margin: 0 auto;
      padding: 28px 34px;
      font-size: 9.6pt;
      line-height: 1.44;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    header {
      text-align: center;
      margin-bottom: 12px;
    }

    h1 {
      font-size: 20.5pt;
      font-weight: 700;
      letter-spacing: 0.6px;
      text-transform: uppercase;
      color: var(--ink);
      line-height: 1.12;
    }

    .role-line {
      font-size: 10pt;
      font-weight: 600;
      color: var(--accent);
      margin-top: 3px;
    }

    .contact-bar {
      margin-top: 5px;
      font-size: 9pt;
      color: var(--muted);
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 7px;
    }

    .contact-bar a {
      color: var(--ink);
      text-decoration: none;
      font-weight: 500;
    }

    .contact-bar a:hover {
      text-decoration: underline;
    }

    .sep { color: #94A3B8; }

    .summary {
      margin-top: 10px;
      padding: 8px 12px;
      background: #F8FAFC;
      border-left: 2.5px solid var(--accent);
      font-size: 9.2pt;
      color: var(--body);
      line-height: 1.44;
    }

    section {
      margin-top: 15px;
    }

    .section-title {
      font-size: 9.6pt;
      font-weight: 700;
      letter-spacing: 0.9px;
      text-transform: uppercase;
      color: var(--accent);
      border-bottom: 1px solid var(--rule);
      padding-bottom: 3.5px;
      margin-bottom: 8px;
    }

    .entry {
      margin-bottom: 11px;
    }

    .entry:last-child {
      margin-bottom: 0;
    }

    .row-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
    }

    .entry-heading {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 6px;
    }

    .entry-title {
      font-size: 9.8pt;
      font-weight: 700;
      color: var(--ink);
    }

    .entry-sub {
      font-size: 9.2pt;
      color: var(--muted);
    }

    .proj-links {
      font-size: 8.7pt;
      color: var(--muted);
      font-weight: 500;
    }

    .proj-links a {
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
    }

    .date {
      font-size: 8.8pt;
      font-weight: 600;
      color: var(--muted);
      white-space: nowrap;
    }

    .entry-detail {
      font-size: 9.2pt;
      color: var(--body);
      margin-top: 2px;
    }

    .proj-stack {
      font-size: 8.7pt;
      font-style: italic;
      color: var(--muted);
      margin-top: 1.5px;
    }

    .bullets {
      margin-top: 4px;
      padding-left: 16px;
    }

    .bullets li {
      font-size: 9.2pt;
      margin-bottom: 3px;
      color: var(--body);
      line-height: 1.42;
    }

    .bullets li:last-child {
      margin-bottom: 0;
    }

    .skill-row {
      font-size: 9.2pt;
      margin-bottom: 3.5px;
      line-height: 1.42;
    }

    .skill-cat {
      font-weight: 700;
      color: var(--ink);
    }

    .meta-grid {
      display: flex;
      flex-direction: column;
      gap: 3px;
      font-size: 9.1pt;
    }

    @media print {
      .entry { break-inside: avoid; }
      body {
        padding: 0;
        max-width: 100%;
      }
      .no-print {
        display: none !important;
      }
    }
  </style>
</head>
<body>
${banner}  <header>
    <h1>${escapeHtml(CV_DATA.name)}</h1>
    <div class="role-line">${escapeHtml(CV_DATA.role)}</div>
    <div class="contact-bar">
      <span>${escapeHtml(CV_DATA.location)}</span>
      <span class="sep">|</span>
      <a href="mailto:${escapeHtml(CV_DATA.email)}">${escapeHtml(CV_DATA.email)}</a>
      <span class="sep">|</span>
      <a href="${escapeHtml(CV_DATA.portfolioUrl)}" target="_blank" rel="noreferrer">${escapeHtml(CV_DATA.portfolioDisplay)}</a>
      <span class="sep">|</span>
      <a href="${escapeHtml(CV_DATA.githubUrl)}" target="_blank" rel="noreferrer">${escapeHtml(CV_DATA.githubDisplay)}</a>
      <span class="sep">|</span>
      <a href="${escapeHtml(CV_DATA.modrinthUrl)}" target="_blank" rel="noreferrer">${escapeHtml(CV_DATA.modrinthDisplay)}</a>
    </div>
  </header>

  <div class="summary">
    <strong>${escapeHtml(CV_DATA.summaryLead)}</strong> ${escapeHtml(CV_DATA.summaryBody)}
  </div>

  <section>
    <div class="section-title">Technical Skills</div>
${skillsHtml}
  </section>

  <section>
    <div class="section-title">Featured Projects</div>
${projectsHtml}
  </section>

  <section>
    <div class="section-title">Education</div>
${eduHtml}
  </section>

  <section>
    <div class="section-title">Languages &amp; Additional</div>
    <div class="meta-grid">
      <div><span class="skill-cat">Languages:</span> ${escapeHtml(CV_DATA.languagesSpoken)}</div>
      <div><span class="skill-cat">Interests:</span> ${escapeHtml(CV_DATA.interests)}</div>
    </div>
  </section>
</body>
</html>
`;
}

export function buildCvText(): string {
  const skillLines = CV_DATA.skillGroups.map((g) => `- ${g.label}: ${g.items.join(', ')}`).join('\n');
  const eduLines = CV_DATA.education
    .map((e) => `- ${e.school} — ${e.location} (${e.period})\n  ${e.detail}`)
    .join('\n');
  const projLines = CV_DATA.projects
    .map((p, i) => {
      const links = [p.linkUrl, p.repoUrl].filter(Boolean).join(' | ');
      const bullets = p.bullets.map((b) => `  * ${b}`).join('\n');
      return `${i + 1}. ${p.title} (${p.date})${links ? ` [${links}]` : ''}\n   Stack: ${p.stack}\n${bullets}`;
    })
    .join('\n\n');

  return `${CV_DATA.name.toUpperCase()}
${CV_DATA.role}
${CV_DATA.location} | ${CV_DATA.email} | ${CV_DATA.portfolioUrl} | ${CV_DATA.githubUrl}

SUMMARY
${CV_DATA.summaryLead} ${CV_DATA.summaryBody}

TECHNICAL SKILLS
${skillLines}

FEATURED PROJECTS
${projLines}

EDUCATION
${eduLines}

LANGUAGES & ADDITIONAL
Languages: ${CV_DATA.languagesSpoken}
Interests: ${CV_DATA.interests}
`;
}
