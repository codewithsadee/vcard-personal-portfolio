import type {
  BlogPost,
  Client,
  Project,
  Service,
  SocialLink,
  Testimonial,
  TimelineItem,
} from './types'

export const profile = {
  name: 'Daniel Rajakumar',
  role: 'Software Engineer',
  tagline:
    'Full-stack, cloud, and applied AI software engineer building reliable web and mobile apps, retrieval systems, and AWS infrastructure.',
  location: 'New York City Metropolitan Area',
  email: 'contact@danielrajakumar.com',
  phone: '+1 (609) 388-1811',
  resumeUrl: '/resume.pdf',
  status: {
    label: 'Open to New Grad SWE Roles',
    available: true,
  },
  currentRole: {
    title: 'Manufacturing Excellence Intern, Software Engineering',
    organization: 'dsm-firmenich',
  },
  avatar: '/assets/images/profile-picture-11.png',
  ogAvatar: '/assets/images/profile-picture-11-og.png',
  about: [
    "I'm a software engineer and a June 2026 Computer Science graduate of Ramapo College of New Jersey. Right now I'm a software engineering intern at dsm-firmenich (extended through December 2026), where I built and launched an internal health-assessment platform in beta as the sole developer, consolidating 22 spreadsheets into one workflow designed for 50+ production managers.",
    'At dsm-firmenich, I designed a PostgreSQL and Drizzle ORM schema for autosaved drafts, answer-level attribution, immutable submission snapshots, and version checks, plus a transactional ExcelJS import pipeline validating 500+ records per upload (saving 2 hours per cycle and cutting invalid records by 40%). I also implemented Microsoft Entra ID SSO with server-enforced RBAC, deployed multi-AZ AWS infrastructure (ECS Fargate, RDS PostgreSQL, Secrets Manager, CloudWatch Logs) via TypeScript AWS CDK and keyless GitHub Actions OIDC, ran a two-week beta in Spain with ~15 testers, fixed a live storage bug, and secured approval for a multi-country rollout.',
    'Outside of work, I build RockyGPT, a source-grounded campus assistant in Next.js, React, and FastAPI (Python) using an embedded ~6 MB LadybugDB knowledge graph, a custom int8 vector index shrinking 47,000 embeddings by 75% with 99.5% top-10 recall within 512 MB of RAM, and 2,100+ automated tests (cutting answer-generation costs by 46.7% and raising dual-grader acceptance from 66.7% to 78% across 150 benchmark runs). I also shipped ScoreBiteZ to the iOS App Store using React Native, Expo, Express, Upstash Redis write locking, and daily Gemini verification.',
    "I'm looking for full-time New Grad / Early Career Software Engineering roles starting January 2027 where I can take end-to-end ownership of reliable products and systems.",
  ],
}

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/daniel-rajakumar' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniel-rajakumar/' },
]

export const education: TimelineItem[] = [
  {
    title: 'B.S. in Computer Science',
    org: 'Ramapo College of New Jersey',
    range: 'Jun 2026',
    details: [
      'Presidential Scholarship Recipient (full-tuition merit award)',
    ],
    coursework: [
      'Software Design',
      'Data Structures',
      'Database Design',
      'Operating Systems',
      'Web Application Development',
      'Machine Learning',
      'Computer Vision',
      'Data Analysis & Visualization',
    ],
  },
]

export const professionalExperience: TimelineItem[] = [
  {
    title: 'Manufacturing Excellence Intern, Software Engineering (extended into fall)',
    org: 'dsm-firmenich – Plainsboro, NJ',
    range: 'Jun 2026 — Present',
    details: [
      'Built and launched a beta assessment platform as the sole developer, replacing 22 spreadsheets with a single Next.js and TypeScript workflow designed for 50+ production managers.',
      'Designed a PostgreSQL schema with Drizzle ORM to autosave drafts, track each reviewer’s edits, and preserve submitted assessments as immutable snapshots, adding version checks to reject stale submissions.',
      'Built a transactional ExcelJS import pipeline that validates 500+ records per upload, saving 2 hours per assessment cycle and reducing invalid records by 40%.',
      'Enforced role-based access by business unit and site with Microsoft Entra ID SSO and server-side checks, and deployed the application to AWS ECS Fargate with GitHub Actions.',
      'Ran a two-week beta in Spain with about 15 testers, resolved a production storage bug, and worked with international stakeholders to secure approval for a multi-country rollout.',
    ],
  },
]

