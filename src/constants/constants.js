export const profile = {
  name: 'Rishi Gudivaka',
  bio: 'Software Engineer at Google in New York, currently working on Google Labs Flow after three and a half years on Google One. Northwestern University Computer Science & Economics.',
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
        title: 'Google Labs — Flow',
        dates: '2026 – Present',
        summary:
          "Backend and full-stack engineering for Flow's enterprise infrastructure, Scene Builder launch, large-scale media migrations, and team collaboration.",
      },
      {
        title: 'Google One',
        dates: '2022 – 2026',
        summary:
          'Mobile performance, caching, and checkout experiences across Google One, Photos, Gmail, Drive, and Gemini.',
      },
    ],
  },
  {
    company: 'Citigroup',
    location: 'Dallas, TX',
    roles: [
      {
        title: 'Network DevOps',
        dates: '2021 – 2022',
        summary:
          'Internal network operations portals, data recovery workflows, and engineering documentation tools.',
      },
      {
        title: 'Enterprise Technology',
        dates: 'Summer 2020',
        summary:
          'Engineering rotations spanning product design, data visualization, production support, and security.',
      },
    ],
  },
  {
    company: 'Coyote Logistics',
    location: 'Chicago, IL',
    roles: [
      {
        title: 'Tendering Automations',
        dates: 'Summer 2019',
        summary:
          'Internal web applications and automated deployment workflows.',
      },
    ],
  },
  {
    company: 'HotPlate',
    location: 'Evanston, IL',
    roles: [
      {
        title: 'Frontend Engineering',
        dates: '2018 – 2019',
        summary:
          'Product design and consumer storefront features for local food discovery.',
      },
    ],
  },
];

export const projects = [
  {
    id: 0,
    title: 'Northwestern Open Data Initiative',
    dates: '2020 – 2021',
    description:
      "Led backend development for Northwestern's public dataset storage and sharing platform.",
  },
  {
    id: 1,
    title: 'Night Out Roulette',
    dates: '2020',
    description:
      'Mobile app that helps groups decide where to eat based on custom dining preferences.',
    image: '/images/NOR.png',
    source: 'https://github.com/cs394-w20/night-out-roulette',
  },
];

export const education = [
  {
    school: 'Northwestern University',
    dates: '2017 – 2021',
    degree: 'B.S. in Computer Science, additional major in Economics',
  },
];