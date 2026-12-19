export interface WorkStudy {
  id: 'study-planner' | 'weather-dashboard' | 'finance-tracker';
  number: string;
  title: string;
  category: string;
  filterKey: 'web' | 'react' | 'ui';
  year: string;
  shortDescription: string;
  overview: string;
  objective: string;
  tools: string[];
  processNotes: string[];
  sampleUrl: string;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'work', label: 'PROJECTS', href: '#work' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'process', label: 'PROCESS', href: '#process' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;

export const WORK_STUDIES: WorkStudy[] = [
  {
    id: 'study-planner',
    number: '01',
    title: 'Smart Study Planner',
    category: 'Web App',
    filterKey: 'web',
    year: '2026',
    shortDescription:
      'A student-focused planner to organize weekly study blocks, track assignments, and monitor daily progress.',
    overview:
      'Built to make exam preparation calmer and more structured, Smart Study Planner combines a clean weekly calendar strip with prioritized daily tasks and a clear completion meter.',
    objective:
      'Practice clean HTML/CSS layout hierarchy, DOM updates, and local state persistence without clutter.',
    tools: ['HTML5', 'CSS3', 'JavaScript'],
    processNotes: [
      'Designed a calm weekly block layout readable on laptops and phones',
      'Added interactive task checklists with instant progress feedback',
      'Kept typography and spacing consistent across every panel',
    ],
    sampleUrl: 'https://github.com/',
  },
  {
    id: 'weather-dashboard',
    number: '02',
    title: 'Weather Dashboard',
    category: 'React & API',
    filterKey: 'react',
    year: '2026',
    shortDescription:
      'A responsive weather interface that presents current conditions, humidity, wind, and hourly forecasts clearly.',
    overview:
      'Weather Dashboard strips away crowded forecast widgets to foreground the numbers students check before heading to campus: temperature, feels-like reading, humidity, and hourly shifts.',
    objective:
      'Learn component composition in React, clean data visualization, and responsive grid design.',
    tools: ['React', 'JavaScript', 'REST API'],
    processNotes: [
      'Structured reusable UI components for metrics and hourly slots',
      'Focused on high-contrast legibility for quick glances on mobile',
      'Designed clean loading and empty-state layouts',
    ],
    sampleUrl: 'https://github.com/',
  },
  {
    id: 'finance-tracker',
    number: '03',
    title: 'Personal Finance Tracker',
    category: 'UI & Data',
    filterKey: 'ui',
    year: '2025',
    shortDescription:
      'A student-friendly expense tracker for logging daily spending, organizing categories, and managing monthly budgets.',
    overview:
      'Designed around everyday student budgets, this concept turns raw spending entries into clear category breakdowns, recent transaction logs, and a visual weekly rhythm chart.',
    objective:
      'Explore readable data presentation, balanced color accents, and intuitive form/list organization.',
    tools: ['JavaScript', 'UI Design', 'Charts'],
    processNotes: [
      'Grouped expenses into four everyday student categories',
      'Paired balance summaries with compact weekly spending bars',
      'Used accessible contrast to separate income from expenses',
    ],
    sampleUrl: 'https://github.com/',
  },
];

export const CAPABILITIES = [
  'HTML5 & Semantic Markup',
  'CSS3 & Responsive Layouts',
  'JavaScript (ES6+)',
  'React Basics',
  'UI/UX Fundamentals',
  'Design Systems',
  'Creative Coding',
  'Problem Solving',
] as const;

export const TOOLS_OF_INTEREST = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Python',
  'Figma',
  'Three.js',
  'Git & GitHub',
] as const;

export const PROCESS_STAGES = [
  {
    number: '01',
    title: 'PLAN',
    description:
      'Define what the project should solve and sketch a clear top-to-bottom layout.',
  },
  {
    number: '02',
    title: 'DESIGN',
    description:
      'Choose readable typography, balanced spacing, and accessible color contrast.',
  },
  {
    number: '03',
    title: 'BUILD',
    description:
      'Write clean, responsive components and add purposeful interactive details.',
  },
  {
    number: '04',
    title: 'REFINE',
    description:
      'Test across laptop and phone screens, polish interactions, and ship cleanly.',
  },
] as const;

export const CONTACT_EMAIL = 'hello@apexdev.example.com';

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
] as const;
