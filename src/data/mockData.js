export const STUDENT_PROFILE = {
  name: 'Maya Lin',
  initials: 'ML',
  university: 'UC Berkeley',
  gradShort: "'27",
  gradFull: 'Class of 2027',
  degree: 'B.S. Computer Science',
  universityAndMajor: 'UC Berkeley — B.S. Computer Science',
  expectedGraduation: 'May 2027 (Junior)',
  email: 'maya.lin@berkeley.edu',
  githubHandle: 'mayalin-dev',
  githubUrl: 'github.com/mayalin-dev',
  readinessScore: 78,
  readinessDelta: '+6% mo',
  targetRole: 'Frontend Engineer',
  trackLabel: 'Primary track · Spring 2027',
  streakDays: 14,
  weeklyGoalHours: 5.0,
  weeklyLoggedHours: 4.5,
  matchingInternshipsCount: 12,
  remainingSkillGaps: 2,
  reposScanned: 38,
  commitsThisYear: 412,
  lastSynced: 'Synced 2h ago',
  avatarUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDCgIZ71yQC7UPe-3IHC5fAyG2Lv1fe0kyscCasTv9vAVxBG1QlEfDxMneelY0mCUYqVVGLYMGrtf_481PL7I3GLaq3Tf-rOGs5RQmiW3cYTt1nMCuUnem-Gku7qaXtkvmAjGWb1pUAfDZCtSRiKa287N1KwIpanfSFcE-LegQqxjZRClDq7oXo2Ie_NHHLfeFIOcHaFizOGEvXydBoscYsTgkKwT2k7pkPNs4bHojnhWNoyb0omRNO',
  coachAvatarUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBLD1EnMH9TnYcqDUUOWk7Z5XD8jMsXAZc3eabitHsNqR_jG_Yzc2jJaf8Tun5ef9fldwTpJISOcUUSpzBd0Ws4JMRVugtA24KNH_FfmNR-Z_shBKm8ppW4Ge-AIl87zNArO9vaAFAzTU2ePQ_RTYgu72CPQaUOcVKXn3qEP2t6OqCn3EdLAmSlBjtTVbHOIvQs7RT38nRp5H8s4sIGPZv4QahnKv73ZGE_0v8HqVm5C-3iclA',
  resume: {
    fileName: 'Maya_Lin_Resume_2027.pdf',
    atsScore: 88,
    updatedAt: 'Dec 5',
  },
};

export const ONBOARDING_ROLES = [
  {
    id: 'frontend',
    title: 'Frontend Engineer',
    description: 'React, TypeScript, UI architecture, web performance',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Engineer',
    description: 'React, Node.js, PostgreSQL, REST & GraphQL APIs',
  },
  {
    id: 'backend',
    title: 'Backend Engineer',
    description: 'Go, Python, distributed systems, cloud infrastructure',
  },
  {
    id: 'ml',
    title: 'ML / Data Engineer',
    description: 'Python, PyTorch, SQL pipelines, model evaluation',
  },
];

export const SKILL_GAPS = [
  {
    id: 'css-tailwind',
    name: 'CSS & Tailwind Layout',
    current: 91,
    target: 80,
    status: 'exceeds',
  },
  {
    id: 'react-hooks',
    name: 'React & Hooks',
    current: 86,
    target: 80,
    status: 'exceeds',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    current: 74,
    target: 80,
    status: 'near',
  },
  {
    id: 'testing-ci',
    name: 'Testing & CI (Vitest)',
    current: 52,
    target: 75,
    status: 'gap',
  },
  {
    id: 'system-design',
    name: 'Frontend System Design',
    current: 44,
    target: 70,
    status: 'gap',
  },
];

