/*
 * 영문 이력서(#resume-en)의 내용입니다. 링크와 기술 이름은 content.ts에서 그대로 가져옵니다.
 * content.ts의 이력서 내용(brief, extra 등)을 고치면 여기도 함께 고쳐 주세요.
 */
import { content } from './content.ts'
import type { ResumeContent } from './types.ts'

const project = (id: string, text: Omit<ResumeContent['projects'][number], 'id' | 'stack' | 'links'>) => {
  const source = content.projects.find((p) => p.id === id)
  if (!source) throw new Error(`content.ts에 "${id}" 프로젝트가 없습니다.`)
  // 한글로 된 링크 이름은 영문으로 바꿉니다
  const links = source.links.map((l) => (l.label === '아이템스카우트' ? { ...l, label: 'Itemscout' } : l))
  return { id, stack: source.stack, links, ...text }
}

export const resumeEn: ResumeContent = {
  profile: {
    name: 'Una',
    role: 'Product Engineer',
    summary: [
      'Product engineer in my fourth year, building products from interface to server and database.',
      'Led phase 1 of PharmaResearch’s B2B platform and the React migration of Itemscout.',
      'Launched Inuna, an AI dubbing app, on my own, and use tools I built, Doxen and Checkly, at work.',
    ],
    total: '3 yrs 9 mos (as\u00a0of\u00a0Jan\u00a02027)',
  },
  jobs: [
    {
      company: 'Sapiens',
      title: 'Development Team 1',
      period: 'Aug 2025 – Present',
      about: 'System integration services and in-house products',
      projects: ['work'],
      extra: [
        'Use Checkly, a QA tool I built, for testing in company projects.',
        'Led an internal React Native study group, taking colleagues new to app development from planning to a launch with real users.',
      ],
    },
    {
      company: 'MoonRiver Co., Ltd.',
      title: 'Frontend Chapter (Intern, Aug – Nov 2022)',
      period: 'Dec 2022 – Mar 2025',
      about: 'Runs Itemscout, keyword analytics for Naver Shopping',
      projects: ['react-migration'],
      extra: [
        'Designed and built the entire back-office frontend alone, unifying scattered operations with route-based authentication and permissions.',
        'Built real-time web push with FCM, including token management and settings that let users choose their notifications.',
        'Implemented Kakao login, token handling and custom map markers in the early stage of a map-based Flutter app.',
      ],
    },
  ],
  projects: [
    project('work', {
      name: 'PharmaResearch B2B Platform',
      period: 'Aug 2025 – Present',
      role: 'Project lead in phase 1, main frontend developer from phase 2',
      team: '2 frontend, 2 backend, 1 designer, 1 planner',
      brief: [
        'Led phase 1 as project lead, delivering the platform site and two back-office systems, then became the main frontend developer.',
        'Resolved scattered documentation, which made the right source hard to find, by moving all documents to GitHub.',
        'Introduced a documentation site built with Doxen, giving non-developers folder browsing, AI document search and controlled access.',
      ],
    }),
    project('react-migration', {
      name: 'Itemscout React Migration',
      period: 'Core features in about 2–3 months',
      role: 'Migration lead, architecture, chart improvements',
      team: 'Team of 4, then 2 for maintenance and new features',
      brief: [
        'Redesigned tightly coupled Vue components into a Feature-Sliced Design structure based on clean architecture.',
        'Separated server data from UI code with TanStack Query; improved page load and build speed.',
        'Rebuilt slow keyword charts with Chart.js, splitting data processing from rendering to stay stable with large datasets.',
      ],
    }),
    project('inuna', {
      name: 'Inuna',
      period: 'Jan 2026 – Present',
      role: 'App, backend, voice processing, release and operations',
      team: 'Solo (with help on initial Supabase setup)',
      brief: [
        'Launched a social app for dubbing videos and text in your own voice on both app stores.',
        'Wrote 21 server functions, DB migrations, access policies and a Cloudflare Workers, D1 and R2 API.',
        'Found about 90% of server calls were idle polling and extended the interval from 1 to 10 min.',
        'Fit overlong AI speech to dialogue slots by trimming silence and adjusting speed, not pitch.',
      ],
    }),
    project('doxen', {
      name: 'Doxen',
      period: 'Oct 2026 – Dec 2026',
      role: 'Initial build, search, private deployment, AI assistant, npm release',
      team: 'Personal project (2 other contributors)',
      brief: [
        'Created an npm package that turns Markdown folders into a searchable docs site, now used at work.',
        'Moved AI search indexing to build time, so the first answer no longer waits for a full analysis.',
        'Show AI answers only after their quotes and numbers are checked against the source.',
      ],
    }),
    project('checkly', {
      name: 'Checkly',
      period: 'Aug 2026 – Dec 2026',
      role: 'Initial build, scenario runner, design system, release automation',
      team: 'Personal project (2 other contributors)',
      brief: [
        'Built a desktop app for browser scenarios and API tests, with Chromium bundled in.',
        'Cut a 1,090-line UI file to 416 lines and documented the structure before other developers joined.',
        'Automated macOS, Windows and Linux releases with GitHub Actions and shipped v1.0.0.',
      ],
    }),
    project('native-tab-merge', {
      name: 'Native Tab Merge',
      period: 'Dec 2026',
      role: 'Planning, development, testing and release',
      team: 'Solo',
      brief: [
        'Merges scattered VS Code windows into tabs, patching only verified versions and restoring on failure.',
      ],
    }),
    project('unmanned-store', {
      name: 'ParkLee Unmanned Store',
      period: 'Feb 2022 – Jun 2022',
      role: 'Co-developed web, desktop and Android apps',
      team: '2 developers, 1 designer (IT SHOW 2022 exhibit)',
      brief: ['Replaced kiosk hardware with phone barcode scanning, web checkout and a manager program.'],
    }),
  ],
  skills: [
    { group: 'Web', items: ['TypeScript', 'React', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Vue.js', 'Next.js'] },
    { group: 'App & desktop', items: ['React Native', 'Flutter', 'Electron'] },
    { group: 'Server & data', items: ['Node.js', 'Supabase (PostgreSQL)', 'Cloudflare Workers, D1, R2', 'Firebase'] },
    { group: 'AI', items: ['AI-assisted development', 'Embedding-based search', 'AI voice dubbing', 'AI-run tests'] },
    { group: 'Test & release', items: ['Playwright', 'GitHub Actions', 'Storybook'] },
    { group: 'Collaboration', items: ['GitHub', 'Figma', 'Notion', 'Slack', 'Swagger', 'Postman'] },
  ],
  activities: [
    {
      title: 'Hanghae99 Plus, Frontend 5th cohort',
      period: 'Mar 2025 – Jun 2025',
      detail: 'In-depth program on clean code, testing and performance with fellow developers.',
    },
    {
      title: 'STAC 2021, Excellence Award (Lifestyle Information)',
      period: '2021',
      detail: 'Planned an app that shares locations and schedules on a map to keep group trips safe and connected.',
    },
  ],
  education: [{ title: 'Meister High School', period: 'Mar 2020 – Feb 2023', detail: 'New Media Software' }],
  contact: content.contact,
}
