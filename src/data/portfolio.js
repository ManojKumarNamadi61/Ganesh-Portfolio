export const portfolioData = {
  profile: {
    name: 'Boorchu Ganesh',
    shortName: 'GANESH',
    monogram: 'BG',
    eyebrow: 'Full Stack Developer • Generative AI',
    role: 'Software Developer — Full Stack & Generative AI',
    location: 'Bengaluru, Karnataka, India',
    email: 'ganeshboorchu@gmail.com',
    // Phone stored in data file, hidden from public UI by default
    phone: '+91 8919685890',
    showPhone: false,
    // TODO: Add your resume PDF at /public/resume.pdf and set resumeUrl to '/resume.pdf'
    resumeUrl: null,
    socials: {
      github: 'https://github.com/boorchuganesh',
      linkedin: 'https://www.linkedin.com/in/ganesh-boorchu-390162292',
      email: 'mailto:ganeshboorchu@gmail.com',
    },
  },

  hero: {
    marqueeRoles: [
      'FULL STACK DEVELOPER // REACT & NEXT.JS',
      'GENERATIVE AI // RAG & AI AGENTS',
      'ENTERPRISE SYSTEMS // NESTJS & MYSQL',
      'BACKEND APIS // PYTHON & TYPESCRIPT',
    ],
    headlinePrefix: "Hi, I'm Ganesh.",
    headlineHighlight: 'I build full-stack applications with practical AI.',
    supportingCopy:
      'Software Developer based in Bengaluru, building web applications, enterprise workflows, and AI-powered tools with React, Next.js, NestJS, Python, and OpenAI APIs.',
    proofStrip: [
      '40+ REST APIs built',
      '15+ ERP modules developed',
      'Full Stack + Generative AI',
    ],
    pipelineSteps: [
      { label: 'Frontend', detail: 'React.js, Next.js, Tailwind CSS' },
      { label: 'Backend APIs', detail: 'NestJS, Node.js, Django, JWT/RBAC' },
      { label: 'Database', detail: 'MySQL, Prisma ORM, Query Design' },
      { label: 'AI Workflows', detail: 'OpenAI APIs, RAG, AI Agents' },
    ],
  },

  about: {
    titleLine1: 'Building useful software,',
    titleLine2: 'from interface to backend.',
    paragraphs: [
      'My name is Boorchu Ganesh, and I am a Software Developer based in Bengaluru, Karnataka, India, with a B.Tech in Electronics & Communication Engineering. I build full-stack applications using JavaScript, TypeScript, React, Next.js, NestJS, Python, and SQL.',
      'My experience spans enterprise applications, fleet management workflows, legal document tools, and AI integrations. I work with OpenAI APIs, prompt engineering, Retrieval-Augmented Generation, and AI agents to turn complex operational requirements into dependable software.',
    ],
    capabilities: [
      {
        title: 'Full-Stack Development',
        description:
          'Responsive interfaces, REST APIs, authentication, databases, and business workflows.',
      },
      {
        title: 'Generative AI Applications',
        description:
          'LLM integrations, document question answering, RAG, and workflow automation.',
      },
      {
        title: 'Enterprise Software',
        description:
          'Modular applications for dispatch, invoicing, recruitment, reporting, and operational processes.',
      },
    ],
    coreStack: [
      'React.js',
      'Next.js',
      'NestJS',
      'TypeScript',
      'Python',
      'Prisma ORM',
      'MySQL',
      'OpenAI APIs',
    ],
  },

  expertise: [
    {
      number: '01',
      title: 'Full-Stack Development',
      text: 'Building responsive, accessible interfaces with React.js, Next.js, Tailwind CSS, and shadcn/ui connected to modular NestJS, Node.js, and Django REST APIs.',
      tag: 'FRONTEND & APIS',
      gradient: 'from-[#0c1b2e] via-[#0f172a] to-[#080d1a]',
    },
    {
      number: '02',
      title: 'Generative AI & RAG',
      text: 'Integrating OpenAI APIs, prompt engineering, semantic search, Retrieval-Augmented Generation, and AI agents for practical document Q&A and workflow automation.',
      tag: 'GENERATIVE AI',
      gradient: 'from-[#0b1f26] via-[#0f172a] to-[#070c17]',
    },
    {
      number: '03',
      title: 'Enterprise Software',
      text: 'Developing modular operational applications for fleet dispatch, trip tracking, GST-compliant invoicing, KYC verification, recruitment workflows, and reporting.',
      tag: 'ENTERPRISE WORKFLOWS',
      gradient: 'from-[#0e1a2e] via-[#0f172a] to-[#080d1a]',
    },
    {
      number: '04',
      title: 'Database & Security',
      text: 'Designing MySQL schemas with Prisma ORM, transactions, views, and query optimisation alongside JWT authentication, RBAC, and scheduled cron jobs.',
      tag: 'DATA & ACCESS CONTROL',
      gradient: 'from-[#0a1c28] via-[#0f172a] to-[#070c17]',
    },
  ],

  skills: [
    {
      title: 'Languages',
      desc: 'Core programming and query languages used across frontend interfaces, backend services, scripting, and relational data work.',
      tag: 'CORE LANGUAGES',
      skills: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      title: 'Frontend',
      desc: 'Modern component architectures, validated forms, lightweight state management, and responsive user interfaces.',
      tag: 'UI ENGINEERING',
      skills: [
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'shadcn/ui',
        'React Hook Form',
        'Zod',
        'Jotai',
        'Responsive UI',
      ],
    },
    {
      title: 'Backend & APIs',
      desc: 'Modular service architectures, RESTful APIs, authentication, role-based access control, and background scheduling.',
      tag: 'SERVER & APIS',
      skills: [
        'Node.js',
        'NestJS',
        'Django',
        'REST APIs',
        'API Integration',
        'JWT Authentication',
        'RBAC',
        'Cron Jobs',
        'API Documentation',
      ],
    },
    {
      title: 'Databases',
      desc: 'Relational schema design, ORM workflows, transactional integrity, database views, and SQL query optimisation.',
      tag: 'DATA LAYER',
      skills: [
        'MySQL',
        'Prisma ORM',
        'Data Modelling',
        'Database Design',
        'Query Optimisation',
        'Transactions',
        'Views',
      ],
    },
    {
      title: 'Generative AI',
      desc: 'Practical LLM integrations, semantic document search, RAG pipelines, and agentic workflow automation.',
      tag: 'AI WORKFLOWS',
      skills: [
        'OpenAI APIs',
        'LLM Integration',
        'Prompt Engineering',
        'RAG',
        'AI Agents',
        'Agentic Workflows',
        'Semantic Search',
        'AI Workflow Automation',
      ],
    },
    {
      title: 'Tools & Practices',
      desc: 'Version control, API verification, collaborative engineering practices, and systematic debugging.',
      tag: 'ENGINEERING WORKFLOW',
      skills: [
        'Git',
        'GitHub',
        'Postman',
        'VS Code',
        'Agile/Scrum',
        'Code Reviews',
        'Testing',
        'Debugging',
        'Performance Optimisation',
      ],
    },
  ],

  projects: [
    {
      slug: 'fleet-management-erp',
      episode: 'S01 E01',
      badge: 'ENTERPRISE ERP',
      category: 'Enterprise Software & AI Automation',
      title: 'Fleet Management ERP with AI Agents',
      description:
        'An enterprise application for managing fleet operations, financial workflows, and AI-assisted business processes.',
      problemAddressed:
        'Fleet operators often coordinate dispatch, trips, expenses, GST invoicing, and operational reporting across disconnected spreadsheets and manual steps. This ERP consolidates those workflows into modular, database-backed modules with AI-assisted automation.',
      contributions: [
        'Developed full-stack modules across React.js, Next.js, and NestJS with TypeScript.',
        'Modelled relational data and transactional workflows using Prisma ORM and MySQL.',
        'Implemented GST-compliant invoicing with PDF generation, expense tracking, and reporting.',
        'Integrated OpenAI APIs to support AI-assisted workflow automation across operational tasks.',
      ],
      features: [
        '15+ modules',
        'Dispatch management',
        'Trip management',
        'Invoicing',
        'Expense tracking',
        'Reporting',
        'GST-compliant invoicing and PDF generation',
        'AI workflow automation',
      ],
      tags: ['React.js', 'Next.js', 'NestJS', 'TypeScript', 'Prisma', 'MySQL', 'OpenAI APIs'],
      // TODO: Add real liveUrl / sourceUrl when available; keep null if private/unavailable
      liveUrl: null,
      sourceUrl: null,
      disclaimer: null,
      preview: {
        label: 'Illustrative interface — Fleet Operations & GST Invoicing Module',
        rows: [
          { col1: 'Dispatch & Trips', col2: 'Active trip lifecycle & vehicle assignment' },
          { col1: 'Billing & PDF', col2: 'GST-compliant invoice generation & expenses' },
          { col1: 'AI Automation', col2: 'Agent-assisted workflow routing & reporting' },
        ],
      },
    },
    {
      slug: 'legal-case-management',
      episode: 'S01 E02',
      badge: 'RAG / LLM',
      category: 'Generative AI & Case Workflows',
      title: 'Legal Case Management System with RAG/LLM',
      description:
        'A legal workflow application combining case management with AI-powered document retrieval and question answering.',
      problemAddressed:
        'Legal teams manage large volumes of case records, hearing schedules, and billing alongside lengthy reference documents. Combining structured case lifecycle tracking with semantic search and RAG makes locating relevant context faster.',
      contributions: [
        'Built semantic search and Retrieval-Augmented Generation pipelines with Python and OpenAI APIs.',
        'Developed case lifecycle, hearings, billing, and dashboard workflows using Next.js, NestJS, and TypeScript.',
        'Connected relational case and billing data using Prisma ORM and MySQL.',
      ],
      features: [
        'Document retrieval and question answering',
        'Retrieval-Augmented Generation',
        'Semantic search',
        'OpenAI API integration',
        'Case lifecycle management',
        'Hearings',
        'Billing',
        'Dashboards',
      ],
      tags: ['Python', 'OpenAI APIs', 'Next.js', 'NestJS', 'TypeScript', 'Prisma', 'MySQL'],
      // TODO: Add real liveUrl / sourceUrl when available; keep null if private/unavailable
      liveUrl: null,
      sourceUrl: null,
      disclaimer:
        'AI-generated document retrieval and answers are assistive tools only and are not guaranteed accurate or a substitute for professional legal judgement.',
      preview: {
        label: 'Illustrative interface — Case Lifecycle & Semantic Document Q&A',
        rows: [
          { col1: 'Case Dashboard', col2: 'Case stages, upcoming hearings & billing' },
          { col1: 'Semantic Index', col2: 'Vector-retrieved document passages' },
          { col1: 'RAG Q&A', col2: 'Contextual answer synthesis via OpenAI APIs' },
        ],
      },
    },
    {
      slug: 'driver-recruitment-platform',
      episode: 'S01 E03',
      badge: 'RECRUITMENT & RBAC',
      category: 'Role-Based Web Platform',
      title: 'Driver Recruitment Platform',
      description:
        'A recruitment platform with separate workflows for recruiters and drivers.',
      problemAddressed:
        'Hiring and onboarding drivers requires structured verification steps and clear separation between candidate self-service and recruiter review. Dedicated role-based portals streamline KYC verification and application tracking.',
      contributions: [
        'Built separate recruiter and driver dashboard experiences in React.js.',
        'Implemented NestJS backend services with JWT authentication and role-based access control (RBAC).',
        'Developed structured KYC verification and application tracking workflows.',
      ],
      features: [
        'Recruiter dashboard',
        'Driver dashboard',
        'KYC verification workflows',
        'Application tracking',
        'JWT authentication',
        'Role-based access control',
      ],
      tags: ['React.js', 'NestJS', 'JWT', 'RBAC'],
      // TODO: Add real liveUrl / sourceUrl when available; keep null if private/unavailable
      liveUrl: null,
      sourceUrl: null,
      disclaimer: null,
      preview: {
        label: 'Illustrative interface — Dual-Role Recruiter & Driver Portals',
        rows: [
          { col1: 'Driver Portal', col2: 'Profile setup, KYC upload & status tracking' },
          { col1: 'Recruiter Portal', col2: 'Candidate review & verification workflow' },
          { col1: 'Auth & RBAC', col2: 'JWT-authenticated role-scoped endpoints' },
        ],
      },
    },
  ],

  experience: [
    {
      role: 'Software Developer — Full Stack & Generative AI',
      company: '33Kuber Advisory India LLP',
      location: 'Bengaluru, India',
      period: 'Feb 2025 – Present',
      highlights: [
        'Develop and maintain full-stack applications using React, Next.js, TypeScript, NestJS, Prisma, and MySQL.',
        'Built 40+ RESTful APIs with modular services, JWT authentication, and role-based access control.',
        'Developed a Fleet Management ERP with 15+ modules.',
        'Built a RAG-based legal document retrieval and question-answering system.',
        'Integrated LLM-powered workflows into enterprise applications.',
        'Worked on database query optimisation, testing, debugging, and cross-functional delivery.',
      ],
    },
    {
      role: 'Freelance Software Engineer',
      company: 'Freelance',
      location: 'Bengaluru, Karnataka, India • Hybrid',
      period: 'Dec 2023 – Jun 2025',
      highlights: [
        'Delivered responsive business and ministry websites.',
        'Implemented API integrations and database-driven features.',
        'Built a Bike Rental Management System with booking, vehicle tracking, and customer management.',
        'Handled requirements, UI customisation, deployment, and maintenance.',
      ],
    },
    {
      role: 'Python Full Stack Developer Intern',
      company: 'Besant Technologies',
      location: 'Bengaluru, Karnataka, India • Hybrid',
      period: 'Jul 2023 – Dec 2023',
      highlights: [
        'Built backend functionality and REST APIs using Python and Django.',
        'Worked with SQL database operations.',
        'Developed responsive interfaces with React.js, JavaScript, HTML, and CSS.',
        'Contributed to API integration, testing, and debugging.',
      ],
    },
  ],

  education: [
    {
      degree: 'B.Tech — Electronics & Communication Engineering',
      institution: 'Viswam Engineering College',
      meta: '2023 • 80%',
    },
    {
      degree: 'Intermediate',
      institution: 'Sri Siddartha Junior College',
      meta: '2017–2019 • 94%',
    },
  ],

  certifications: [
    {
      title: 'AI/ML & Data Science Virtual Internship Certificate',
      issuer: null,
      date: 'Feb 2025',
      credentialUrl: null,
    },
    {
      title: 'Python Full Stack Development Certificate',
      issuer: null,
      date: '2024',
      credentialUrl: null,
    },
    {
      title: 'Software Engineer Intern Certificate',
      issuer: 'HackerRank',
      date: '2024',
      credentialUrl: null,
    },
    {
      title: 'Python Certificate',
      issuer: 'HackerRank',
      date: '2024',
      credentialUrl: null,
    },
    {
      title: 'React JS Certificate',
      issuer: 'HackerRank',
      date: null,
      credentialUrl: null,
    },
  ],
};