export const INITIAL_LEARNING_TASKS = [
  {
    id: 'task-1',
    title: 'Review TypeScript Generics & Utility Types',
    meta: '15 min · Roadmap Phase 2',
    minutes: 15,
    completed: true,
    highlight: false,
  },
  {
    id: 'task-2',
    title: 'Push README architecture diagram to campus-map-ui',
    meta: '20 min · GitHub Audit',
    minutes: 20,
    completed: true,
    highlight: false,
  },
  {
    id: 'task-3',
    title: 'Write 5 unit tests with Vitest & Testing Library',
    meta: '25 min · Closes Testing gap',
    minutes: 25,
    completed: false,
    highlight: true,
  },
  {
    id: 'task-4',
    title: 'Practice 15-min behavioral prompt with AI Coach',
    meta: '20 min · Interview Prep',
    minutes: 20,
    completed: false,
    highlight: false,
  },
];

export const WEEKLY_STREAK_DAYS = [
  { short: 'M', active: true, current: false },
  { short: 'T', active: true, current: false },
  { short: 'W', active: true, current: false },
  { short: 'T', active: true, current: false },
  { short: 'F', active: true, current: true },
  { short: 'S', active: false, current: false },
  { short: 'S', active: false, current: false },
];

export const WEEKLY_ACTIVITY = [
  { day: 'Mon', hours: 0.8, label: '0.8h', tone: 'soft' },
  { day: 'Tue', hours: 1.1, label: '1.1h', tone: 'primary' },
  { day: 'Wed', hours: 0.6, label: '0.6h', tone: 'soft' },
  { day: 'Thu', hours: 1.2, label: '1.2h', tone: 'primary' },
  { day: 'Fri', hours: 0.8, label: '0.8h', tone: 'accent', isToday: true },
  { day: 'Sat', hours: 0, label: '0h', tone: 'muted' },
  { day: 'Sun', hours: 0, label: '0h', tone: 'muted' },
];

export const RECENT_ASSESSMENTS = [
  {
    id: 'react-hooks',
    title: 'React Hooks & State Patterns',
    meta: 'Completed Dec 8 · 18/20 correct',
    score: 90,
    badgeVariant: 'success',
  },
  {
    id: 'ts-types',
    title: 'TypeScript Type System',
    meta: 'Completed Dec 3 · 15/20 correct',
    score: 75,
    badgeVariant: 'indigo',
  },
  {
    id: 'a11y',
    title: 'Web Accessibility & Semantics',
    meta: 'Completed Nov 27 · 17/20 correct',
    score: 85,
    badgeVariant: 'success',
  },
];

export const ASSESSMENT_QUESTIONS = [
  {
    id: 'q7',
    number: 7,
    total: 15,
    remainingMinutes: 11,
    progress: 47,
    moduleTitle: 'Testing & CI/CD for Frontend',
    prompt:
      'When testing a React component that fetches data on mount with React Testing Library, which query pattern best avoids flaky race conditions?',
    options: [
      {
        id: 'a',
        parts: [
          { type: 'text', value: 'Use ' },
          { type: 'code', value: 'getByText()' },
          { type: 'text', value: ' immediately after ' },
          { type: 'code', value: 'render()' },
          { type: 'text', value: ' with a fixed ' },
          { type: 'code', value: 'setTimeout' },
          { type: 'text', value: '.' },
        ],
      },
      {
        id: 'b',
        parts: [
          { type: 'text', value: 'Await ' },
          { type: 'code', value: 'findByRole()' },
          { type: 'text', value: ' or ' },
          { type: 'code', value: 'findByText()' },
          { type: 'text', value: ' with mocked network responses via MSW.' },
        ],
      },
      {
        id: 'c',
        parts: [
          { type: 'text', value: 'Inspect component internal state directly using ' },
          { type: 'code', value: 'act()' },
          { type: 'text', value: ' and spy on ' },
          { type: 'code', value: 'useEffect' },
          { type: 'text', value: '.' },
        ],
      },
    ],
    defaultSelected: 'b',
  },
  {
    id: 'q8',
    number: 8,
    total: 15,
    remainingMinutes: 10,
    progress: 53,
    moduleTitle: 'Testing & CI/CD for Frontend',
    prompt:
      'In a GitHub Actions workflow for a Vite + React repository, which step sequence provides the fastest reliable feedback before merging a pull request?',
    options: [
      {
        id: 'a',
        parts: [
          { type: 'text', value: 'Run ' },
          { type: 'code', value: 'pnpm install --frozen-lockfile' },
          { type: 'text', value: ', lint, unit tests via ' },
          { type: 'code', value: 'vitest run' },
          { type: 'text', value: ', and production build check.' },
        ],
      },
      {
        id: 'b',
        parts: [
          { type: 'text', value: 'Deploy to staging first and manually inspect browser console warnings.' },
        ],
      },
      {
        id: 'c',
        parts: [
          { type: 'text', value: 'Skip lockfile verification and run tests only on the ' },
          { type: 'code', value: 'main' },
          { type: 'text', value: ' branch after merge.' },
        ],
      },
    ],
    defaultSelected: 'a',
  },
];

