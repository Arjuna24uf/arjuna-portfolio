// ============================================================
//  Semua konten portfolio ada di sini. Edit file ini saja
//  kalau mau ganti teks, link, project, dll.
// ============================================================

// Isi dengan Access Key dari https://web3forms.com agar form kontak
// mengirim langsung ke email. Jika kosong, form akan membuka WhatsApp.
export const WEB3FORMS_KEY = ''

export const profile = {
  name: 'Arjuna Rauf Surya Putra',
  shortName: 'ARJUNA',
  role: 'Informatics Student',
  roles: [
    'Informatics Student',
    'AI-Assisted Product Builder',
    'Manual QA & UI/UX Direction',
    'Content Creator & PT',
  ],
  intro:
    'an Informatics Student building real-world web products — combining product thinking, hands-on QA testing, UI/UX direction, and digital storytelling.',
  availability: 'Open for Internship, Entry-Level & Freelance',
  email: 'arjunarauf05@gmail.com',
  phone: '+62 878-1974-3600',
  whatsapp: '6287819743600',
  location: 'Kunciran Indah, Pinang, Tangerang',
  cv: '/files/CV-Arjuna-Rauf.pdf',
}

export const socials = [
  { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@arjuna.r_01' },
  { name: 'YouTube', icon: 'youtube', url: 'https://youtube.com/@a4a-ai' },
  { name: 'GitHub', icon: 'github', url: 'https://github.com/Arjuna24uf' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/arjuna-rauf-surya-putra-25730a310' },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/4rjuna_r' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  text: [
    'An Informatics Engineering student at Universitas Pamulang (UNPAM) who turns real everyday problems into live, usable web products — from a class workspace actively used by classmates to a workshop POS system and an offline-first finance PWA.',
    'Outside building digital products, I coach members as a Personal Trainer at AkhibroGYM and grow audiences as a Content Creator on YouTube & TikTok. Discipline from the gym, storytelling from content, and structured problem-solving from tech — that is how I ship.',
  ],
  cards: [
    { icon: 'cap', title: 'Education', text: 'Universitas Pamulang — S1 Informatics Engineering' },
    { icon: 'code', title: 'Focus', text: 'Web Products, UI/UX Direction & Manual QA' },
    { icon: 'star', title: 'Personal Interest', text: 'Fitness & Sports, Content Creation, 3D Visuals' },
  ],
  stats: [
    { value: 40.6, suffix: 'K+', decimals: 1, label: 'YouTube Subscribers' },
    { value: 1, suffix: 'M+', decimals: 0, label: 'TikTok Likes' },
    { value: 6, suffix: '+', decimals: 0, label: 'Live Web Products' },
    { value: 16, suffix: '+', decimals: 0, label: 'Active Student Users' },
  ],
}

export const experiences = [
  {
    period: 'Sep 2025 — Present',
    role: 'Cashier & Personal Trainer',
    company: 'AkhibroGYM',
    type: 'Part-time',
    points: [
      'Handled payment transactions, member administration, and training schedules.',
      'Provided training consultations, coaching, and membership promotion to improve retention.',
      'Built an internal web dashboard (CoachArjuna) to streamline my own client workout logs and session quotas.',
    ],
  },
  {
    period: 'Ongoing',
    role: 'Digital Content Creator',
    company: 'YouTube & TikTok',
    type: 'Self-employed',
    points: [
      'Grew YouTube @a4a-ai to 40.6K+ subscribers through AI-assisted animated storytelling.',
      'Built TikTok @arjuna.r_01 to 23.4K+ followers and 1M+ likes (top video reaching 2M views).',
      'Managed end-to-end scripting, video editing, social media analytics, and personal branding.',
    ],
  },
  {
    period: 'Sep 2024 — Jan 2025',
    role: 'Cashier & Baker',
    company: 'Rotiboy',
    type: 'Full-time',
    points: [
      'Served customers and handled daily POS sales transactions accurately.',
      'Supported outlet operations, baking prep, and inventory stock management.',
      'Adapted quickly across multiple outlet rotations based on operational demand.',
    ],
  },
  {
    period: 'Oct 2022 — Jan 2023',
    role: 'CCTV Technician (Internship)',
    company: 'Bless CCTV',
    type: 'Internship',
    points: [
      'Installed and maintained CCTV surveillance systems on client sites.',
      'Diagnosed and troubleshot hardware and cabling issues.',
      'Managed technician tool and equipment inventory.',
    ],
  },
  {
    period: 'Jul 2022 — Sep 2022',
    role: 'Cashier & Personal Trainer',
    company: 'AkhibroGYM',
    type: 'Part-time',
    points: [
      'Assisted gym members with transactions, administration, and guided workouts.',
      'Maintained strong member relationships to increase satisfaction and consistency.',
    ],
  },
]

export const education = [
  {
    period: '2025 — Present',
    title: 'S1 Informatics Engineering',
    place: 'Universitas Pamulang (UNPAM) — Reguler A',
    text: 'Active in Informatics Study Club. Coursework includes Algorithms & Programming II, Data Structures (C++), Computer Networks, Statistics & Probability, and Discrete Math.',
  },
  {
    period: '2021 — 2024',
    title: 'Computer & Network Engineering (TKJ)',
    place: 'SMK KI Hajar Dewantoro',
    text: 'Built strong foundations in computer networking, hardware installation, and practical troubleshooting.',
  },
]

export const projects = [
  {
    id: 'unitrack',
    featured: true,
    category: 'Web App',
    title: 'UniTrack',
    subtitle: 'College & Class Collaboration Workspace',
    badge: '16+ Real Users',
    badgeTone: 'red',
    spotlightTag: 'Flagship 01 • Live Class Product',
    impact: 'Actively used by 16+ UNPAM classmates',
    image: '/images/project-unitrack.jpg',
    gallery: [{ src: '/images/project-unitrack.jpg', label: 'Dashboard' }],
    description:
      'One Class. One Workspace. Everything Organized. A full-stack academic productivity workspace built for real university classes — uniting task deadlines, drag-and-drop Kanban boards, schedules, group projects, and class announcements.',
    features: [
      'Role-based access (Class Admin, Group Leader, Student) with NIM + JWT httpOnly auth',
      '4-column Kanban board (@dnd-kit), personal task tracker, and academic calendar',
      'Class workspace with invite codes, NIM whitelist approval, Q&A discussions & resources',
      'Deployed on Vercel (Singapore sin1) + Neon PostgreSQL for low-latency class usage',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Hono', 'Zustand', 'Prisma', 'Neon Postgres'],
    demo: 'https://unitrack-jade.vercel.app',
    repo: null,
  },
  {
    id: 'servisin',
    featured: true,
    category: 'Web App',
    title: 'SERVISIN',
    subtitle: 'Car Workshop & POS Management System',
    badge: '168 Auto Tests',
    badgeTone: 'green',
    spotlightTag: 'Flagship 02 • Full-Stack POS & Algorithm Lab',
    impact: '139 unit + 29 E2E tests • 10x–53x faster latency',
    image: '/images/project-servisin.png',
    gallery: [
      { src: '/images/project-servisin.png', label: 'Dashboard' },
      { src: '/images/project-servisin-kanban.png', label: 'Kanban WO' },
      { src: '/images/project-servisin-lab.png', label: 'Bubble Sort Lab' },
    ],
    description:
      'Modern car workshop management & POS platform featuring vehicle intake, Kanban work orders with customer approval, 80mm thermal receipts, non-negative sparepart inventory, financial reports, and an interactive Bubble Sort visualization lab.',
    features: [
      'Server-side RBAC (Admin vs Cashier), JWT auth, and Command Palette (Ctrl + K)',
      'Manual Bubble Sort algorithm (zero Array.sort) with step-by-step interactive lab',
      'Centralized Regex validation (plate numbers, VIN, codes) & typed custom exceptions',
      'Verified with 139 Vitest unit tests + 29 Playwright E2E tests across desktop & mobile',
    ],
    tech: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Prisma 7', 'PostgreSQL', 'Vitest', 'Playwright'],
    demo: 'https://servisin-lyart.vercel.app',
    repo: 'https://github.com/Arjuna24uf/servisin',
  },
  {
    id: 'saldoin',
    featured: true,
    category: 'Web App',
    title: 'SALDOIN',
    subtitle: 'Local-First Personal Finance & Wealth PWA',
    badge: 'Offline PWA',
    badgeTone: 'blue',
    spotlightTag: 'Flagship 03 • Offline-First Finance PWA',
    impact: '8 finance modules • 62 tests • Daily personal use',
    image: '/images/project-saldoin.png',
    gallery: [
      { src: '/images/project-saldoin.png', label: 'Dark Dashboard' },
      { src: '/images/project-saldoin-reports.png', label: 'Financial Reports' },
    ],
    description:
      'A privacy-first, offline-capable personal finance PWA engineered with double-entry accounting and IndexedDB — tracking net worth, safe-to-spend balance, investments, assets, goals, debts, and financial health scores.',
    features: [
      '8 complete modules: Dashboard, Transactions, Goals, Investments, Assets, Debts, Reports & Settings',
      'Local-first persistence via Dexie.js (IndexedDB) + installable PWA Service Worker',
      'Financial Health Score engine, dark/light themes, and interactive Recharts analytics',
      '62 automated tests ensuring double-entry balance integrity and safe universal editing',
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Dexie.js', 'Recharts', 'Vitest'],
    demo: 'https://saldoin-two.vercel.app',
    repo: null,
  },
  {
    id: 'coacharjuna',
    category: 'Web App',
    title: 'CoachArjuna',
    subtitle: 'Personal Trainer Management System',
    badge: 'Deployed',
    badgeTone: 'green',
    impact: 'Built for my own coaching workflow',
    image: '/images/project-coacharjuna.jpg',
    gallery: [{ src: '/images/project-coacharjuna.jpg', label: 'PT Dashboard' }],
    description:
      'A dashboard I built to solve my own problem as a Personal Trainer — tracking active clients, daily sessions, structured workout logs, lifting volume, and package quotas in one place.',
    features: [
      'Live KPI cards: active clients, today’s sessions, workout logs, and low-quota alerts',
      'Fast structured workout logger — exercise, sets, reps, load (kg), and tempo',
      'Client progress ring showing session quota and total lifting volume',
      'Training schedules, package tracking, and renewal reminders',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Vercel'],
    demo: 'https://coach-arjuna-pt-management-system.vercel.app/',
    repo: null,
  },
  {
    id: 'isc',
    category: 'Website',
    title: 'Informatics Study Club',
    subtitle: 'Campus Organization Website',
    badge: 'Organization',
    badgeTone: 'blue',
    impact: 'UNPAM Informatics student community',
    image: '/images/project-isc.jpg',
    gallery: [{ src: '/images/project-isc.jpg', label: 'Landing Page' }],
    description:
      'Profile website for our campus Informatics Study Club — “Bersama, Berkembang, Berdampak.” Showcasing vision, mission, divisions, and member recruitment.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    demo: 'https://arjuna24uf.github.io/ISC_Profile/',
    repo: 'https://github.com/Arjuna24uf/ISC_Profile',
  },
  {
    id: 'xfitness',
    category: 'Website',
    title: 'X-Fitness',
    subtitle: 'Gym Landing Page',
    badge: 'Landing Page',
    badgeTone: 'purple',
    impact: 'High-contrast fitness brand concept',
    image: '/images/project-xfitness.jpg',
    gallery: [{ src: '/images/project-xfitness.jpg', label: 'Hero Showcase' }],
    description:
      'High-energy dark & neon landing page for a gym — highlighting training programs, coaches, membership pricing, and clear join CTAs.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    demo: 'https://arjuna24uf.github.io/X-Fitnes/',
    repo: 'https://github.com/Arjuna24uf/X-Fitnes',
  },
  {
    id: 'a4a',
    category: 'Content',
    title: 'A4A-AI',
    subtitle: 'YouTube Channel — AI Animation',
    badge: '40.6K+ Subs',
    badgeTone: 'red',
    visual: 'youtube',
    impact: 'Grown organically from zero',
    description:
      'AI-generated animated storytelling channel. Handling concept, scripting, AI visual generation, video editing, and audience growth from scratch.',
    tech: ['AI Tools', 'Video Editing', 'Storytelling', 'YouTube Analytics'],
    demo: 'https://youtube.com/@a4a-ai',
    repo: null,
  },
  {
    id: 'tiktok',
    category: 'Content',
    title: '@arjuna.r_01',
    subtitle: 'TikTok — Fitness Content',
    badge: '1M+ Likes',
    badgeTone: 'red',
    visual: 'tiktok',
    impact: '23.4K+ followers • 2M top video views',
    description:
      'Natural fitness & gym lifestyle short-form content. Built consistent personal branding with 23.4K+ followers, 1M+ total likes, and a viral 2M-view video.',
    tech: ['Short-form Video', 'Personal Branding', 'Digital Marketing'],
    demo: 'https://www.tiktok.com/@arjuna.r_01',
    repo: null,
  },
]

export const projectFilters = ['All', 'Web App', 'Website', 'Content']

export const skills = {
  productQa: [
    'Product Discovery',
    'UI/UX Visual Direction',
    'Manual QA Testing',
    'Cross-Device & RBAC Testing',
    'Bug Reporting & Triage',
    'Spec-Driven AI Workflow',
    'Vercel & GitHub Pages',
    'Git & GitHub',
  ],
  techStack: [
    'HTML / CSS / JavaScript',
    'TypeScript',
    'React & Next.js',
    'Tailwind CSS',
    'Vite & Three.js / R3F',
    'Node.js & Hono',
    'Prisma & PostgreSQL',
    'Dexie IndexedDB / PWA',
    'Python & C++ (Coursework)',
  ],
  creative: [
    'Video Editing',
    'Content Creation',
    'Social Media Growth',
    'Personal Branding',
    'Basic Digital Marketing',
    'AI Content Tools',
    'Blender 3D & FFmpeg',
  ],
  operations: [
    'Computer Networking (TKJ)',
    'CCTV Installation',
    'Hardware Troubleshooting',
    'Personal Training & Coaching',
    'Customer Service & Sales',
    'POS & Stock Operations',
    'Fast Learner & Discipline',
  ],
}
