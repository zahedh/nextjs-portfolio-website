/** English copy used throughout the UI. */
export const en = {
  // Navigation Labels
  home: 'Home',
  about: 'About',
  skills: 'Skills',
  projects: 'Projects',
  caseStudies: 'Case Studies',
  experience: 'Experience',
  speaking: 'Speaking',
  contact: 'Contact',
  closeMenu: 'Close menu',
  menu: 'Menu',
  theme: 'Theme',
  initials: 'ZH',

  siteMetadata: {
    name: 'Zahed Heidari',
    title: 'Zahed Heidari · Senior Software Engineer',
    pageTitle: '{{page}} | Zahed Heidari',
    description:
      'Senior Software Engineer at Blue Beck. I build full stack web and mobile products, and the AI tooling that helps teams ship them.',
    keywords: [
      'Zahed Heidari',
      'Next.js Portfolio',
      'Senior Software Engineer',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Web Development',
      'Projects',
      'Skills',
      'Resume',
      'Contact',
      'AI',
    ],
    shareImageAlt: 'Zahed Heidari, Senior Software Engineer',
  },

  // Static Home Content
  sectionHeaders: {
    skills: 'What I Work Best With',
    projects: "What I've Worked On",
    caseStudies: 'Case Studies',
    about: 'A Bit About Me',
    experience: "Where I've Worked",
    speaking: "Where I've Spoken",
  },

  heroSection: {
    name: 'Zahed Heidari',
    eyebrow: 'Senior Software Engineer · Blue Beck',
    headline: 'Over a million users. {{years}} years shipping.',
    supportingText:
      'I build full stack web and mobile products, and the AI tooling that helps teams ship them.',
    primaryButton: 'See the work',
    secondaryButton: 'Download CV',
    downloadCvAriaLabel: 'Download CV (PDF)',
  },

  caseStudy: {
    backToCaseStudies: 'Case studies',
    readAriaLabel: 'Read the case study: {{title}}. {{headline}}',
    status: { inProgress: 'In progress', complete: 'Complete' },
    lastUpdated: 'Last updated',
    countsAriaLabel: '{{total}} dots. {{groups}}.',
    timelineHeading: 'How I got there',
    constraintsHeading: 'Constraints',
    limitsHeading: "What this doesn't prove",
    skillsHeading: 'What I used',
    tools: 'Tools',
    practices: 'AI practices',
  },

  aboutSection: {
    narrativeParagraphs: [
      "I build web and mobile apps that people rely on every day, so I care about getting them right, not just getting them out. Building with AI agents hasn't changed that; if anything, it's made the standards matter more.",
      "I like getting better at things, whether that's code, lifting or singing. Most of it comes down to turning up consistently.",
    ],
    credentialsHeading: 'A few highlights',
    photoAlt: 'Zahed Heidari, smiling in sunglasses at a café table',
    audiencePhotoAlt:
      'Zahed speaking beside a screen in front of a seated audience',
    treePhotoAlt: 'Zahed and Jamie smiling in sunglasses beside a large tree',
    photoCarousel: {
      label: 'About photos',
      show: 'Show {{description}}',
      pause: 'Pause slideshow',
      play: 'Play slideshow',
      expand: 'View photo full screen',
      close: 'Close photo',
      status: 'Photo {{current}} of {{total}}. {{description}}',
    },
  },

  skillsSection: {
    groups: {
      languages: 'Languages',
      frameworks: 'Frameworks and libraries',
      design: 'Design',
      aiTooling: 'AI tools',
      aiPractice: 'AI engineering',
      toolingAndPractice: 'Tools and platforms',
      collaboration: 'Collaboration',
    },
  },

  skillLabels: {
    // Modern Web & Mobile Frameworks
    react: 'React',
    nextJS: 'Next.js',
    reactNative: 'React Native',
    nativeWind: 'NativeWind',
    shadcnUI: 'shadcn/ui',
    zustand: 'Zustand',
    tanStackQuery: 'TanStack Query',
    tanStackTable: 'TanStack Table',
    reactHookForm: 'React Hook Form',
    lottie: 'Lottie',
    nodeJS: 'Node.js',
    zod: 'Zod',

    // Core Languages
    typeScript: 'TypeScript',
    javaScript: 'JavaScript',
    php: 'PHP',
    wordPress: 'WordPress',
    jQuery: 'jQuery',

    // Microsoft Stack
    dotNet: '.NET',

    // Legacy/Additional Languages
    xslt: 'XSLT',

    // Web Fundamentals
    html: 'HTML5',
    css: 'CSS3',

    // Styling & Design
    tailwind: 'Tailwind CSS',
    figma: 'Figma',
    framer: 'Framer',

    // Database
    mySQL: 'MySQL',

    // Development Tools & IDEs
    github: 'GitHub',
    cursor: 'Cursor',
    vercel: 'Vercel',
    firebase: 'Firebase',
    androidStudio: 'Android Studio',
    xcode: 'Xcode',
    nx: 'Nx',
    storybook: 'Storybook',

    // Testing & Code Quality
    jest: 'Jest',
    testingLibrary: 'React Testing Library',
    playwright: 'Playwright',
    detox: 'Detox',
    vite: 'Vite',
    eSLint: 'ESLint',
    prettier: 'Prettier',

    // API & Development
    restAPI: 'REST API',
    postman: 'Postman',
    netSuite: 'Oracle NetSuite',

    // Project Management & Collaboration
    jira: 'Jira',
    slack: 'Slack',
    discord: 'Discord',
    notion: 'Notion',

    // AI Tools
    gitHubCopilot: 'GH Copilot',
    claude: 'Claude',
    claudeCode: 'Claude Code',
    codex: 'Codex',
    chatGPT: 'ChatGPT',
    gemini: 'Gemini',
    noteBookLM: 'NotebookLM',
    wisprFlow: 'Wispr Flow',
    promptEngineering: 'Prompt Engineering',
    contextEngineering: 'Context Engineering',
    agentOrchestration: 'Agent Orchestration',
    evaluations: 'Evaluations',
    mcp: 'MCP',
    agentSkills: 'Agent Skills',

    // Operating Systems
    macOS: 'macOS',
    windows: 'Windows',

    // Methodologies
    agile: 'Agile Methodologies',
  },

  footerSection: {
    heading: 'Building something ambitious?',
    supportingText:
      "I design and build web and mobile apps, and help teams work well with AI. Tell me what you're working on.",
    copyLabel: 'Copy email address',
    copiedLabel: 'Copied',
    downloadCVLabel: 'Download CV',
    socialLinksAriaLabel: 'Social profiles',
    linkedInLabel: 'LinkedIn',
    gitHubLabel: 'GitHub',
    sessionizeLabel: 'Sessionize',
    copyrightText: `© ${new Date().getFullYear()} Zahed Heidari`,
    privacyLinkLabel: 'Privacy',
    email: 'zahed.heidari2@gmail.com',
  },

  themeToggle: 'Toggle light or dark mode',

  contributionsSection: {
    loading: 'Loading contributions…',
    error: 'Unable to load contribution data. Please try again later.',
  },

  contributionsCalendar: {
    label: 'Contributions',
    less: 'Less',
    more: 'More',
    totalCountYear: '{{count}} contributions in {{year}}',
    contributions: 'contributions',
    contributionsSingular: 'contribution',
    noContributions: 'No contributions',
    scrollEarlier: 'Scroll to earlier weeks',
    scrollLater: 'Scroll to later weeks',
  },

  projectFilters: {
    all: 'All',
    mobile: 'Mobile',
    web: 'Web',
    ai: 'AI',
  },

  projectCard: {
    viewProject: 'View project',
    seeAllProjects: 'See all',
    showFewerProjects: 'Show fewer',
    noProjectsInCategory: 'Nothing to show here yet.',
  },

  projectDisplay: {
    statusActive: 'Active',
    statusCompleted: 'Completed',
    platformWeb: 'Web',
    platformMobile: 'Mobile',
    timelineLabel: 'Timeline',
    platformLabel: 'Platform',
    contextLabel: 'Context',
    statusLabel: 'Status',
    sectionOverview: 'Overview',
    accessLabel: 'Access',
    visitLive: 'Visit site',
    viewRepo: 'View repo',
    moreSkills: '+{{count}} more',
    backToProjects: 'All projects',
    sectionBuiltWith: 'Built with',
    nextProjectLabel: 'Next project',
    previousProjectLabel: 'Previous project',
  },

  /** Keyed by ProjectAccess so a new state cannot be added without its copy. */
  projectAccess: {
    'Open source': 'Open source',
    Public: 'Public',
    Private: 'Private',
  },

  speakingSection: {
    sessionizeLink: 'Sessionize profile',
    watchRecording: 'Watch recording',
    watchRecordingAriaLabel: 'Watch recording from {{event}}',
    playRecordingAriaLabel: 'Play the recording from {{event}}',
    recordingTitle: 'Recording of {{title}} at {{event}}',
    recordingCaption: 'Recorded at {{event}} · {{city}}',
    upcoming: 'Upcoming',
  },

  jobDisplay: {
    statusCurrent: 'Current',
    stackLabel: 'Built with',
    showDetails: 'Show details',
    hideDetails: 'Hide details',
  },

  notFound: {
    heading: 'Page not found',
    description: "This page doesn't exist.",
    returnHome: 'Return home',
    code: '404',
  },

  privacyPage: {
    title: 'Privacy Policy',
    metaDescription:
      'Privacy policy for zahedheidari.co.uk. How I handle your data when you use this portfolio website.',
    lastUpdatedLabel: 'Last updated:',
    // Revise only when the policy's substance changes, never on a redesign.
    lastUpdated: '24 October 2026',
    intro:
      'This site (zahedheidari.co.uk) is a personal portfolio. Below is how I handle information when you visit.',
    sectionInfoWeCollect: 'Information I collect',
    infoWeCollectIntro:
      'I do not collect personal data through forms or accounts. The only data stored in your browser is:',
    themePreferenceLabel: 'Theme preference',
    themePreferenceDetail:
      'The site opens in dark mode. If you switch themes, your choice is saved in your browser (localStorage) so it persists between visits. This is not sent to any server.',
    sectionHowWeUse: 'How I use it',
    howWeUseText:
      'Theme preference is used only to display the site in your preferred appearance. I do not use it for analytics or advertising.',
    sectionThirdParty: 'Third-party services',
    thirdPartyIntro:
      "This site is hosted on Vercel. When you load a page, Vercel may process requests (e.g. IP address, basic request data) as part of providing the service. Contribution data shown on the site is fetched from GitHub's API; that request is made server-side and does not send your personal data to GitHub.",
    thirdPartyAnalytics:
      'I use Vercel Analytics and Speed Insights to measure site usage and performance. They collect anonymised, aggregated data such as page views, URLs, country, device type, and Web Vitals (e.g. load times). No cookies are used and data is not tied to individual visitors. For more details, see ',
    thirdPartyVercelLinkLabel: "Vercel's privacy policy",
    thirdPartyVercelLinkUrl: 'https://vercel.com/legal/privacy-policy',
    sectionYourRights: 'Your rights',
    yourRightsText:
      "You can clear the theme preference at any time by clearing your browser's local storage for this site. If you are in the UK or EU, you have rights under applicable data protection laws (e.g. access, correction, deletion). To exercise them, contact me using the email below.",
    sectionChanges: 'Changes',
    changesText:
      'I may update this page occasionally. The "Last updated" date at the top will be revised when I do.',
    contactIntro:
      'If you have questions about this privacy policy, you can reach out at',
    contactEmail: 'zahed.heidari2@gmail.com',
  },
};
