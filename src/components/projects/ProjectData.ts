import type { Project } from './ProjectCard';

export const projects: Project[] = [
  {
    slug: 'khattri-bank',
    title: 'The Khattri Co-operative Urban Bank Ltd.',
    category: 'Banking Platform',
    status: 'Production',
    description:
      'An end-to-end banking web platform featuring a custom administrative CMS, dynamic content management and integrated backend services.',
    overview:
      'A complete digital banking platform developed to provide customers with access to the bank’s online information and services. The platform includes a dynamic public website, a custom administrative CMS for managing website content, and backend services supporting its operations. The solution was developed and deployed end-to-end, including database integration and production infrastructure.',
    responsibilities: [
      'Developed the public-facing website and backend services end-to-end.',
      'Built a custom administrative dashboard and CMS for managing website content.',
      'Implemented REST API integrations for dynamic content delivery.',
      'Integrated Redis caching to improve data retrieval efficiency.',
      'Configured Nginx for production hosting and deployment.',
      'Integrated OTP functionality and SMTP-based email workflows.',
    ],
    highlights: [
      'End-to-end ownership across frontend, backend, database and production deployment.',
      'Centralized content management through a custom administrative CMS.',
      'REST API-driven content delivery with Redis caching.',
      'Production deployment configured with Nginx.',
    ],
    architecture: `
flowchart LR
    subgraph USERS["ACCESS LAYER"]
        VISITOR["Website Visitors"]
        ADMIN["Bank Administrators"]
    end

    NGINX["Nginx Reverse Proxy"]

    subgraph APPLICATION["APPLICATION LAYER"]
        FRONTEND["React.js Frontend"]
        CMS["Custom Admin Dashboard / CMS"]
        API["Node.js + Express API"]
    end

    subgraph DATA["DATA LAYER"]
        REDIS[("Redis Cache")]
        MYSQL[("MySQL Database")]
    end

    subgraph SERVICES["INTEGRATION SERVICES"]
        OTP["OTP Workflows"]
        SMTP["SMTP Email Service"]
    end

    VISITOR --> NGINX
    ADMIN --> NGINX
    NGINX --> FRONTEND
    NGINX --> CMS
    FRONTEND -->|"REST API Requests"| API
    CMS -->|"REST API Requests"| API
    API <-->|"Cache Operations"| REDIS
    API <-->|"Persistent Data Operations"| MYSQL
    API --> OTP
    API --> SMTP
`,
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Redis', 'Nginx'],
    image: '/images/khattri-bank-homepage.png',
    liveUrl: 'https://khattri.bank.in/',
  },
  {
    slug: 'secure-document-vault',
    title: 'Secure Document Vault',
    category: 'Security Engineering',
    status: 'In Development',
    description:
      'A security-focused document storage and sharing platform designed around private file management, controlled access and secure sharing workflows.',
    overview:
      'Secure Document Vault is an in-progress project focused on building a security-first platform for private document storage and controlled sharing. The planned architecture emphasizes secure authentication, structured document management, access control, expiring sharing links and auditability.',
    responsibilities: [],
    highlights: [],
    architecture: '',
    technologies: ['TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'AWS S3'],
    image: '/images/secure-document-vault.png',
    liveUrl: 'https://khattri.bank.in/',
  },
];
