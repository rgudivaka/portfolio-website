export const profile = {
  name: 'Rishi Gudivaka',
  bio: 'Full Stack Software Engineer on the Network DevOps Team at Citigroup. B.S. in Computer Science and Economics from Northwestern University.',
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
    company: 'Citigroup',
    location: 'Dallas, TX',
    roles: [
      {
        title: 'Full Stack Software Engineer — Network DevOps Team',
        dates: 'July 2021 – Current',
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

export const skillGroups = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Technologies',
    items: ['React', 'React Native', 'Git', 'Jira', 'BitBucket'],
  },
];

export const education = [
  {
    school: 'Northwestern University',
    dates: 'Sept 2017 – June 2021',
    degree: 'B.S. in Computer Science, additional major in Economics',
  },
];