export const resumeProjects: TimelineItem[] = [
  {
    title: 'RockyGPT – Campus AI Chatbot',
    org: 'rockygpt.danielrajakumar.com',
    range: 'Jan 2026 — Present',
    details: [
      'Built a campus chatbot with Next.js, React, and FastAPI (Python) that answers students’ questions with links to Ramapo sources and streams progress updates to the browser using server-sent events.',
      'Reduced vector index size by 75% with int8 quantization, retaining 99.5% top-10 recall across 400 queries and keeping the service within 512 MB of RAM.',
      'Redesigned the LLM answer generator, cutting generation costs by 46.7% and raising the share of answers accepted by both graders from 66.7% to 78% across 150 benchmark runs.',
      'Built 2,100+ automated tests across the Python backend and TypeScript data pipelines.',
    ],
  },
  {
    title: 'ScoreBiteZ – Restaurant Deals App',
    org: 'scorebitez.app',
    range: 'Nov 2026 — Present',
    details: [
      'Shipped a restaurant deals app to the iOS App Store using React Native, Expo, and TypeScript; built an Android version and added over-the-air updates, saved restaurant preferences, and daily push notifications.',
      'Built a REST API with Express and Upstash Redis to serve active deals, serializing writes with a lock to prevent concurrent updates from overwriting one another.',
      'Automated daily deal discovery with Gemini and Vercel Cron, checking each offer against an official source, filtering duplicates, and preserving active deals when a lookup failed.',
    ],
  },
  {
    title: 'VC370 Assembler and Emulator',
    org: 'github.com/daniel-rajakumar/VC370',
    range: 'Oct 2024 — Dec 2024',
    details: [
      'Built a two-pass assembler and emulator in C++17 for the VC370, a 13-opcode accumulator architecture, translating symbolic assembly into 6-digit machine words executed across a 10,000-word memory space.',
      'Implemented a symbol table resolving forward references on the second pass, with four assembler directives (ORG, DC, DS, END) handling program origin, constants, and storage reservation.',
      'Structured the toolchain into 7 components with assemble-time and runtime error detection spanning illegal opcodes, undefined and multiply-defined labels, reserved-word collisions, memory-bound violations, and division by zero.',
    ],
  },
]

export const leadership: TimelineItem[] = [
  {
    title: 'Founding Lead, Google Developer Student Club',
    org: 'Ramapo College',
    range: 'Aug 2023 — May 2025',
    details: [
      "Organized the college's first DevFest for 50+ students, coordinating a keynote and hands-on technical workshops.",
      'Directed a team of 8 to deliver 4+ coding events reaching 100+ total attendees, including a Java workshop.',
    ],
  },
  {
    title: 'Founding President, Computer Science Club',
    org: 'Ramapo College',
    range: 'Apr 2023 — May 2024',
    details: [
      'Founded the club and organized 10+ workshops on React, portfolio development, and collaborative software practices.',
      'Built and maintained the club website in HTML, CSS, and JavaScript, serving events and resources to 200+ students.',
    ],
  },
]

export const resumeSkillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'C++'],
  },
  {
    label: 'Frameworks & Libraries',
    items: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'React Native', 'Expo', 'Drizzle ORM'],
  },
  {
    label: 'Databases & Cloud',
    items: ['PostgreSQL', 'Redis', 'AWS (ECS Fargate, RDS, CDK, ECR)', 'Docker', 'Microsoft Entra ID'],
  },
  {
    label: 'Tools & APIs',
    items: ['Git', 'GitHub Actions', 'Playwright', 'REST APIs', 'OpenAI API', 'Gemini API', 'ExcelJS'],
  },
]

