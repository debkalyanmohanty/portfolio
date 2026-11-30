// Single source of truth for all site content. Edit this file to update the portfolio.
// Anything marked TODO still needs a real value from you.

export const site = {
  // TODO: replace with your live URL (no trailing slash). Used for canonical + Open Graph tags.
  url: 'https://debkalyanmohanty.vercel.app',
  title: 'Deb Kalyan Mohanty - Backend & Cloud Engineer (Go, Java, Node.js, AWS)',
  description:
    'Backend and cloud engineer at KFin Technologies building Go and Node.js services on AWS - Cedar-based authorization, rate-limited data pipelines, serverless reporting - in production fintech. AWS Certified Developer - Associate. Based in Bhubaneswar, open to relocation.',
  ogImage: '/og-image.png',
};

export const profile = {
  name: 'Deb Kalyan Mohanty',
  role: 'Backend & Cloud Engineer',
  stack: 'Go, Java (Spring Boot), Node.js, AWS',
  pitch:
    'I build services in Go and Node.js on AWS for a fintech company: an authorization system for a real-time cash management platform, pipelines that pull large volumes of data from third-party APIs, and APIs for a wealth analytics product. I like making slow things fast.',
  experienceSummary: '1+ year full-time after a 9-month internship at KFin Technologies',
  location: 'Bhubaneswar, India',
  relocation: 'open to relocation',
  noticePeriod: '60 days',
  email: 'debkalyanmohanty.id@gmail.com',
  phone: '+91 8455819280',
  phoneHref: 'tel:+918455819280',
  linkedin: 'https://www.linkedin.com/in/mohantydebkalyan/',
  github: 'https://github.com/debkalyanmohanty',
  // PDFs live in /public with exactly these file names.
  resume: '/Deb_Kalyan_Mohanty_Backend_Engineer_Resume.pdf',
  resumeCloud: '/Deb_Kalyan_Mohanty_Cloud_Engineer_Resume.pdf',
};

export const metrics = [
  { value: '30 → 2 min', label: 'audit report run time' },
  { value: '~45%', label: 'higher pipeline throughput' },
  { value: '~30%', label: 'lower API latency' },
  { value: '~60%', label: 'faster document processing' },
];

// Each job has one or more groups (a project or area of work) with their own points.
export const experience = [
  {
    role: 'Software Engineer',
    company: 'KFin Technologies',
    type: 'Full-time',
    period: 'Sep 2025 - Present',
    groups: [
      {
        name: 'Cash Management System',
        points: [
          {
            lead: 'Real-time cash-flow tracking',
            rest: ' - built Go (Gin, GORM) services on AWS that track cash flow across different transaction types.',
          },
          {
            lead: 'Authorization layer with AWS Cedar (ABAC)',
            rest: ' - policy checks on every request, kept separate from business logic so access rules change without touching service code; least-privilege IAM roles for each service.',
          },
          {
            lead: 'High-volume third-party ingestion',
            rest: ' - a pipeline with rate limiting, retries and error handling that stays within partner API limits.',
          },
          { lead: '~45% higher throughput', rest: ' - moved heavy processing onto concurrent Go workers.' },
          {
            lead: 'Production incidents',
            rest: ' - traced failures through logs and metrics, found the root cause, shipped the fix and wrote it up for the team.',
          },
        ],
      },
      {
        name: 'Wealth Analytics Platform',
        points: [
          {
            lead: 'Real-time portfolio and client analytics',
            rest: ' - built the APIs wealth managers use across several client apps.',
          },
          { lead: '~30% lower response latency', rest: ' - reworked how the service reads from AWS S3.' },
        ],
      },
    ],
    tags: ['Go', 'Gin', 'GORM', 'Node.js', 'AWS Cedar', 'AWS IAM', 'S3'],
  },
  {
    role: 'Software Engineering Intern',
    company: 'KFin Technologies',
    type: 'Internship',
    period: 'Dec 2024 - Aug 2025',
    groups: [
      {
        name: 'Serverless reporting and audit work',
        points: [
          {
            lead: 'Audit report: 30 minutes → 2 minutes',
            rest: ' - split one large query over 8 GB of CSV data in S3 into smaller parallel Athena queries.',
          },
          { lead: '~60% faster document processing', rest: ' - automated PDF report generation with Typst.' },
          {
            lead: 'Serverless processing on AWS Lambda',
            rest: ' - report steps scale on demand with no servers to maintain.',
          },
        ],
      },
    ],
    tags: ['AWS Lambda', 'S3', 'Athena', 'Typst'],
  },
];