export const ASSESSMENT_MODULES = [
  {
    id: 'sys-design',
    title: 'Frontend System Design',
    subtitle: '25 min · 16 questions',
    badge: 'Recommended',
    badgeVariant: 'warning',
    description:
      'Caching, state normalization, and performance budgets for large web apps.',
    actionLabel: 'Start Assessment',
    actionVariant: 'primary',
  },
  {
    id: 'react-state',
    title: 'React & State Patterns',
    subtitle: 'Completed Dec 8',
    badge: '90%',
    badgeVariant: 'success',
    description:
      'Verified proficiency in hooks, context boundaries, and async data flows.',
    actionLabel: 'Review Answers',
    actionVariant: 'secondary',
  },
  {
    id: 'ts-system',
    title: 'TypeScript Type System',
    subtitle: 'Completed Dec 3',
    badge: '75%',
    badgeVariant: 'indigo',
    description:
      'Discriminated unions, generics, and strict API response typing.',
    actionLabel: 'Retake Module',
    actionVariant: 'secondary',
  },
];

export const ROADMAP_PHASES = [
  {
    id: 'phase-1',
    title: 'Phase 1: Core React & TypeScript Foundations',
    subtitle: 'Weeks 1–2 · 4 of 4 milestones completed',
    status: 'Completed',
    milestones: [],
  },
  {
    id: 'phase-2',
    title: 'Phase 2: Production Testing, CI/CD & Portfolio Polish',
    subtitle: 'Weeks 3–5 · Currently active · +11% Readiness Score impact',
    status: 'In Progress',
    milestones: [
      {
        id: 'm1',
        title: 'Add architecture diagram to campus-map-ui',
        subtitle: 'GitHub repo audit passed',
        state: 'done',
        statusLabel: 'Done',
      },
      {
        id: 'm2',
        title: 'Write 5 Vitest + MSW integration tests',
        subtitle: 'Closes Testing & CI skill gap · 25 min',
        state: 'active',
        statusLabel: 'Resume',
      },
      {
        id: 'm3',
        title: 'Configure GitHub Actions lint & test workflow',
        subtitle: 'Hands-on repo lab · 30 min',
        state: 'next',
        statusLabel: 'Next',
      },
      {
        id: 'm4',
        title: 'Pass Testing & CI Verification Quiz',
        subtitle: '15 questions · Unlocks 85%+ Job Matches',
        state: 'locked',
        statusLabel: 'Locked',
      },
    ],
  },
  {
    id: 'phase-3',
    title: 'Phase 3: Frontend System Design & Mock Interviews',
    subtitle: 'Weeks 6–8 · 5 milestones · Starts Dec 22',
    status: 'Upcoming',
    milestones: [],
  },
];

export const INITIAL_COACH_MESSAGES = [
  {
    id: 'msg-1',
    sender: 'user',
    text: "I'm applying for the Frontend Engineering Intern role at Linear next week. What's the highest-impact thing I should improve on my GitHub first?",
  },
  {
    id: 'msg-2',
    sender: 'coach',
    repoHighlight: 'campus-map-ui',
    matchPct: '92% match',
    paragraphs: [
      'Your campus-map-ui repo already shows strong React & TypeScript fundamentals, which puts you at a 92% match.',
      'The fastest win before applying is adding 5 integration tests for your search filter and route state using Vitest + MSW. That directly addresses your 52% Testing score and gives interviewers a concrete quality signal.',
    ],
    actions: [
      'Draft resume bullet for this repo',
      'Start 15-min mock interview',
    ],
  },
];