export const services: Service[] = [
  {
    title: 'Full-stack applications',
    description:
      'Build end-to-end web and mobile products with Next.js, React, React Native, TypeScript, FastAPI, and PostgreSQL.',
    icon: 'dev',
  },
  {
    title: 'Retrieval & evaluation systems',
    description:
      'Design source-grounded AI pipelines with embedded knowledge graphs, quantized vector search, claim verification, and automated evaluation harnesses.',
    icon: 'data',
  },
  {
    title: 'Secure internal platforms',
    description:
      'Integrate Microsoft Entra ID SSO, role-based access, automated data pipelines, and AWS cloud infrastructure.',
    icon: 'systems',
  },
  {
    title: 'Technical leadership',
    description:
      'Lead teams, organize developer events, and make complex technical work clear and collaborative.',
    icon: 'leadership',
  },
]

export const testimonials: Testimonial[] = [
  // { name: "Daniel Lewis", avatar: "/assets/images/avatar-1.svg", date: "2021-06-14", text: "Daniel was hired to create a corporate identity. We were very pleased with the work done. He has a lot of experience and is very concerned about the needs of the client.", },
  // { name: "Jessica Miller", avatar: "/assets/images/avatar-2.svg", date: "2021-05-28", text: "Daniel took a complex brief and turned it into a clean product experience. The process was collaborative and the outcome was better than expected.", },
  // { name: "Emily Evans", avatar: "/assets/images/avatar-3.svg", date: "2021-04-18", text: "The attention to detail was impressive, and the final site loads fast while looking sharp on every screen.", },
  // { name: "Henry William", avatar: "/assets/images/avatar-4.svg", date: "2021-03-09", text: "Reliable, organized, and thoughtful. Delivered on time and made the whole build feel smooth.", },
]

export const clients: Client[] = [
  // { name: "client-1", logo: "/assets/images/logo-1.svg" },
  // { name: "client-2", logo: "/assets/images/logo-2.svg" },
  // { name: "client-3", logo: "/assets/images/logo-2.svg" },
  // { name: "client-4", logo: "/assets/images/logo-4.svg" },
  // { name: "client-5", logo: "/assets/images/logo-5.svg" },
  // { name: "client-6", logo: "/assets/images/logo-6.svg" },
]

