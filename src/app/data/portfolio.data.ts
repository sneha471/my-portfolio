export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Testing & Tools';
  accent: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full Stack' | 'Frontend' | 'Backend & QA';
  summary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  previewVariant: 'student' | 'tutorhub' | 'game';
  liveUrl: string;
  sourceUrl: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
  bullets: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    brandName: 'Sneha Rai',
    initials: 'SR',
    greeting: "Hello, I'm",
    name: 'Sneha Rai',
    role: 'Full Stack Web Developer',
    tagline:
      'I build modern, responsive, and user-friendly web applications using Angular, TypeScript, Node.js, and Django — backed by clean APIs and thorough testing.',
    aboutBio:
      "I'm a dedicated web developer who enjoys turning ideas into fast, accessible, real-world applications. I specialize in building polished frontends with Angular, TypeScript, and Tailwind CSS, connecting them to Node.js, Django, and MySQL backends, and ensuring quality through structured manual and automated testing.",
    instructorQuote:
      'Quick learner with solid web development skills and a great attitude toward building real-world projects.',
    instructorAttribution: 'Instructor Endorsement',
    photoPath: 'assets/self.jpeg',
    email: 'sneharai1commerce@gmail.com',
    emailjs: {
      serviceId: 'service_4fsc0ji',
      templateId: 'template_dco0g86',
      publicKey: '06yxPb9M_bhkJHXMN'
    },
    stats: [
      { value: 'Angular 19', label: 'TypeScript & Tailwind' },
      { value: 'Node & Django', label: 'REST APIs & MySQL' },
      { value: 'SDLC / STLC', label: 'Manual & Auto QA' }
    ],
    highlights: [
      { icon: 'location', label: 'Open to On-Site, Hybrid & Remote Roles' },
      { icon: 'education', label: 'Full-Stack Web Development & Software Testing' },
      { icon: 'spark', label: 'Frontend, Backend API & QA Testing Ready' }
    ],
    socials: [
      { label: 'GitHub', href: 'https://github.com/sneha471', icon: 'github' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
      { label: 'Email', href: 'mailto:sneharai1commerce@gmail.com', icon: 'mail' },
      { label: 'X / Twitter', href: 'https://x.com/', icon: 'x' }
    ]
  },

  skills: [
    {
      id: 'html',
      name: 'HTML5',
      category: 'Frontend',
      accent: '#E34F26',
      description: 'Semantic markup, accessible landmarks, SEO-friendly page structure'
    },
    {
      id: 'css',
      name: 'CSS3',
      category: 'Frontend',
      accent: '#1572B6',
      description: 'Responsive layouts, Flexbox, Grid, modern transitions & dark UI'
    },
    {
      id: 'js',
      name: 'JavaScript',
      category: 'Frontend',
      accent: '#F7DF1E',
      description: 'ES6+, async/await, DOM APIs, modular client-side logic'
    },
    {
      id: 'ts',
      name: 'TypeScript',
      category: 'Frontend',
      accent: '#3178C6',
      description: 'Strict typing, interfaces, RxJS streams, and maintainable codebases'
    },
    {
      id: 'angular',
      name: 'Angular',
      category: 'Frontend',
      accent: '#DD0031',
      description: 'Standalone components, routing, forms, signals & REST API integration'
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'Frontend',
      accent: '#38BDF8',
      description: 'Utility-first responsive design systems and clean component styling'
    },
    {
      id: 'node',
      name: 'Node.js',
      category: 'Backend',
      accent: '#3C873A',
      description: 'RESTful API servers, middleware, validation, and npm workflows'
    },
    {
      id: 'django',
      name: 'Django',
      category: 'Backend',
      accent: '#10B981',
      description: 'Python backend architecture, ORM models, auth & API endpoints'
    },
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'Database',
      accent: '#00758F',
      description: 'Relational schema design, joins, queries, and data integrity'
    },
    {
      id: 'api',
      name: 'REST APIs',
      category: 'Backend',
      accent: '#A855F7',
      description: 'Endpoint design, HTTP contracts, Postman/API testing & error handling'
    },
    {
      id: 'qa',
      name: 'QA Testing',
      category: 'Testing & Tools',
      accent: '#EC4899',
      description: 'Manual & automation testing, SDLC/STLC, functional testing & bug reports'
    },
    {
      id: 'git',
      name: 'Git & npm',
      category: 'Testing & Tools',
      accent: '#F05032',
      description: 'Version control, package scripts, branching & clean project workflows'
    }
  ] as SkillItem[],

  projects: [
    {
      id: 'student-management',
      title: 'Student Management System',
      category: 'Full Stack',
      summary: 'A web application for managing student profiles, enrollment records, and CRUD operations cleanly.',
      description:
        'Built a Student Management System to create, view, update, search, and organize student records and academic details with clean form validation and structured database workflows.',
      techStack: ['HTML/CSS', 'TypeScript', 'REST API', 'MySQL'],
      highlights: [
        'Structured CRUD workflows for adding, editing, searching, and removing student records',
        'Responsive data layout designed for quick lookup and clean record management',
        'Validated form inputs and edge cases to ensure reliable data handling'
      ],
      previewVariant: 'student',
      liveUrl: 'https://github.com/sneha471/student-management',
      sourceUrl: 'https://github.com/sneha471/student-management'
    },
    {
      id: 'tutorhub',
      title: 'TutorHub',
      category: 'Backend & QA',
      summary: 'A tutoring platform connecting students with mentors through subject discovery and structured backend workflows.',
      description:
        'Developed TutorHub to help learners browse tutors by subject, view profiles and availability, and coordinate tutoring sessions backed by structured APIs and relational data.',
      techStack: ['Angular', 'Node.js / Django', 'REST API', 'MySQL'],
      highlights: [
        'Subject-based tutor browsing and structured profile cards for quick discovery',
        'Backend API endpoints and relational tables for tutors, learners, and bookings',
        'Functional and API testing across search, registration, and session flows'
      ],
      previewVariant: 'tutorhub',
      liveUrl: 'https://github.com/sneha471/tutorhub',
      sourceUrl: 'https://github.com/sneha471/tutorhub'
    },
    {
      id: 'game',
      title: 'Interactive Web Game',
      category: 'Frontend',
      summary: 'A browser-based interactive game featuring responsive controls, live score tracking, and clean game state logic.',
      description:
        'Created an interactive web game focused on smooth player controls, real-time score and state updates, restart/replay loops, and responsive layout across desktop and mobile viewports.',
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
      highlights: [
        'Real-time game loop with live score, level/round state, and instant reset controls',
        'Clean event-driven JavaScript logic with keyboard and pointer responsiveness',
        'Tested gameplay edge cases and state transitions for a smooth user experience'
      ],
      previewVariant: 'game',
      liveUrl: 'https://github.com/sneha471/game',
      sourceUrl: 'https://github.com/sneha471/game'
    }
  ] as ProjectItem[],

  experiences: [
    {
      role: 'Full Stack Web Developer (Project Portfolio)',
      organization: 'Angular • Node.js • Django • MySQL',
      period: '2025 — Present',
      summary:
        'Designing and developing responsive end-to-end web applications with Angular, TypeScript, Tailwind CSS, Node.js, and Django.',
      bullets: [
        'Built reusable Angular standalone components integrated with REST APIs and MySQL databases.',
        'Styled modern dark/light responsive layouts using Tailwind CSS and semantic HTML5.'
      ]
    },
    {
      role: 'Backend API & Database Integration',
      organization: 'Node.js, Django & RESTful Services',
      period: '2024 — 2025',
      summary:
        'Developed and tested backend endpoints, relational data models, and client-server communication flows.',
      bullets: [
        'Implemented structured REST APIs in Node.js and Django connected to MySQL tables.',
        'Validated payloads, status codes, and error handling across frontend and backend layers.'
      ]
    },
    {
      role: 'Software Quality Assurance & Testing',
      organization: 'Manual & Automation Testing (SDLC / STLC)',
      period: '2024',
      summary:
        'Executed functional, regression, and API testing cycles with clear defect tracking and reproduction steps.',
      bullets: [
        'Prepared test plans, test cases, and bug reports aligned with SDLC and STLC phases.',
        'Collaborated on reproducing UI and API defects to ensure reliable production releases.'
      ]
    }
  ] as ExperienceItem[]
};
