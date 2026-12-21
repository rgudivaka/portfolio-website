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
          'Architected and provisioned an isolated multi-service enterprise backend and dedicated Cloud Spanner database for Flow Enterprise on Vertex AI, enabling enterprise creative studios to onboard with zero binary code divergence, independent CI/CD release gates, and strict IAM, RBAC, and multi-party access controls.',
          "Engineered core backend APIs and async cascading deletions for Flow's Google I/O Scene Builder launch, and optimized a distributed batch pipeline migrating tens of millions of legacy video records—cutting Cloud Spanner scans by 99%+ and pipeline runtime from over an hour to seconds.",
          'Built end-to-end enterprise collaboration features (org-isolated directory autocomplete, pre-sign-in identity provisioning, and a real-time in-app notification center across Kotlin, Cloud Spanner, Angular, and TypeScript), eliminating N+1 database reads and formally verifying concurrent sharing transactions with TLA+.',
        ],
      },
      {
        title: 'Software Engineer — Google One (Android)',
        dates: 'Sept 2022 – Feb 2026',
        bullets: [
          'Engineered asynchronous auth and cookie prefetching, SDK warm-start APIs, and a Room/SQLite persistent cache (+4–12 KiB APK footprint, 100% rollout on Gemini) across Android first-party apps—cutting WebView p95 load latency by 17%–28% across Gmail, Drive, Gemini, and Photos and contributing to a cross-platform Google performance award.',
          'Owned Android promo caching and refresh architecture in Google Photos, improving 24-hour cache freshness from 58.6% to 92.3% and cutting cache misses 5.3×.',
          'Co-led Google Photos storage buy-flow and Play Billing SDK migrations (+1.6% signup uplift on primary acquisition flows; 100% rollout of 1-click purchase surfaces with zero regressions) and shipped in-SDK add-on customization flows for YouTube Premium, Workspace, and Nest across 8+ Google apps.',
          'Co-hosted an Android software engineering intern (converted to full-time), mentored onboarding engineers, and led cross-team quality fix-its.',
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
          'Implemented centralized page info feature to reduce friction in the web page documentation process.',
          'Developed a feature allowing users to recover deleted records from portal tables, resulting in a 100% decrease in accidental data loss.',
        ],
      },
      {
        title: 'Enterprise Technology Analyst',
        dates: 'Summer 2020',
        bullets: [
          'Completed coding projects and delivered weekly presentations to senior managers.',
          'Trained on UI/UX design, data science and visualization, production support, and cyber security.',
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
          "Overhauled internal company fantasy football site using .NET and React, raising an estimated $10,000 per season for St. Jude's Children's Hospital.",
          'Configured CI/CD pipelines using Docker and Azure DevOps, improving speed of code deployment by 20%.',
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
          'Constructed wireframes in Sketch and implemented the designs using React.',
          'Implemented new trending dishes feature for the front page of the website utilizing Firebase.',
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
      'Applied the Django framework to develop functionality to store, upload, and retrieve datasets on the website through a REST API.',
    tags: ['Python', 'Django', 'REST API'],
  },
  {
    id: 1,
    title: 'Night Out Roulette',
    role: 'Software Engineer',
    dates: 'Jan 2020 – March 2020',
    location: 'Evanston, IL',
    description:
      'Utilized the Yelp API to create a mobile application which helps users decide where to eat for dinner.',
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