export const profile = {
  name: "Arun Babu K S",
  role: "Software Engineer",
  location: "Madurai, Tamil Nadu, India",
  email: "arunbabuks03@gmail.com",
  phone: "+91 95009 20812",
  phoneHref: "tel:+919500920812",
  github: "https://github.com/arunbabuks007",
  linkedin: "https://www.linkedin.com/in/arun-babu-k-s/",
};

export const experience = [
  {
    company: "Daacoworks Technologies",
    role: "Software Engineer",
    period: "October 2025 — Present",
    current: true,
    summary: "Enterprise IoT and SCADA applications for the Tamidas platform.",
    contributions: [
      "Develop Node.js APIs and React interfaces with Redux Toolkit, PostgreSQL, Redis and MQTT.",
      "Implement MQTT and WebSocket communication for live SCADA monitoring, with Redis-backed performance improvements.",
      "Enhance reports, gateway management and monitoring modules, and troubleshoot production issues.",
      "Extend Java Spring Boot microservices for report aggregation, totalizer calculations and notification handling.",
      "Integrate DigitalOcean Spaces (S3-compatible storage) for images and MQTT certificates.",
    ],
    technologies: [
      "Node.js",
      "React",
      "Redux Toolkit",
      "PostgreSQL",
      "Redis",
      "MQTT",
      "WebSocket",
      "Java",
      "Spring Boot",
      "DigitalOcean Spaces",
    ],
  },
  {
    company: "Meganar Technologies",
    role: "Full Stack Developer Intern",
    period: "January 2025 — June 2025",
    summary:
      "AI chat applications, authentication workflows and web development.",
    contributions: [
      "Built an AI-powered chatbot with React, Spring Boot, PostgreSQL and the Gemini API.",
      "Implemented secure authentication and chat workflows, participated in code reviews and worked in Agile teams.",
      "Developed a PHP/MySQL e-commerce application and gained deployment experience with GCP and AWS EC2.",
    ],
    technologies: [
      "React",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Gemini API",
      "PHP",
      "MySQL",
      "GCP",
      "AWS EC2",
    ],
  },
];

export const education = [
  {
    school: "KLN College of Engineering",
    degree: "Master’s degree",
    field: "Computer Engineering",
    status: "Completed",
  },
  {
    school: "Yadava College",
    degree: "Bachelor’s degree",
    field: "Computer Engineering",
    status: "Completed",
  },
];

export const skillGroups = [
  {
    title: "Frontend engineering",
    skills: [
      "React",
      "JavaScript",
      "TypeScript",
      "Redux",
      "Redux Toolkit",
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Express",
      "Java",
      "Spring Boot",
      "Spring Framework",
      "Hibernate",
      "REST APIs",
      "PHP",
    ],
  },
  {
    title: "Databases & real-time systems",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "MQTT",
      "WebSocket",
      "IoT",
      "SCADA",
    ],
  },
  {
    title: "Cloud & delivery",
    skills: [
      "GCP",
      "AWS EC2",
      "DigitalOcean Spaces",
      "S3-compatible storage",
      "Render",
      "Netlify",
      "Vercel",
      "Docker",
      "Linux",
      "Windows",
    ],
  },
  {
    title: "AI & product integrations",
    skills: [
      "Gemini API",
      "OpenAI API",
      "AI chatbots",
      "Chrome Extension APIs",
      "Chrome MV3",
      "Adobe CEP / UXP",
      "ExtendScript",
      "Razorpay",
    ],
  },
  {
    title: "Engineering practices",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Agile",
      "Code reviews",
      "Data structures",
      "Database systems",
      "Networking",
      "Production troubleshooting",
    ],
  },
];

export const experienceEntries = [
    ...experience.map(job => ({
      title: `${job.company} — ${job.role}`,
      technologies: job.technologies.join(', '),
      description: [job.period, job.summary, ...job.contributions.map(point => `• ${point}`)],
    })),
    {
      title: 'Freely (Soul) & VerBI',
      technologies: 'React, React Native, Node.js, Express, MongoDB, Socket.IO, Gemini API; earlier Spring Boot and PostgreSQL',
      description: [
        'Independent English-learning products for web and mobile:',
        '• Grammar, vocabulary, speaking practice, AI conversations and synced learning progress',
        '• Ported the VerBI API from Spring Boot to Node.js and integrated it into Freely with separate accounts and data',
        '• Authentication, document Q&A, usage limits and deployment on Render and Netlify',
      ],
    },
    {
      title: 'EditHero (VidhAstra)',
      technologies: 'React, TypeScript, Spring Boot, ExtendScript, CEP / UXP, Razorpay, Gemini API',
      description: [
        'Adobe Premiere Pro extension suite with an AI backend (in active development):',
        '• AI transcription, captions, editing automation and an ExtendScript host bridge',
        '• Publishing workflows, plan quotas and Razorpay integration',
      ],
    },
    {
      title: 'Chrome Extensions',
      technologies: 'JavaScript, Chrome MV3 APIs, Canvas, IndexedDB, Node.js, Gemini API',
      description: [
        'Published browser products and their supporting websites:',
        '• YouScript: YouTube transcripts, chapters, exports and AI-backed summaries, Q&A and translations',
        '• SnapMaster: screenshot capture, canvas stitching, annotation, layers, blur and PDF export',
        '• YouNo: granular distraction controls, presets, scheduling and local preferences',
        '• PromptEdge: prompt creation and optimization for AI tools',
      ],
    },
  ];

export const biography = [
  "I’m a Software Engineer at Daacoworks Technologies (October 2025–present), working on the Tamidas IoT & SCADA platform. My work spans Node.js APIs, React interfaces with Redux Toolkit, PostgreSQL, Redis, MQTT and WebSockets, alongside Java Spring Boot microservices and DigitalOcean Spaces integration.",
  "Previously, I interned at Meganar Technologies (January–June 2025), building AI chat applications with React, Spring Boot, PostgreSQL and Gemini, plus a PHP/MySQL e-commerce application. I also build Freely, VerBI, EditHero and Chrome extensions, with deployment experience across Render, Netlify, Vercel, GCP and AWS EC2.",
  "My toolkit also includes TypeScript, Express, Hibernate, MongoDB, Bootstrap, Tailwind CSS, Git, GitHub, Postman, Linux, Docker, Chrome Extension APIs, Adobe CEP/UXP, ExtendScript, Razorpay, Gemini and OpenAI APIs. I work with REST APIs, authentication, code reviews, Agile delivery and production troubleshooting. Additional exposure includes GraphQL, Kubernetes and broader AWS services.",
  "Education: completed a master’s degree in Computer Engineering at KLN College of Engineering and a bachelor’s degree in Computer Engineering at Yadava College. Languages: Tamil (fluent) and English (intermediate)."
];