export const projects: Project[] = [
  {
    title: 'RockyGPT: Campus AI Chatbot',
    category: 'Web development',
    period: 'Jan 2026 — Present',
    description:
      'Source-grounded Ramapo campus assistant in Next.js, React, and FastAPI (Python) using server-sent events and an embedded ~6 MB LadybugDB knowledge graph (avoiding live scraping at runtime). Implemented a custom int8 vector index shrinking 47,000 embeddings by 75% with 99.5% top-10 recall within 512 MB of RAM, redesigned answer generation to cut cost by 46.7% and raise dual-grader acceptance from 66.7% to 78% across 150 benchmark runs, and built 2,100+ automated tests.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'LadybugDB',
      'Cloudflare R2',
      'OpenAI API',
    ],
    image: '/assets/images/projects/RockyGPT/thumbnail.png',
    status: 'In Progress',
    links: [
      {
        label: 'Live site',
        href: 'https://rockygpt.danielrajakumar.com/',
      },
    ],
  },
  {
    title: 'ScoreBiteZ: Restaurant Deals App',
    category: 'Applications',
    period: 'Nov 2026 — Present',
    description:
      'Shipped a restaurant deals app to the iOS App Store using React Native, Expo, and TypeScript (plus an Android build), with EAS Update over-the-air releases, saved restaurant preferences, and daily push notifications. Backed by an Express and Upstash Redis REST API with write locking and an automated daily Gemini + Vercel Cron pipeline verifying offers against official restaurant sources.',
    tech: [
      'React Native',
      'Expo',
      'TypeScript',
      'Express',
      'Upstash Redis',
      'Gemini API',
      'Vercel Cron',
    ],
    image: '/assets/images/projects/ScoreBiteZ/thumbnail.png',
    status: 'Shipped',
    links: [
      {
        label: 'Live site',
        href: 'https://scorebitez.app',
      },
    ],
    screenshots: [
      {
        src: '/assets/images/projects/ScoreBiteZ/1-deals.png',
        caption: 'Active Deals Feed',
      },
      {
        src: '/assets/images/projects/ScoreBiteZ/2-picker.png',
        caption: 'Restaurant Preferences Picker',
      },
      {
        src: '/assets/images/projects/ScoreBiteZ/3-coming-up.png',
        caption: 'Upcoming Deals Schedule',
      },
      {
        src: '/assets/images/projects/ScoreBiteZ/4-notifications.png',
        caption: 'Daily Push Notification Settings',
      },
      {
        src: '/assets/images/projects/ScoreBiteZ/5-dark.png',
        caption: 'Dark Mode Experience',
      },
    ],
  },
  {
    title: 'Bubble PoppAR',
    category: 'Applications',
    period: 'Feb 2026',
    description:
      'Finished runner-up at HackRamapo 2026, an MLH Official 2026 Season event, with a six-hour prototype built with one teammate, then rebuilt and expanded it solo. This two-player webcam game uses MediaPipe for hand and eye gesture tracking, Three.js for rendering, WebRTC for video streaming, and Express + Socket.IO for real-time multiplayer with server-authoritative scoring.',
    tech: [
      'TypeScript',
      'Next.js',
      'React',
      'MediaPipe',
      'Three.js',
      'WebRTC',
      'Express',
      'Socket.IO',
      'Docker',
    ],
    image: '/assets/images/projects/BubblePoppAR/thumbnail_v16.png',
    links: [
      {
        label: 'Live site',
        href: 'https://ramapohack2026.onrender.com',
      },
      {
        label: 'Source code',
        href: 'https://github.com/daniel-rajakumar/Bubble-PoppAR',
      },
    ],
    screenshots: [
      {
        src: '/assets/images/projects/BubblePoppAR/screenshot_3.png',
        caption: 'Match Lobby & Camera Connection',
      },
      {
        src: '/assets/images/projects/BubblePoppAR/screenshot_2.png',
        caption: 'Mission Setup Room',
      },
      {
        src: '/assets/images/projects/BubblePoppAR/screenshot_1.png',
        caption: 'Live Gameplay - Target Hunt',
      },
    ],
  },
  {
    title: 'VC370 Assembler and Emulator',
    category: 'Applications',
    period: 'Oct 2024 — Dec 2024',
    description:
      'Built a two-pass assembler and emulator in C++17 for the VC370, a 13-opcode accumulator architecture, translating symbolic assembly into 6-digit machine words across a 10,000-word memory space. The seven-component toolchain resolves forward references and detects illegal opcodes, undefined and multiply-defined labels, memory-bound violations, and division by zero.',
    caseStudyPath: '/case-study/assembler-emulator.md',
    tech: ['C++17', 'Assembly', 'Systems Programming', 'Make'],
    image: '/assets/images/projects/VC370Assem/thumbnail.png',
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/daniel-rajakumar/VC370',
      },
    ],
    screenshots: [
      {
        src: '/assets/images/projects/VC370Assem/one.png',
        caption: 'Assembler output view',
      },
      {
        src: '/assets/images/projects/VC370Assem/two.png',
        caption: 'Emulator run results',
      },
      {
        src: '/assets/images/projects/VC370Assem/three.png',
        caption: 'Assembler output view',
      },
      {
        src: '/assets/images/projects/VC370Assem/four.png',
        caption: 'Emulator run results',
      },
    ],
  },
  {
    title: 'Canoga Game',
    category: 'Applications',
    period: 'Feb 2025 — May 2025',
    description:
      'Built a multi-platform implementation of the Canoga dice and strategy game with three clients: a browser UI in JavaScript, a command-line version in C++, and a native Android app in Java. Supports multiplayer and a computer opponent.',
    tech: ['Java', 'C++', 'JavaScript', 'Android'],
    image: '/assets/images/projects/CanogaGame/thumbnail.png',
    links: [
      {
        label: 'Live site',
        href: 'https://projects.canogagame.danielrajakumar.com/',
      },
      {
        label: 'Source code',
        href: 'https://github.com/daniel-rajakumar/canoga-game',
      },
    ],
    screenshots: [
      {
        src: '/assets/images/projects/CanogaGame/one.png',
        caption: 'Game board view',
      },
      {
        src: '/assets/images/projects/CanogaGame/two.png',
        caption: 'Multiplayer mode',
      },
      {
        src: '/assets/images/projects/CanogaGame/three.png',
        caption: 'Multiplayer mode',
      },
      {
        src: '/assets/images/projects/CanogaGame/four.png',
        caption: 'Multiplayer mode',
      },
      {
        src: '/assets/images/projects/CanogaGame/five.png',
        caption: 'Multiplayer mode',
      },
      {
        src: '/assets/images/projects/CanogaGame/six.png',
        caption: 'Multiplayer mode',
      },
    ],
  },
  {
    title: 'Ramapo International Street Food Festival 2025 Website',
    category: 'Web development',
    period: 'Apr 2025',
    description:
      'Built a static single-page event site in HTML, CSS, and JavaScript with Bootstrap 4. The site covers the agenda, check-in and token system, food booths, activities, sponsors, and a live countdown banner, and is hosted on Netlify.',
    tech: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'jQuery', 'Netlify'],
    image: '/assets/images/projects/ISFF25/thumbnail.png',
    links: [
      {
        label: 'Live site',
        href: 'https://projects.isff25.danielrajakumar.com/',
      },
      {
        label: 'Source code',
        href: 'https://github.com/RCNJ-Computer-Science-Club/ISFF25',
      },
    ],
    screenshots: [
      {
        src: '/assets/images/projects/ISFF25/one.png',
        caption: 'Homepage view',
      },
      {
        src: '/assets/images/projects/ISFF25/two.png',
        caption: 'Event schedule section',
      },
      {
        src: '/assets/images/projects/ISFF25/three.png',
        caption: 'Vendor information page',
      },
      {
        src: '/assets/images/projects/ISFF25/four.png',
        caption: 'Contact form view',
      },
      {
        src: '/assets/images/projects/ISFF25/five.png',
        caption: 'Responsive design on mobile',
      },
    ],
  },
  {
    title: 'Social Media Engagement Analysis',
    category: 'Other',
    period: 'Fall 2024',
    description:
      'Analyzed 250+ Instagram posts with Random Forest, Gradient Boosting, and KNN models, reaching up to 88% classification accuracy and visualizing the posting patterns that most influenced engagement.',
    tech: ['Python', 'Pandas', 'Scikit-learn'],
    image:
      '/assets/images/projects/SocialMediaEngagementAnalysis/thumbnail.png',
    links: [
      {
        label: 'Jupyter Notebook',
        href: 'https://colab.research.google.com/drive/1hl8U_H2wvaPor3S9I9ANfC1QrbbEEJK-?usp=sharing',
      },
    ],
    screenshots: [
      {
        src: '/assets/images/projects/SocialMediaEngagementAnalysis/one.png',
        caption: 'Project screenshot',
      },
      {
        src: '/assets/images/projects/SocialMediaEngagementAnalysis/two.png',
        caption: 'Data visualization example',
      },
      {
        src: '/assets/images/projects/SocialMediaEngagementAnalysis/three.png',
        caption: 'Model accuracy results',
      },
      {
        src: '/assets/images/projects/SocialMediaEngagementAnalysis/four.png',
        caption: 'Feature importance analysis',
      },
      {
        src: '/assets/images/projects/SocialMediaEngagementAnalysis/five.png',
        caption: 'Engagement prediction results',
      },
    ],
  },
]

export const blogPosts: BlogPost[] = [
  // { title: "Design conferences in 2025", category: "Design", date: "2025-02-23", excerpt: "A quick rundown of the events I am tracking this year.", image: "/assets/images/blog-1.svg", },
  // { title: "Best fonts every designer uses", category: "Design", date: "2025-02-16", excerpt: "A short list of typefaces that work across web and print.", image: "/assets/images/blog-2.svg", },
  // { title: "Building with intent", category: "Product", date: "2025-01-30", excerpt: "How I keep projects tight, useful, and easy to ship.", image: "/assets/images/blog-3.svg", },
]

export const hasBlogPosts = blogPosts.length > 0
