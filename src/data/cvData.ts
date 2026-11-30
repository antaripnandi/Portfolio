export interface CvEducation {
  school: string;
  period: string;
  detail: string;
}

export interface CvProject {
  title: string;
  date: string;
  lead: string;
  detail: string;
}

export const CV_DATA = {
  name: 'Antarip Nandi',
  role: 'CS Undergraduate — AI & ML',
  location: 'Siliguri / Chennai, India',
  email: 'bantarip4@gmail.com',
  githubDisplay: 'github.com/antaripnandi',
  githubUrl: 'https://github.com/antaripnandi',
  summaryLead: 'Builder across web, desktop, and game tooling:',
  summaryBody:
    'First-year B.Tech Computer Science student (AI & ML) at SRM. Shipped Sakido (React/TypeScript/Supabase) and five Java Minecraft mods past 20,000+ downloads, while building Poppy (a Windows Dynamic Notch utility in Python and PySide6) and lightweight study tools.',
  education: [
    {
      school: 'SRM Institute of Science and Technology',
      period: '2026 – 2030 | Chennai, India',
      detail: 'B.Tech in Computer Science & Engineering — specialization in Artificial Intelligence & Machine Learning',
    },
    {
      school: 'Birla Divya Jyoti (CBSE) & Don Bosco School (ICSE), Siliguri',
      period: '2012 – 2026',
      detail: 'Kindergarten through Class XII',
    },
  ] as CvEducation[],
  coreSkills: [
    'Python',
    'Java',
    'TypeScript',
    'JavaScript',
    'React',
    'Tailwind CSS',
    'HTML5 / CSS3',
    'PySide6 (Qt 6)',
    'Supabase',
    'SQL (MySQL)',
    'Vite',
    'Git / GitHub',
    'Linux (Bash)',
    'DaVinci Resolve',
  ],
  learningSkills: ['C++', 'PyTorch', 'Win32 API (ctypes)', 'Gradio', 'Google OAuth & REST APIs'],
  projects: [
    {
      title: 'Sakido — Student Workspace',
      date: '2026',
      lead: 'Unified academic schedule, notes, and calendar sync.',
      detail:
        'Built with React 19, TypeScript, Tailwind CSS, and Supabase Auth/Postgres — combining hourly timetables, task & course tracking, an in-app study player, and live 2-way Google Calendar synchronization.',
    },
    {
      title: 'Poppy — Windows Dynamic Notch (In Progress)',
      date: 'In Progress',
      lead: 'Desktop utility at the top bezel of Windows 10/11.',
      detail:
        'Built in Python and PySide6 with ctypes Win32 window masking, featuring compact media controls, synced LRCLIB lyrics, per-app Core Audio mixing, file staging, clipboard history, screen time tracking, and voice tools. (Not yet shipped.)',
    },
    {
      title: 'Minecraft Modding Suite (Java)',
      date: '2026',
      lead: '20,000+ downloads across five published mods on Modrinth.',
      detail:
        'Bigger Ender Chest (14.8K+), Veinminer Crouch (2.4K+, BFS ore mining across Fabric & NeoForge), F3 Advance (1.7K+, customizable debug HUD), Barrel Extender (1K+), and Bigger Shulker Boxes — engineered for low tick overhead.',
    },
    {
      title: 'Other Small Projects — Netzwerk Trainer & RAG Textbook Assistant',
      date: '2025 – 2026',
      lead: 'Focused learning and AI utilities.',
      detail:
        'Netzwerk Trainer: zero-framework German A1.1 web trainer in vanilla HTML/CSS/JS with pronunciation audio, XP tracking, and quizzes. RAG Textbook Assistant: Python & Gradio study app with streaming Chat Q&A, chapter summaries, and auto-graded MCQ quizzes using multi-key Gemini & Groq rotation.',
    },
    {
      title: 'Personal Portfolio Website',
      date: '2026',
      lead: 'Editorial showcase with unified CV export.',
      detail:
        'Built with React, TypeScript, Tailwind CSS, and Motion — presenting shipped projects, interactive previews, and synchronized HTML, PDF, and plain-text CV exports.',
    },
  ] as CvProject[],
  languagesSpoken: 'English (Fluent), Hindi (Fluent), Bengali (Native)',
  interests: 'Video editing (DaVinci Resolve), desktop UX tooling, game engine internals, chess (1500–1600 ELO)',
};

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildCvHtml(includePrintBanner = false): string {
  const eduHtml = CV_DATA.education
    .map(
      (e) => `    <div>
      <div class="edu-header">
        <div class="edu-title">${escapeHtml(e.school)}</div>
        <div class="date">${escapeHtml(e.period)}</div>
      </div>
      <div class="desc">${escapeHtml(e.detail)}</div>
    </div>`
    )
    .join('\n');

  const coreTags = CV_DATA.coreSkills
    .map((s) => `        <span class="skill-tag">${escapeHtml(s)}</span>`)
    .join('\n');

  const learningTags = CV_DATA.learningSkills
    .map((s) => `        <span class="skill-tag learning">${escapeHtml(s)}</span>`)
    .join('\n');

  const projectsHtml = CV_DATA.projects
    .map(
      (p) => `    <div>
      <div class="project-header">
        <div class="project-title">${escapeHtml(p.title)}</div>
        <div class="date">${escapeHtml(p.date)}</div>
      </div>
      <div class="desc"><strong style="color: var(--ink);">${escapeHtml(p.lead)}</strong> ${escapeHtml(p.detail)}</div>
    </div>`
    )
    .join('\n');

  const banner = includePrintBanner
    ? `  <div class="no-print" style="margin-bottom: 20px; padding: 12px 16px; background: #EAF4EF; border: 1px solid #BFE0D2; border-radius: 8px; font-family: sans-serif; font-size: 13px; display: flex; justify-content: space-between; align-items: center;">
    <span><strong>Print &amp; PDF Mode:</strong> Use <strong>Save as PDF</strong> in your browser print dialog to export a copy.</span>
    <button onclick="window.print()" style="padding: 6px 14px; background: #1E6B54; color: #fff; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">Save as PDF</button>
  </div>\n\n`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Antarip_Nandi_CV</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: #14171A;
      --body-text: #3A3F44;
      --muted: #5F666D;
      --paper: #FFFFFF;
      --panel: #F5F7F5;
      --accent: #1E6B54;
      --accent-soft: #E7F1EC;
      --rule: #E1E4E1;
    }

    body {
      font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--body-text);
      background: var(--paper);
      padding: 40px 44px;
      max-width: 820px;
      margin: 0 auto;
      line-height: 1.5;
    }

    h1 {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 28px;
      font-weight: 700;
      color: var(--ink);
    }

    .tag {
      display: inline-block;
      margin-top: 8px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.4px;
      color: var(--accent);
      background: var(--accent-soft);
      padding: 3px 9px;
      border-radius: 4px;
    }

    .contact-bar {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      color: var(--muted);
      margin-top: 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .contact-bar a { color: var(--ink); text-decoration: none; font-weight: 600; }
    .contact-bar .sep { color: var(--rule); }

    .bio {
      margin-top: 16px;
      background: var(--panel);
      border: 1px solid var(--rule);
      border-radius: 6px;
      padding: 12px 16px;
    }
    .bio p {
      font-size: 12.5px;
      color: var(--body-text);
    }

    .section-title {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.6px;
      text-transform: uppercase;
      color: var(--accent);
      border-bottom: 1px solid var(--rule);
      padding-bottom: 5px;
      margin-top: 22px;
      margin-bottom: 12px;
    }

    .edu-header, .project-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
    }
    .edu-title, .project-title {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--ink);
    }
    .date {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11.5px;
      font-weight: 500;
      color: var(--muted);
      white-space: nowrap;
    }
    .desc {
      font-size: 12px;
      color: var(--body-text);
      margin-top: 3px;
      line-height: 1.55;
    }

    .skills-wrap {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .skill-block-label {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      color: var(--accent);
      margin-bottom: 6px;
    }
    .skill-block-label .muted-note {
      font-weight: 500;
      color: var(--muted);
    }
    .skill-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .skill-tag {
      font-size: 11.5px;
      padding: 4px 10px;
      border-radius: 4px;
      border: 1px solid var(--rule);
      background: var(--paper);
      color: var(--body-text);
    }
    .skill-tag.learning {
      border-style: dashed;
      border-color: #C9CFC9;
      background: var(--panel);
      color: var(--muted);
    }

    @media print {
      body { padding: 0; max-width: 100%; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
${banner}  <div>
    <h1>${escapeHtml(CV_DATA.name)}</h1>
    <div class="tag">${escapeHtml(CV_DATA.role)}</div>
    <div class="contact-bar">
      <span>${escapeHtml(CV_DATA.location)}</span>
      <span class="sep">·</span>
      <a href="mailto:${escapeHtml(CV_DATA.email)}">${escapeHtml(CV_DATA.email)}</a>
      <span class="sep">·</span>
      <a href="${escapeHtml(CV_DATA.githubUrl)}" target="_blank" rel="noreferrer">${escapeHtml(CV_DATA.githubDisplay)}</a>
    </div>
    <div class="bio">
      <p><strong style="color: var(--ink);">${escapeHtml(CV_DATA.summaryLead)}</strong> ${escapeHtml(CV_DATA.summaryBody)}</p>
    </div>
  </div>

  <div class="section-title">Education</div>
  <div style="display: flex; flex-direction: column; gap: 10px;">
${eduHtml}
  </div>

  <div class="section-title">Technical Skills</div>
  <div class="skills-wrap">
    <div>
      <div class="skill-block-label">Core — Hands-On &amp; Shipped</div>
      <div class="skill-tags">
${coreTags}
      </div>
    </div>
    <div>
      <div class="skill-block-label">Exploring &amp; Active Coursework</div>
      <div class="skill-tags">
${learningTags}
      </div>
    </div>
  </div>

  <div class="section-title">Projects</div>
  <div style="display: flex; flex-direction: column; gap: 12px;">
${projectsHtml}
  </div>

  <div class="section-title">Languages &amp; Interests</div>
  <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; font-size: 12px; color: var(--body-text);">
    <div>
      <strong style="color: var(--ink);">Languages Spoken:</strong><br>
      ${escapeHtml(CV_DATA.languagesSpoken)}
    </div>
    <div>
      <strong style="color: var(--ink);">Outside Class:</strong><br>
      ${escapeHtml(CV_DATA.interests)}
    </div>
  </div>
</body>
</html>
`;
}

export function buildCvText(): string {
  const eduLines = CV_DATA.education.map((e) => `• ${e.school} (${e.period})\n  ${e.detail}`).join('\n\n');
  const projLines = CV_DATA.projects
    .map((p, i) => `${i + 1}. ${p.title} (${p.date})\n   ${p.lead} ${p.detail}`)
    .join('\n\n');

  return `${CV_DATA.name.toUpperCase()}
${CV_DATA.role}
Location: ${CV_DATA.location}
Email: ${CV_DATA.email}
GitHub: ${CV_DATA.githubUrl}

SUMMARY
${CV_DATA.summaryLead} ${CV_DATA.summaryBody}

EDUCATION
${eduLines}

TECHNICAL SKILLS
Core (Hands-On & Shipped): ${CV_DATA.coreSkills.join(', ')}
Exploring & Coursework: ${CV_DATA.learningSkills.join(', ')}

PROJECTS
${projLines}

LANGUAGES & INTERESTS
Languages: ${CV_DATA.languagesSpoken}
Interests: ${CV_DATA.interests}
`;
}
