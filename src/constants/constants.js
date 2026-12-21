export const profile = {
  name: 'Rishi Gudivaka',
  bio: 'Software Engineer at Google in New York, building backend and full-stack systems for Google Labs Flow after three and a half years on Google One Android. B.S. in Computer Science and Economics from Northwestern University.',
  contact: {
    phoneDisplay: '847-868-5318',
    phoneHref: 'tel:847-868-5318',
    email: 'rishi.gudivaka@gmail.com',
    github: 'https://github.com/rgudivaka',
    githubLabel: 'github.com/rgudivaka',
    linkedin: 'https://www.linkedin.com/in/rishi-g-74ab97124',
    linkedinLabel: 'linkedin.com/in/rishi-g-74ab97124',
  },
};

export const experience = [
  {
    company: 'Google',
    location: 'New York, NY',
    roles: [
      {
        title: 'Software Engineer — Google Labs (Flow)',
        dates: 'March 2026 – Present',
        bullets: [
          'Architected an isolated multi-service enterprise backend and dedicated Cloud Spanner database for Flow Enterprise on Vertex AI, unlocking enterprise creative studio onboarding with zero binary divergence, independent CI/CD release gates, and multi-party IAM/RBAC controls.',
          "Engineered core backend APIs and async cascading deletions for Flow's Google I/O Scene Builder launch, and re-engineered a distributed batch migration across tens of millions of legacy video records—slashing Cloud Spanner read I/O by 99%+ and accelerating runtime from 1+ hour to seconds.",
          'Built end-to-end enterprise collaboration workflows—org-isolated directory autocomplete, pre-sign-in identity provisioning, and a real-time notification center (Kotlin, Cloud Spanner, Angular, TypeScript)—eliminating up to 20 sequential DB reads per keystroke and formally verifying 977K+ concurrent states in TLA+.',
        ],
      },
      {
        title: 'Software Engineer — Google One (Android)',
        dates: 'Sept 2022 – Feb 2026',
        bullets: [
          'Accelerated Android WebView checkout flows across Gmail, Drive, Gemini, and Photos—cutting p95 load latency by 17%–28% via async auth/cookie prefetching, warm-start APIs, and a Room/SQLite persistent cache (+4–12 KiB APK footprint, 100% rolled out on Gemini)—contributing to a cross-platform Google performance award.',
          'Redesigned Google Photos Android promo caching and refresh pipelines, lifting 24-hour cache freshness by +34 percentage points (58.6% → 92.3%), slashing cache misses by 81% (5.3× reduction), and cutting p90 staleness by 65%.',
          'Co-led Google Photos storage buy-flow and Play Billing SDK migrations—driving a +1.6% signup lift on primary acquisition flows, shipping 1-click purchase surfaces to 100% with zero regressions while retiring 4,000+ lines of legacy code, and launching in-SDK add-on customization for YouTube Premium, Workspace, and Nest across 8+ Google apps.',
          'Co-hosted an Android software engineering intern (converted to full-time), mentored onboarding engineers, and led cross-team engineering quality fix-its.',
        ],
      },
    ],
  },
  {
    company: 'Citigroup',
    location: 'Dallas, TX',
    roles: [
      {
        title: 'Full Stack Software Engineer — Network DevOps Team',
        dates: 'July 2021 – Sept 2022',
        bullets: [
          'Engineered a soft-delete and self-service record recovery workflow across internal Network DevOps portal tables, safeguarding production configuration data against accidental deletions.',
          'Built a centralized in-app documentation hub embedded directly into portal views, streamlining onboarding and day-to-day operational lookups for network engineering teams.',
        ],
      },
      {
        title: 'Enterprise Technology Analyst',
        dates: 'Summer 2020',
        bullets: [
          'Delivered full-stack engineering projects across rotations spanning UI/UX, data visualization, production support, and cybersecurity, presenting weekly technical demos to senior leadership.',
        ],
      },
    ],
  },
  {
    company: 'Coyote Logistics',
    location: 'Chicago, IL',
    roles: [
      {
        title: 'Software Engineering Intern — Tendering Automations Team',
        dates: 'Summer 2019',
        bullets: [
          "Re-architected an internal web application in .NET and React powering a company-wide charity league that raised ~$10K per season for St. Jude Children's Research Hospital.",
          'Automated CI/CD build and deployment pipelines using Docker and Azure DevOps, accelerating release turnaround by 20%.',
        ],
      },
    ],
  },
  {
    company: 'HotPlate',
    location: 'Evanston, IL',
    roles: [
      {
        title: 'Software Engineer — Frontend',
        dates: 'June 2018 – Feb 2019',
        bullets: [
          'Designed responsive product wireframes in Sketch and shipped production React components across the consumer storefront.',
          'Built a real-time trending dishes discovery feed for the homepage backed by Firebase, surfacing high-engagement local menu items.',
        ],
      },
    ],
  },
];

export const projects = [
  {
    id: 0,
    title: 'Northwestern Open Data Initiative',
    role: 'Engineering Lead — Backend',
    dates: 'April 2020 – June 2021',
    location: 'Evanston, IL',
    description:
      "Architected a Django REST API powering dataset ingestion, storage, and retrieval for Northwestern's public open-data portal.",
    tags: ['Python', 'Django', 'REST API'],
  },
  {
    id: 1,
    title: 'Night Out Roulette',
    role: 'Software Engineer',
    dates: 'Jan 2020 – March 2020',
    location: 'Evanston, IL',
    description:
      'Built a cross-platform React Native mobile app backed by Node.js, Express, MongoDB, and the Yelp API to match users with nearby restaurants using customizable filters.',
    image: '/images/NOR.png',
    tags: ['React Native', 'Node.js', 'Express', 'MongoDB', 'Yelp API'],
    source: 'https://github.com/cs394-w20/night-out-roulette',
  },
];

export const education = [
  {
    school: 'Northwestern University',
    dates: 'Sept 2017 – June 2021',
    degree: 'B.S. in Computer Science, additional major in Economics',
  },
];