// source / live are optional; art is used when there is no screenshot.
export const projects = [
  {
    title: 'Payments and Transactions API',
    lang: 'Java',
    image: null,
    art: {
      repo: 'payments-api',
      dirs: ['.github/workflows', 'frontend', 'src'],
      files: ['docker-compose.yml', 'pom.xml'],
    },
    problem: 'Money APIs must never post a transfer twice or let an account go overdrawn, even when clients retry.',
    built:
      'A Spring Boot REST API for accounts, credits, debits and transfers. Transfers run in a single transaction with row locking and idempotency keys. JWT login, per-user rate limiting, JPQL reports by category, Flyway migrations, Swagger docs, JUnit / Mockito tests, Docker Compose and a CI pipeline that builds and tests on every push.',
    tags: ['Java 17', 'Spring Boot 3', 'Spring Data JPA', 'PostgreSQL', 'Spring Security (JWT)', 'Docker', 'GitHub Actions'],
    source: 'https://github.com/debkalyanmohanty/payments-api',
    live: null,
  },
  {
    title: 'Founder-Investor Networking Platform',
    lang: 'Node.js',
    image: null,
    art: {
      repo: 'deploy.yml',
      dirs: ['build', 'deploy → AWS EC2', 'reload NGINX'],
      files: [],
    },
    problem: 'Founders and investors need a quick way to find relevant matches near them.',
    built:
      'A location-based matching app on the MERN stack, deployed on AWS EC2 behind an NGINX reverse proxy, with a GitHub Actions pipeline for automated builds and deploys. Response times improved by about 50%.',
    tags: ['MERN', 'AWS EC2', 'NGINX', 'GitHub Actions'],
    source: null,
    live: null,
  },
  {
    title: 'TWIN AI',
    lang: 'Node.js',
    image: '/images/twin-ai.webp',
    alt: 'TWIN AI community feed with a search bar and a grid of AI-generated images',
    problem: 'Turn a text prompt into an image and share it with other people.',
    built: 'A web app that generates images from text prompts with the OpenAI API; images are stored and served through Cloudinary and shown in a searchable community feed.',
    tags: ['Node.js', 'Express', 'MongoDB', 'React', 'OpenAI API', 'Cloudinary'],
    source: 'https://github.com/debkalyanmohanty/TWIN_AI',
    live: 'https://twin-ai-clone.netlify.app/',
  },
  {
    title: 'GOIAM',
    lang: 'Go',
    image: null,
    art: {
      repo: 'go-iam-system',
      dirs: ['cmd/server', 'internal'],
      files: ['go.mod', 'go.sum'],
    },
    problem: 'Every service needs sign-in and permission checks; rebuilding them per app is error-prone.',
    built: 'A Go identity and access management service with JWT and OAuth 2.0 authentication and role-based access control (RBAC).',
    tags: ['Go', 'JWT', 'OAuth 2.0', 'RBAC'],
    source: 'https://github.com/debkalyanmohanty/go-iam-system',
    live: null,
  },
  {
    title: 'TwinFin',
    lang: 'Go',
    image: '/images/twin-fin.webp',
    alt: 'TwinFin dashboard showing linked bank accounts, total balance and recent transactions',
    problem: 'Money spread across several bank accounts is hard to track and move.',
    built: 'A React + Go app that links bank accounts through Plaid, shows balances and transactions, and transfers funds with Stripe.',
    tags: ['Go', 'React', 'Plaid API', 'Stripe API'],
    source: 'https://github.com/debkalyanmohanty/Twin-fin',
    live: 'https://twin-fin.vercel.app/sign-up',
  },
];

// kind: 'go' | 'aws' highlights the chip.
export const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'Go (Golang)', kind: 'go' },
      { name: 'Java' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Python' },
      { name: 'SQL' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Gin', kind: 'go' },
      { name: 'GORM', kind: 'go' },
      { name: 'Spring Boot' },
      { name: 'Spring Data JPA' },
      { name: 'Hibernate' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'REST APIs' },
      { name: 'Microservices' },
      { name: 'System design' },
      { name: 'Data pipelines' },
      { name: 'Rate limiting' },
      { name: 'Concurrency' },
      { name: 'Query optimization' },
    ],
  },
  {
    group: 'Cloud',
    items: [
      { name: 'AWS Lambda', kind: 'aws' },
      { name: 'AWS EC2', kind: 'aws' },
      { name: 'AWS S3', kind: 'aws' },
      { name: 'AWS Athena', kind: 'aws' },
      { name: 'AWS IAM', kind: 'aws' },
      { name: 'AWS CloudWatch', kind: 'aws' },
      { name: 'AWS API Gateway', kind: 'aws' },
      { name: 'Serverless', kind: 'aws' },
      { name: 'GCP basics: Cloud Run, Cloud Functions, Cloud Storage, BigQuery' },
    ],
  },
  {
    group: 'DevOps',
    items: [
      { name: 'Docker' },
      { name: 'GitHub Actions' },
      { name: 'Jenkins' },
      { name: 'NGINX' },
      { name: 'Linux' },
      { name: 'Shell' },
      { name: 'Git' },
      { name: 'Incident management & RCA' },
      { name: 'Monitoring & logging' },
    ],
  },
  {
    group: 'Security & Access',
    items: [
      { name: 'AWS Cedar', kind: 'aws' },
      { name: 'ABAC / RBAC' },
      { name: 'IAM least privilege' },
      { name: 'JWT' },
      { name: 'API rate limiting' },
    ],
  },
  {
    group: 'Databases',
    items: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'ClickHouse' },
      { name: 'Oracle' },
      { name: 'Redis' },
      { name: 'AWS Athena', kind: 'aws' },
    ],
  },
  {
    group: 'Other',
    items: [
      { name: 'Typst (PDF automation)' },
      { name: 'Unit testing (JUnit / Mockito)' },
      { name: 'Code review' },
      { name: 'Agile / Scrum' },
    ],
  },
];

export const certification = {
  name: 'AWS Certified Developer - Associate',
  issuer: 'Amazon Web Services',
  date: 'Aug 2025',
  // TODO: add your Credly verification URL, e.g. 'https://www.credly.com/badges/…'
  verifyUrl: null,
};

export const education = {
  degree: 'B.Tech in Information Technology',
  school: 'Veer Surendra Sai University of Technology (VSSUT), Burla',
  date: '2021 - 2025',
  grade: 'CGPA 9.11 / 10',
};