export const QUICK_COACH_PROMPTS = [
  'Critique my 3 React project bullets for ATS keywords',
  'Run a 15-min Frontend System Design drill',
  'Compare my GitHub with Stripe intern expectations',
];

export const JOB_MATCHES = [
  {
    id: 'linear-fe',
    title: 'Frontend Engineering Intern',
    company: 'Linear',
    location: 'San Francisco, CA (Hybrid)',
    compensation: '$52/hr',
    matchScore: 92,
    matchVariant: 'success',
    category: 'internship',
    workMode: 'hybrid',
    summary:
      'Strong alignment with your React Hooks (90%) and CSS/Tailwind (91%) scores. Add 5 Vitest tests to maximize interview odds.',
    tags: [
      { label: 'React', variant: 'neutral' },
      { label: 'TypeScript', variant: 'neutral' },
      { label: 'Gap: Testing', variant: 'warning' },
    ],
    deadline: 'Closes Jan 18',
    ctaLabel: 'Apply with Tailored Resume',
    ctaVariant: 'primary',
  },
  {
    id: 'figma-web',
    title: 'Software Engineer Intern, Web',
    company: 'Figma',
    location: 'San Francisco, CA',
    compensation: '$55/hr',
    matchScore: 87,
    matchVariant: 'success',
    category: 'internship',
    workMode: 'onsite',
    summary:
      'Matches your campus-map-ui canvas rendering work and Web Accessibility score (85%).',
    tags: [
      { label: 'TypeScript', variant: 'neutral' },
      { label: 'Accessibility', variant: 'neutral' },
      { label: 'GitHub Highlight', variant: 'indigo' },
    ],
    deadline: 'Closes Jan 24',
    ctaLabel: 'Apply with Tailored Resume',
    ctaVariant: 'primary',
  },
  {
    id: 'vercel-ui',
    title: 'UI Engineering Intern',
    company: 'Vercel',
    location: 'Remote (US)',
    compensation: '$50/hr',
    matchScore: 83,
    matchVariant: 'indigo',
    category: 'internship',
    workMode: 'remote',
    summary:
      'Great fit for your React & Tailwind craft. Complete Phase 3 System Design to reach 90%+.',
    tags: [
      { label: 'Next.js', variant: 'neutral' },
      { label: 'Design Systems', variant: 'neutral' },
    ],
    deadline: 'Closes Feb 2',
    ctaLabel: 'Save for After Phase 2',
    ctaVariant: 'secondary',
  },
  {
    id: 'notion-fs',
    title: 'Full-Stack Product Intern',
    company: 'Notion',
    location: 'San Francisco, CA',
    compensation: '$54/hr',
    matchScore: 79,
    matchVariant: 'indigo',
    category: 'internship',
    workMode: 'onsite',
    summary:
      'Frontend skills exceed bar; Node.js APIs (58%) is slightly below target threshold.',
    tags: [
      { label: 'React', variant: 'neutral' },
      { label: 'Gap: Node.js', variant: 'warning' },
    ],
    deadline: 'Closes Feb 10',
    ctaLabel: 'View Skill Prep',
    ctaVariant: 'secondary',
  },
];

export const GITHUB_REPOS = [
  {
    id: 'campus-map-ui',
    name: 'campus-map-ui',
    details: 'TypeScript · React · Clean component architecture & README diagram',
    status: 'Strong',
    statusVariant: 'success',
  },
  {
    id: 'study-sync-api',
    name: 'study-sync-api',
    details: 'Node.js · Express · Add integration tests to lift backend readiness',
    status: 'Needs Tests',
    statusVariant: 'indigo',
  },
];

export const VERIFIED_SKILLS = [
  { label: 'React (90%)', highlighted: true },
  { label: 'CSS & Tailwind (91%)', highlighted: true },
  { label: 'Accessibility (85%)', highlighted: true },
  { label: 'TypeScript (75%)', highlighted: false },
  { label: 'Node.js (58%)', highlighted: false },
];
