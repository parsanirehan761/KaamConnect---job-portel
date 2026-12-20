import { COMPANIES, COMPANY_MAP } from './companies';
import type {
  EducationLevel,
  EmploymentType,
  ExperienceLevel,
  JobCategory,
  JobListing,
  PastelTheme,
  WorkMode,
  WorkingSchedule,
} from '../types';

export const JOB_CATEGORIES: JobCategory[] = [
  'Software Development',
  'Frontend Development',
  'Backend Development',
  'Full Stack',
  'Java Development',
  'Python Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'DevOps',
  'UI/UX Design',
  'Product Management',
  'Digital Marketing',
  'Finance',
  'HR',
  'Sales',
  'Business Development',
  'Healthcare',
  'Education',
  'Engineering',
  'Operations',
  'Customer Support',
  'Internships',
  'Government Jobs',
];

export const INDIAN_LOCATIONS: string[] = [
  'Bengaluru, KA',
  'Mumbai, MH',
  'Hyderabad, TS',
  'Pune, MH',
  'Delhi NCR',
  'Chennai, TN',
  'Kolkata, WB',
  'Ahmedabad, GJ',
  'Remote (India)',
  'Remote (Global)',
];

const PASTELS: PastelTheme[] = ['peach', 'mint', 'lavender', 'blue', 'pink', 'gray'];

interface CategoryBlueprint {
  category: JobCategory;
  companyIds: string[];
  roles: Array<{
    title: string;
    level: ExperienceLevel;
    expYears: string;
    minLpa: number;
    maxLpa: number;
    skills: string[];
    education: EducationLevel;
    employmentType?: EmploymentType;
    schedule?: WorkingSchedule;
    workMode?: WorkMode;
    isStipend?: boolean;
  }>;
  summaryStem: string;
  responsibilitiesPool: string[];
  qualificationsPool: string[];
  benefitsPool: string[];
}

const BLUEPRINTS: CategoryBlueprint[] = [
  {
    category: 'Software Development',
    companyIds: ['comp-indusstack', 'comp-sutra-saas', 'comp-zestscale', 'comp-kiranagrid', 'comp-vikram-semi'],
    summaryStem:
      'Architect and ship reliable, well-tested software modules powering core customer workflows with clean abstractions and measurable latency budgets.',
    responsibilitiesPool: [
      'Design modular services and reusable libraries with thorough automated test coverage.',
      'Partner with product managers and designers to translate requirements into resilient technical specs.',
      'Conduct constructive code reviews and uphold observability, logging, and SLO standards.',
      'Profile performance bottlenecks and optimize database queries and memory consumption.',
      'Mentor junior engineers through pairing sessions and technical design walkthroughs.',
    ],
    qualificationsPool: [
      'Strong foundation in data structures, algorithms, concurrency, and distributed systems.',
      'Hands-on production experience shipping maintainable code in TypeScript, Java, Go, or Python.',
      'Familiarity with relational databases, caching layers, and CI/CD delivery pipelines.',
      'Clear written and verbal communication in cross-functional product teams.',
    ],
    benefitsPool: [
      'Comprehensive family medical & mental wellness cover',
      'Annual ₹65,000 learning & conference budget',
      'Flexible hybrid cadence with home-office stipend',
      'Performance-linked bonus and ESOP wealth plan',
    ],
    roles: [
      { title: 'Software Development Engineer I', level: 'Junior', expYears: '1–3 yrs', minLpa: 9, maxLpa: 15, skills: ['TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Git'], education: 'B.Tech / B.E.' },
      { title: 'Senior Software Engineer — Core Platform', level: 'Senior', expYears: '5–8 yrs', minLpa: 24, maxLpa: 36, skills: ['Go', 'Distributed Systems', 'Kafka', 'PostgreSQL', 'Kubernetes'], education: 'B.Tech / B.E.' },
      { title: 'Staff Software Engineer — Developer Experience', level: 'Lead', expYears: '8+ yrs', minLpa: 38, maxLpa: 54, skills: ['System Design', 'TypeScript', 'Rust', 'CI/CD', 'Observability'], education: 'MCA / M.Tech' },
      { title: 'Associate Software Developer', level: 'Fresher', expYears: '0–1 yrs', minLpa: 6, maxLpa: 10, skills: ['Java', 'SQL', 'REST APIs', 'Git', 'Testing'], education: 'B.Tech / B.E.' },
      { title: 'Software Engineer II — Workflow Engine', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 24, skills: ['TypeScript', 'Redis', 'PostgreSQL', 'GraphQL', 'AWS'], education: 'B.Tech / B.E.' },
      { title: 'Principal Software Architect', level: 'Lead', expYears: '9+ yrs', minLpa: 44, maxLpa: 62, skills: ['Architecture', 'Event-Driven', 'Kafka', 'Multi-Region', 'Security'], education: 'MCA / M.Tech' },
      { title: 'Software Engineer — Billing & Ledgers', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 18, maxLpa: 27, skills: ['Go', 'PostgreSQL', 'Idempotency', 'gRPC', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Platform Reliability Software Engineer', level: 'Senior', expYears: '5–7 yrs', minLpa: 26, maxLpa: 38, skills: ['Linux', 'Go', 'Prometheus', 'Kubernetes', 'Terraform'], education: 'B.Tech / B.E.' },
      { title: 'Contract Software Engineer — Integrations', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 14, maxLpa: 22, skills: ['Node.js', 'REST APIs', 'OAuth2', 'Webhooks', 'TypeScript'], education: 'Any Graduate', employmentType: 'Contract', schedule: 'Project-based' },
      { title: 'Software Engineer — Search & Indexing', level: 'Senior', expYears: '4–7 yrs', minLpa: 22, maxLpa: 34, skills: ['Elasticsearch', 'Java', 'Python', 'Distributed Cache', 'AWS'], education: 'B.Tech / B.E.' },
      { title: 'Graduate Software Engineer', level: 'Fresher', expYears: '0–1 yrs', minLpa: 7, maxLpa: 11, skills: ['Python', 'TypeScript', 'SQL', 'Algorithms', 'Unit Testing'], education: 'B.Tech / B.E.' },
      { title: 'Desktop & Electron Systems Engineer', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 16, maxLpa: 25, skills: ['TypeScript', 'Electron', 'C++', 'WebAssembly', 'SQLite'], education: 'B.Tech / B.E.' },
      { title: 'Software Engineer — Payments Gateway', level: 'Junior', expYears: '1–3 yrs', minLpa: 11, maxLpa: 17, skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'REST APIs'], education: 'B.Tech / B.E.' },
    ],
  },
  {
    category: 'Frontend Development',
    companyIds: ['comp-pixelveda', 'comp-shilpa-studio', 'comp-sutra-saas', 'comp-kiranagrid', 'comp-rhythm-studio'],
    summaryStem:
      'Craft accessible, responsive, high-framerate React interfaces with disciplined state management, design-system rigor, and Core Web Vitals accountability.',
    responsibilitiesPool: [
      'Build accessible UI primitives and complex data-dense views in React and TypeScript.',
      'Collaborate closely with product designers to refine typography, motion, and keyboard workflows.',
      'Keep LCP, INP, and CLS within strict budgets through code splitting and smart memoization.',
      'Write component and end-to-end integration tests covering edge states and screen readers.',
      'Maintain and document shared design-system tokens across multi-app repositories.',
    ],
    qualificationsPool: [
      'Deep expertise in React 18/19, TypeScript, modern CSS/Tailwind, and browser rendering internals.',
      'Strong understanding of WCAG 2.1 AA accessibility, semantic HTML, and ARIA patterns.',
      'Experience profiling bundle size, client state caching, and rendering bottlenecks.',
      'Portfolio or live products demonstrating high visual and interactive craftsmanship.',
    ],
    benefitsPool: [
      'MacBook Pro + 4K studio display hardware allowance',
      'Remote-first flexibility & coworking stipend',
      'Design & frontend conference sponsorship',
      'Comprehensive medical coverage + paid recharge week',
    ],
    roles: [
      { title: 'Senior React & TypeScript Engineer', level: 'Senior', expYears: '5–8 yrs', minLpa: 24, maxLpa: 36, skills: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Web Vitals'], education: 'B.Tech / B.E.', workMode: 'Remote' },
      { title: 'Frontend Engineer — Design Systems', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 24, skills: ['React', 'CSS Architecture', 'Storybook', 'ARIA', 'TypeScript'], education: 'B.Tech / B.E.' },
      { title: 'Staff Frontend Architect', level: 'Lead', expYears: '8+ yrs', minLpa: 38, maxLpa: 52, skills: ['React', 'Micro-Frontends', 'WebAssembly', 'Performance', 'TypeScript'], education: 'B.Tech / B.E.' },
      { title: 'Junior React Developer', level: 'Junior', expYears: '1–2 yrs', minLpa: 7, maxLpa: 12, skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'], education: 'Any Graduate' },
      { title: 'Next.js & Commerce Web Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 15, maxLpa: 23, skills: ['Next.js', 'React', 'SSR', 'Tailwind CSS', 'SEO'], education: 'B.Tech / B.E.' },
      { title: 'Frontend Engineer — Interactive Canvas & Audio', level: 'Senior', expYears: '4–7 yrs', minLpa: 25, maxLpa: 38, skills: ['React', 'Canvas', 'WebGL', 'WebAudio', 'TypeScript'], education: 'B.Tech / B.E.' },
      { title: 'UI Engineering Specialist (Accessibility)', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 17, maxLpa: 26, skills: ['React', 'WCAG', 'ARIA', 'Playwright', 'TypeScript'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'Frontend Developer — Analytics Dashboards', level: 'Junior', expYears: '1–3 yrs', minLpa: 10, maxLpa: 16, skills: ['React', 'SVG Charts', 'TypeScript', 'Tailwind CSS', 'SQL'], education: 'B.Tech / B.E.' },
      { title: 'Principal UI Platform Engineer', level: 'Lead', expYears: '9+ yrs', minLpa: 42, maxLpa: 58, skills: ['React', 'Build Tooling', 'Monorepos', 'Design Tokens', 'TypeScript'], education: 'MCA / M.Tech' },
      { title: 'Graduate Frontend Associate', level: 'Fresher', expYears: '0–1 yrs', minLpa: 5.5, maxLpa: 9, skills: ['React', 'JavaScript', 'Tailwind CSS', 'Git', 'Responsive Design'], education: 'B.Tech / B.E.' },
      { title: 'Freelance React UI Consultant', level: 'Senior', expYears: '4–7 yrs', minLpa: 18, maxLpa: 28, skills: ['React', 'Figma', 'TypeScript', 'Framer Motion', 'Tailwind CSS'], education: 'Any Graduate', employmentType: 'Freelance', schedule: 'Flexible hours', workMode: 'Remote' },
      { title: 'Frontend Engineer — Enterprise Portal', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 14, maxLpa: 21, skills: ['React', 'Redux Toolkit', 'TypeScript', 'Jest', 'GraphQL'], education: 'B.Tech / B.E.' },
      { title: 'Web Performance & Core Vitals Engineer', level: 'Senior', expYears: '5–8 yrs', minLpa: 23, maxLpa: 34, skills: ['React', 'Lighthouse', 'HTTP/3', 'Edge Caching', 'TypeScript'], education: 'B.Tech / B.E.' },
    ],
  },
  {
    category: 'Backend Development',
    companyIds: ['comp-navapay', 'comp-sankalp-cloud', 'comp-meghacloud', 'comp-bharatledger', 'comp-kaveri-banktech'],
    summaryStem:
      'Design high-throughput APIs, durable event streams, and fault-tolerant data pipelines handling millions of daily transactions safely.',
    responsibilitiesPool: [
      'Architect low-latency microservices and idempotent transactional endpoints.',
      'Model PostgreSQL, Redis, and Kafka schemas for scale, integrity, and clean migrations.',
      'Implement rate limiting, mTLS, audit logging, and automated failover runbooks.',
      'Collaborate with SREs to set SLIs/SLOs and eliminate tail-latency spikes.',
    ],
    qualificationsPool: [
      'Proven production experience with Node.js, Go, Java, or Python backend frameworks.',
      'Deep fluency in SQL optimization, indexing strategies, and distributed locking.',
      'Experience with message brokers (Kafka, RabbitMQ) and container orchestration.',
    ],
    benefitsPool: [
      'Competitive base + equity / ESOP package',
      'On-call compensation & wellness days',
      'Family health & term life insurance',
      'Tech certification reimbursements',
    ],
    roles: [
      { title: 'Senior Backend Engineer — UPI & Ledger', level: 'Senior', expYears: '5–8 yrs', minLpa: 26, maxLpa: 40, skills: ['Go', 'PostgreSQL', 'Kafka', 'Redis', 'Microservices'], education: 'B.Tech / B.E.' },
      { title: 'Backend Engineer — Node.js & GraphQL', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 15, maxLpa: 23, skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'GraphQL', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Staff Distributed Systems Engineer', level: 'Lead', expYears: '8+ yrs', minLpa: 40, maxLpa: 58, skills: ['Go', 'Rust', 'Raft/Consensus', 'Kafka', 'Kubernetes'], education: 'MCA / M.Tech' },
      { title: 'Backend Developer — API Gateway', level: 'Junior', expYears: '1–3 yrs', minLpa: 9, maxLpa: 15, skills: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'REST APIs'], education: 'B.Tech / B.E.' },
      { title: 'Senior Backend Engineer — Tax Engine', level: 'Senior', expYears: '4–7 yrs', minLpa: 22, maxLpa: 33, skills: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'AWS'], education: 'B.Tech / B.E.' },
      { title: 'Backend Engineer — Real-time Streaming', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 18, maxLpa: 28, skills: ['Go', 'Kafka', 'ClickHouse', 'gRPC', 'Kubernetes'], education: 'B.Tech / B.E.' },
      { title: 'Associate Backend Engineer', level: 'Fresher', expYears: '0–1 yrs', minLpa: 6.5, maxLpa: 10, skills: ['Java', 'SQL', 'Spring Boot', 'Git', 'HTTP'], education: 'B.Tech / B.E.' },
      { title: 'Principal Backend Architect — Banking', level: 'Lead', expYears: '10+ yrs', minLpa: 45, maxLpa: 65, skills: ['Java', 'Event Sourcing', 'Oracle/Postgres', 'Kafka', 'PCI-DSS'], education: 'MCA / M.Tech' },
      { title: 'Backend Engineer — Identity & Auth', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 17, maxLpa: 25, skills: ['Go', 'OAuth2', 'OIDC', 'PostgreSQL', 'Security'], education: 'B.Tech / B.E.' },
      { title: 'Part-Time Backend API Mentor / Reviewer', level: 'Senior', expYears: '5+ yrs', minLpa: 12, maxLpa: 18, skills: ['Node.js', 'SQL', 'System Design', 'Code Review'], education: 'B.Tech / B.E.', employmentType: 'Part-time', schedule: 'Flexible hours', workMode: 'Remote' },
      { title: 'Backend Engineer — Search & Graph', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 16, maxLpa: 24, skills: ['Python', 'Elasticsearch', 'Neo4j', 'Redis', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Database Control Plane Engineer', level: 'Senior', expYears: '5–8 yrs', minLpa: 28, maxLpa: 42, skills: ['PostgreSQL', 'Kubernetes Operators', 'Go', 'Linux', 'Terraform'], education: 'MCA / M.Tech' },
      { title: 'Junior API & Microservices Developer', level: 'Junior', expYears: '1–2 yrs', minLpa: 8, maxLpa: 13, skills: ['Node.js', 'TypeScript', 'MongoDB', 'Docker', 'REST'], education: 'MCA / M.Tech' },
    ],
  },
  {
    category: 'Full Stack',
    companyIds: ['comp-kiranagrid', 'comp-sutra-saas', 'comp-meera-commerce', 'comp-swastika-hr', 'comp-zestscale'],
    summaryStem:
      'Own end-to-end product slices from PostgreSQL schema and typed APIs to polished React interfaces, shipping iteratively with real customer feedback.',
    responsibilitiesPool: [
      'Deliver complete vertical features across React frontend, Node/Python APIs, and SQL storage.',
      'Instrument telemetry and conversion analytics to measure feature impact post-launch.',
      'Maintain clean API contracts with end-to-end TypeScript validation.',
      'Participate in sprint planning, customer discovery calls, and rapid bug triage.',
    ],
    qualificationsPool: [
      'Fluency across React + TypeScript on the client and Node.js/Python/Java on the server.',
      'Strong SQL modeling skills and familiarity with cloud deployment workflows.',
      'Product-minded engineering mindset with bias for pragmatic simplicity.',
    ],
    benefitsPool: [
      'Flexible hybrid or remote collaboration',
      'ESOP ownership in fast-growing product teams',
      'Health insurance for self, spouse & parents',
      'Annual equipment & learning allowance',
    ],
    roles: [
      { title: 'Senior Full Stack Engineer (React + Node)', level: 'Senior', expYears: '4–7 yrs', minLpa: 22, maxLpa: 34, skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'], education: 'B.Tech / B.E.' },
      { title: 'Full Stack Product Engineer', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 14, maxLpa: 22, skills: ['React', 'Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'], education: 'B.Tech / B.E.', workMode: 'Remote' },
      { title: 'Founding Full Stack Engineer', level: 'Senior', expYears: '4–8 yrs', minLpa: 24, maxLpa: 38, skills: ['React', 'Node.js', 'GraphQL', 'Redis', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Full Stack Developer — HRIS & Payroll', level: 'Junior', expYears: '1–3 yrs', minLpa: 8, maxLpa: 14, skills: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Tailwind CSS'], education: 'Any Graduate' },
      { title: 'Lead Full Stack Architect', level: 'Lead', expYears: '7+ yrs', minLpa: 34, maxLpa: 48, skills: ['React', 'Node.js', 'System Design', 'Kubernetes', 'PostgreSQL'], education: 'MCA / M.Tech' },
      { title: 'Full Stack Engineer — Python & React', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 24, skills: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Junior Full Stack Engineer (MERN/PERN)', level: 'Junior', expYears: '1–2 yrs', minLpa: 7, maxLpa: 12, skills: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'TypeScript'], education: 'B.Tech / B.E.' },
      { title: 'Full Stack Engineer — D2C Checkout', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 15, maxLpa: 23, skills: ['Next.js', 'Node.js', 'Redis', 'Stripe/UPI', 'TypeScript'], education: 'B.Tech / B.E.' },
      { title: 'Graduate Full Stack Trainee', level: 'Fresher', expYears: '0–1 yrs', minLpa: 5.5, maxLpa: 8.5, skills: ['React', 'Node.js', 'SQL', 'JavaScript', 'Git'], education: 'B.Tech / B.E.' },
      { title: 'Contract Full Stack Specialist', level: 'Senior', expYears: '4–6 yrs', minLpa: 18, maxLpa: 28, skills: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'AWS'], education: 'Any Graduate', employmentType: 'Contract', workMode: 'Remote' },
      { title: 'Full Stack Engineer — EdTech Labs', level: 'Mid-Level', expYears: '2–4 yrs', minLpa: 13, maxLpa: 20, skills: ['React', 'WebSockets', 'Node.js', 'PostgreSQL', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Staff Product Engineer — Full Stack', level: 'Lead', expYears: '8+ yrs', minLpa: 36, maxLpa: 52, skills: ['TypeScript', 'React', 'Distributed SQL', 'Observability', 'CI/CD'], education: 'B.Tech / B.E.' },
    ],
  },
  {
    category: 'Java Development',
    companyIds: ['comp-indusstack', 'comp-kaveri-banktech', 'comp-navapay', 'comp-bharatledger', 'comp-dhanaraksha'],
    summaryStem:
      'Build rock-solid JVM microservices using Java 21, Spring Boot, and event-driven patterns for enterprise banking, billing, and logistics cores.',
    responsibilitiesPool: [
      'Design and implement high-concurrency Spring Boot 3 microservices with Java 17/21.',
      'Optimize JVM heap tuning, connection pooling, and Hibernate/JDBC query plans.',
      'Integrate Apache Kafka topics with schema registries and dead-letter recovery.',
      'Write JUnit 5, Testcontainers, and contract tests to ensure zero-regression deployments.',
    ],
    qualificationsPool: [
      'Deep expertise in Core Java, collections, concurrency, and Spring Boot ecosystem.',
      'Strong SQL knowledge (PostgreSQL / Oracle) and messaging (Kafka / ActiveMQ).',
      'Experience deploying containerized JVM apps onto Kubernetes or OpenShift.',
    ],
    benefitsPool: [
      'Structured career progression & certification bonus',
      'Comprehensive health cover + low-interest staff loans',
      'Hybrid Bangalore/Chennai/Hyderabad hubs',
      'Annual performance bonus & gratuity',
    ],
    roles: [
      { title: 'Senior Java & Spring Boot Developer', level: 'Senior', expYears: '5–8 yrs', minLpa: 22, maxLpa: 34, skills: ['Java 21', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Kubernetes'], education: 'B.Tech / B.E.' },
      { title: 'Java Microservices Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 14, maxLpa: 22, skills: ['Java 17', 'Spring Boot', 'Hibernate', 'Redis', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Lead Java Platform Architect', level: 'Lead', expYears: '8+ yrs', minLpa: 36, maxLpa: 52, skills: ['Java', 'Spring Cloud', 'Event Sourcing', 'Kafka', 'AWS'], education: 'MCA / M.Tech' },
      { title: 'Junior Java Developer', level: 'Junior', expYears: '1–3 yrs', minLpa: 7, maxLpa: 12, skills: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'JUnit'], education: 'B.Tech / B.E.' },
      { title: 'Core Java Engineer — Low Latency Trading', level: 'Senior', expYears: '5–8 yrs', minLpa: 28, maxLpa: 44, skills: ['Core Java', 'Concurrency', 'Netty', 'LMAX Disruptor', 'Linux'], education: 'B.Tech / B.E.' },
      { title: 'Java Full Stack Developer (Spring + React)', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 15, maxLpa: 23, skills: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL'], education: 'B.Tech / B.E.' },
      { title: 'Associate Java Trainee Engineer', level: 'Fresher', expYears: '0–1 yrs', minLpa: 5, maxLpa: 8.5, skills: ['Java', 'OOP', 'SQL', 'Spring Boot', 'Git'], education: 'MCA / M.Tech' },
      { title: 'Java Integration Specialist — FinTech', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 24, skills: ['Java', 'Spring Integration', 'ISO 20022', 'Kafka', 'Oracle'], education: 'B.Tech / B.E.' },
      { title: 'Staff JVM & Distributed Data Engineer', level: 'Lead', expYears: '9+ yrs', minLpa: 40, maxLpa: 56, skills: ['Java', 'Apache Flink', 'Kafka', 'Cassandra', 'JVM Tuning'], education: 'MCA / M.Tech' },
      { title: 'Java API Engineer — Healthcare Interop', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 13, maxLpa: 20, skills: ['Java', 'Spring Boot', 'HL7 FHIR', 'PostgreSQL', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Java Backend Contractor — Cloud Migration', level: 'Senior', expYears: '5–7 yrs', minLpa: 20, maxLpa: 30, skills: ['Java', 'Spring Boot', 'AWS ECS', 'Terraform', 'Postgres'], education: 'B.Tech / B.E.', employmentType: 'Contract' },
      { title: 'Senior Java & Kotlin Backend Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 23, maxLpa: 35, skills: ['Java', 'Kotlin', 'Spring WebFlux', 'PostgreSQL', 'Kafka'], education: 'B.Tech / B.E.' },
    ],
  },
  {
    category: 'Python Development',
    companyIds: ['comp-sankhya-data', 'comp-vaani-ai', 'comp-prana-bio', 'comp-vasudha-green', 'comp-bharatledger'],
    summaryStem:
      'Engineer clean, typed Python services, high-speed FastAPI backends, and automated ETL/bioinformatics pipelines at production scale.',
    responsibilitiesPool: [
      'Build asynchronous FastAPI/Django APIs with strict Pydantic validation and OpenAPI docs.',
      'Develop reliable Airflow/Dagster data workflows and background Celery task workers.',
      'Write comprehensive pytest suites, static mypy checks, and clean CI pipelines.',
      'Collaborate with ML and analytics teams to productionize heavy compute workloads.',
    ],
    qualificationsPool: [
      'Strong mastery of modern Python 3.11+, async IO, typing, and packaging.',
      'Production experience with FastAPI or Django, PostgreSQL, and Redis.',
      'Familiarity with Docker, cloud object storage, and profiling Python memory/CPU.',
    ],
    benefitsPool: [
      'Remote-friendly hybrid schedule',
      'GPU/cloud sandbox budget',
      'Medical & parental insurance',
      'Annual performance & ESOP awards',
    ],
    roles: [
      { title: 'Senior Python & FastAPI Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 22, maxLpa: 33, skills: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Python Backend Developer (Django)', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 13, maxLpa: 21, skills: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Redis'], education: 'B.Tech / B.E.' },
      { title: 'Python Automation & Scraping Engineer', level: 'Junior', expYears: '1–3 yrs', minLpa: 8, maxLpa: 13, skills: ['Python', 'Playwright', 'AsyncIO', 'SQL', 'Docker'], education: 'Any Graduate' },
      { title: 'Staff Python Platform Architect', level: 'Lead', expYears: '8+ yrs', minLpa: 36, maxLpa: 50, skills: ['Python', 'Distributed Systems', 'Ray', 'Kubernetes', 'PostgreSQL'], education: 'MCA / M.Tech' },
      { title: 'Python Engineer — Bioinformatics Pipelines', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 25, skills: ['Python', 'Pandas', 'Nextflow', 'AWS Batch', 'SQL'], education: 'MCA / M.Tech' },
      { title: 'Junior Python Developer', level: 'Junior', expYears: '1–2 yrs', minLpa: 6.5, maxLpa: 11, skills: ['Python', 'Flask', 'SQL', 'Git', 'Pytest'], education: 'B.Tech / B.E.' },
      { title: 'Python Telemetry & IoT Backend Engineer', level: 'Senior', expYears: '5–7 yrs', minLpa: 21, maxLpa: 31, skills: ['Python', 'MQTT', 'TimescaleDB', 'FastAPI', 'AWS'], education: 'B.Tech / B.E.' },
      { title: 'Python Quant & Risk Developer', level: 'Senior', expYears: '4–8 yrs', minLpa: 27, maxLpa: 42, skills: ['Python', 'NumPy', 'SciPy', 'Pandas', 'PostgreSQL'], education: 'MCA / M.Tech' },
      { title: 'Graduate Python Software Engineer', level: 'Fresher', expYears: '0–1 yrs', minLpa: 5.5, maxLpa: 9, skills: ['Python', 'SQL', 'REST APIs', 'Linux', 'Git'], education: 'B.Tech / B.E.' },
      { title: 'Python SDK & CLI Tools Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 17, maxLpa: 26, skills: ['Python', 'Typer', 'AsyncIO', 'PyPI', 'GitHub Actions'], education: 'B.Tech / B.E.', workMode: 'Remote' },
      { title: 'Contract Python Migration Engineer', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 15, maxLpa: 22, skills: ['Python', 'ETL', 'SQLAlchemy', 'Snowflake', 'Airflow'], education: 'Any Graduate', employmentType: 'Contract' },
      { title: 'Lead Python Data Platform Engineer', level: 'Lead', expYears: '7+ yrs', minLpa: 32, maxLpa: 46, skills: ['Python', 'Apache Spark', 'Dagster', 'Delta Lake', 'AWS'], education: 'MCA / M.Tech' },
    ],
  },
  {
    category: 'Artificial Intelligence',
    companyIds: ['comp-vaani-ai', 'comp-bodhi-research', 'comp-drishti-ai', 'comp-arogya-pulse', 'comp-meghacloud'],
    summaryStem:
      'Design, evaluate, and productionize applied AI systems including multilingual speech models, RAG architectures, and low-latency inference pipelines.',
    responsibilitiesPool: [
      'Build grounded retrieval, evaluation harnesses, and guardrail layers for enterprise workflows.',
      'Optimize model serving latency, batching, and quantization on vLLM/TensorRT.',
      'Design reproducible offline and online A/B evaluation datasets with domain experts.',
      'Collaborate closely with security and product leads on privacy and safety guarantees.',
    ],
    qualificationsPool: [
      'Strong Python, PyTorch, Hugging Face, and retrieval/embedding evaluation experience.',
      'Experience deploying transformer or speech models with real latency/cost telemetry.',
      'Ability to separate measurable product value from hype with rigorous benchmarks.',
    ],
    benefitsPool: [
      'Dedicated multi-GPU compute cluster access',
      'Top-conference publication & travel sponsorship',
      'Generous ESOP equity & medical insurance',
      'Flexible deep-research schedule',
    ],
    roles: [
      { title: 'Applied AI Engineer — Multilingual Speech', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 20, maxLpa: 32, skills: ['PyTorch', 'Speech ASR', 'Python', 'vLLM', 'CUDA'], education: 'MCA / M.Tech' },
      { title: 'Senior AI Systems Architect', level: 'Senior', expYears: '5–8 yrs', minLpa: 34, maxLpa: 50, skills: ['LLMs', 'RAG Evaluation', 'PyTorch', 'Kubernetes', 'Vector DB'], education: 'MCA / M.Tech' },
      { title: 'AI Evaluation & Alignment Researcher', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 22, maxLpa: 34, skills: ['Python', 'Benchmarks', 'PyTorch', 'NLP', 'Statistics'], education: 'PhD / Research' },
      { title: 'Computer Vision AI Engineer — Edge', level: 'Senior', expYears: '4–7 yrs', minLpa: 26, maxLpa: 38, skills: ['PyTorch', 'ONNX', 'TensorRT', 'OpenCV', 'C++'], education: 'MCA / M.Tech' },
      { title: 'Lead Generative AI Platform Engineer', level: 'Lead', expYears: '7+ yrs', minLpa: 42, maxLpa: 60, skills: ['Distributed Inference', 'PyTorch', 'Triton', 'Python', 'Security'], education: 'MCA / M.Tech' },
      { title: 'Junior Applied AI Developer', level: 'Junior', expYears: '1–3 yrs', minLpa: 11, maxLpa: 18, skills: ['Python', 'FastAPI', 'Embeddings', 'PyTorch', 'PostgreSQL'], education: 'B.Tech / B.E.' },
      { title: 'AI Product Solutions Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 18, maxLpa: 28, skills: ['Python', 'APIs', 'Eval Harnesses', 'SQL', 'TypeScript'], education: 'B.Tech / B.E.' },
      { title: 'Healthcare Clinical NLP Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 27, maxLpa: 40, skills: ['NLP', 'PyTorch', 'FHIR', 'Python', 'Privacy'], education: 'MCA / M.Tech' },
      { title: 'Conversational Voice AI Engineer', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 19, maxLpa: 30, skills: ['WebRTC', 'TTS/ASR', 'Python', 'PyTorch', 'Latency Tuning'], education: 'B.Tech / B.E.' },
      { title: 'AI Infrastructure & GPU Ops Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 28, maxLpa: 42, skills: ['Kubernetes', 'NVIDIA GPU Operator', 'Slurm', 'Terraform', 'Go'], education: 'B.Tech / B.E.' },
      { title: 'Research Fellow — Indic Language Models', level: 'Fresher', expYears: '0–2 yrs', minLpa: 10, maxLpa: 16, skills: ['PyTorch', 'Tokenization', 'Python', 'NLP', 'Linux'], education: 'MCA / M.Tech' },
      { title: 'Principal AI Safety & Governance Lead', level: 'Lead', expYears: '8+ yrs', minLpa: 40, maxLpa: 58, skills: ['Red Teaming', 'AI Governance', 'Evaluations', 'Python', 'Policy'], education: 'PhD / Research' },
    ],
  },
  {
    category: 'Machine Learning',
    companyIds: ['comp-drishti-ai', 'comp-vaani-ai', 'comp-navapay', 'comp-kiranagrid', 'comp-urjatek'],
    summaryStem:
      'Build tabular, ranking, fraud-detection, and forecasting ML models from feature stores to low-latency online scoring.',
    responsibilitiesPool: [
      'Train and calibrate gradient-boosted, deep-learning, and time-series forecasting models.',
      'Engineer real-time feature pipelines using Feast, Kafka, and Spark.',
      'Monitor data drift, feature parity, and model calibration in production.',
      'Partner with backend engineers to ship shadow deployments and automated rollback checks.',
    ],
    qualificationsPool: [
      'Solid grasp of statistical modeling, cross-validation, and ML failure modes.',
      'Experience with PyTorch, XGBoost/LightGBM, scikit-learn, and MLflow.',
      'Production deployment familiarity using Docker, FastAPI, or BentoML.',
    ],
    benefitsPool: [
      'High-impact ML ownership from day one',
      'Conference & research paper bonuses',
      'ESOPs + comprehensive medical plan',
      'Hybrid/remote flexibility',
    ],
    roles: [
      { title: 'Senior Machine Learning Engineer — Fraud', level: 'Senior', expYears: '4–7 yrs', minLpa: 26, maxLpa: 40, skills: ['Python', 'XGBoost', 'PyTorch', 'Kafka', 'Feature Store'], education: 'MCA / M.Tech' },
      { title: 'Machine Learning Engineer — Demand Forecasting', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 17, maxLpa: 27, skills: ['Python', 'Time Series', 'LightGBM', 'SQL', 'Airflow'], education: 'B.Tech / B.E.' },
      { title: 'MLOps Platform Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 24, maxLpa: 36, skills: ['MLflow', 'Kubeflow', 'Docker', 'Terraform', 'Python'], education: 'B.Tech / B.E.' },
      { title: 'Lead Computer Vision ML Engineer', level: 'Lead', expYears: '7+ yrs', minLpa: 36, maxLpa: 52, skills: ['PyTorch', 'Segmentation', 'CUDA', 'C++', 'MLOps'], education: 'PhD / Research' },
      { title: 'Junior Machine Learning Engineer', level: 'Junior', expYears: '1–2 yrs', minLpa: 9, maxLpa: 15, skills: ['Python', 'Scikit-learn', 'PyTorch', 'SQL', 'Docker'], education: 'B.Tech / B.E.' },
      { title: 'Recommendation & Search Ranking ML Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 27, maxLpa: 41, skills: ['Two-Tower', 'PyTorch', 'Spark', 'Faiss', 'Python'], education: 'MCA / M.Tech' },
      { title: 'Battery Telemetry ML Engineer — EV', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 18, maxLpa: 28, skills: ['Python', 'LSTM', 'Signal Processing', 'TimescaleDB', 'AWS'], education: 'MCA / M.Tech' },
      { title: 'Staff Applied Scientist — Credit Risk', level: 'Lead', expYears: '8+ yrs', minLpa: 38, maxLpa: 55, skills: ['Scorecards', 'Causal ML', 'Python', 'SQL', 'Governance'], education: 'PhD / Research' },
      { title: 'ML Data Pipeline Engineer', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 15, maxLpa: 24, skills: ['PySpark', 'Python', 'Delta Lake', 'Airflow', 'SQL'], education: 'B.Tech / B.E.' },
      { title: 'Graduate Machine Learning Associate', level: 'Fresher', expYears: '0–1 yrs', minLpa: 7, maxLpa: 11, skills: ['Python', 'PyTorch', 'Statistics', 'SQL', 'Git'], education: 'B.Tech / B.E.' },
      { title: 'Acoustic & Audio ML Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 20, maxLpa: 30, skills: ['PyTorch', 'DSP', 'Audio ML', 'Python', 'C++'], education: 'MCA / M.Tech' },
      { title: 'Credit Underwriting ML Specialist', level: 'Senior', expYears: '5–8 yrs', minLpa: 25, maxLpa: 37, skills: ['Python', 'Explainable AI', 'SHAP', 'SQL', 'Risk Modeling'], education: 'MCA / M.Tech' },
    ],
  },
  {
    category: 'Data Science',
    companyIds: ['comp-sankhya-data', 'comp-kiranagrid', 'comp-verve-retail', 'comp-dhanaraksha', 'comp-tarang-media'],
    summaryStem:
      'Turn messy operational telemetry into rigorous experiments, causal insights, and interactive decision models for leadership and product teams.',
    responsibilitiesPool: [
      'Design statistically sound A/B tests, holdouts, and quasi-experimental impact studies.',
      'Build clean dbt data models and executive BI dashboards with zero metric drift.',
      'Investigate retention, funnel drop-offs, and unit economics across cohorts.',
      'Present crisp narratives and actionable recommendations to business stakeholders.',
    ],
    qualificationsPool: [
      'Expert fluency in SQL, Python (Pandas/Statsmodels), and statistical inference.',
      'Hands-on experience with dbt, Snowflake/BigQuery, and modern BI visualization.',
      'Strong business judgment and ability to frame ambiguous questions quantitatively.',
    ],
    benefitsPool: [
      'Hybrid work model with collaborative analytics guilds',
      'Annual learning & conference stipend',
      'Family medical insurance + wellness benefits',
      'Performance bonus & stock options',
    ],
    roles: [
      { title: 'Senior Data Scientist — Growth & Experimentation', level: 'Senior', expYears: '4–7 yrs', minLpa: 23, maxLpa: 35, skills: ['Python', 'SQL', 'Causal Inference', 'A/B Testing', 'dbt'], education: 'MCA / M.Tech' },
      { title: 'Data Analyst — FinTech & Reconciliation', level: 'Junior', expYears: '1–3 yrs', minLpa: 8, maxLpa: 13, skills: ['SQL', 'Python', 'Power BI', 'Excel', 'Statistics'], education: 'Any Graduate' },
      { title: 'Lead Analytics Engineer (dbt + Warehouse)', level: 'Lead', expYears: '6+ yrs', minLpa: 30, maxLpa: 44, skills: ['dbt', 'Snowflake', 'SQL', 'Python', 'Data Modeling'], education: 'B.Tech / B.E.' },
      { title: 'Product Data Scientist — Consumer Streaming', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 16, maxLpa: 25, skills: ['SQL', 'Python', 'Cohort Analysis', 'Tableau', 'Experimentation'], education: 'B.Tech / B.E.' },
      { title: 'Business Intelligence & SQL Analyst', level: 'Junior', expYears: '1–2 yrs', minLpa: 6.5, maxLpa: 10.5, skills: ['SQL', 'Looker/Metabase', 'Excel', 'Python', 'Data Hygiene'], education: 'Any Graduate' },
      { title: 'Principal Decision Scientist', level: 'Lead', expYears: '8+ yrs', minLpa: 38, maxLpa: 54, skills: ['Econometrics', 'Optimization', 'Python', 'SQL', 'Executive Strategy'], education: 'PhD / Research' },
      { title: 'Pricing & Merchandising Data Scientist', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 17, maxLpa: 26, skills: ['Python', 'Elasticity Modeling', 'SQL', 'Optimization', 'Looker'], education: 'MBA / PGDM' },
      { title: 'Junior Data Science Associate', level: 'Fresher', expYears: '0–1 yrs', minLpa: 6, maxLpa: 9.5, skills: ['Python', 'SQL', 'Statistics', 'Pandas', 'Visualization'], education: 'B.Tech / B.E.' },
      { title: 'Supply Chain Data Analyst', level: 'Mid-Level', expYears: '2–4 yrs', minLpa: 12, maxLpa: 18, skills: ['SQL', 'Python', 'Tableau', 'Operations Research', 'Excel'], education: 'B.Tech / B.E.' },
      { title: 'Marketing Attribution Data Scientist', level: 'Senior', expYears: '4–7 yrs', minLpa: 21, maxLpa: 32, skills: ['MMM', 'Python', 'Bayesian Stats', 'SQL', 'BigQuery'], education: 'MCA / M.Tech' },
      { title: 'Clinical Data Scientist', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 25, skills: ['R/Python', 'Biostatistics', 'SQL', 'Survival Analysis', 'HIPAA'], education: 'MCA / M.Tech' },
      { title: 'Remote Data Analyst — SaaS Metrics', level: 'Junior', expYears: '1–3 yrs', minLpa: 8.5, maxLpa: 13.5, skills: ['SQL', 'dbt', 'Metabase', 'Python', 'SaaS KPIs'], education: 'Any Graduate', workMode: 'Remote' },
    ],
  },
  {
    category: 'Cybersecurity',
    companyIds: ['comp-kavach-sec', 'comp-trishul-sec', 'comp-astra-defense', 'comp-navapay', 'comp-loksetu-gov'],
    summaryStem:
      'Defend cloud workloads, APIs, and enterprise endpoints through zero-trust architecture, red-team assessments, and real-time threat detection.',
    responsibilitiesPool: [
      'Conduct threat modeling, SAST/DAST reviews, and penetration tests before major releases.',
      'Build automated detection rules and SOAR playbooks across SIEM and cloud audit trails.',
      'Harden Kubernetes clusters, IAM policies, KMS key rotation, and secrets management.',
      'Partner with compliance teams on ISO 27001, SOC 2 Type II, and CERT-In readiness.',
    ],
    qualificationsPool: [
      'Hands-on expertise across OWASP Top 10, cloud IAM, network protocols, and Linux internals.',
      'Experience with SIEM tools, vulnerability scanners, or adversarial red-teaming.',
      'Relevant practical track record or certifications (OSCP, CISSP, AWS Security) valued.',
    ],
    benefitsPool: [
      'SANS / OSCP / cloud security certification sponsorship',
      'Hardware lab & bug bounty recognition bonuses',
      'Remote-first or Pune/Bengaluru security hubs',
      'Comprehensive medical & wellness coverage',
    ],
    roles: [
      { title: 'Senior Cloud Security Architect', level: 'Senior', expYears: '5–8 yrs', minLpa: 28, maxLpa: 42, skills: ['AWS IAM', 'Zero Trust', 'Kubernetes Security', 'Terraform', 'Threat Modeling'], education: 'B.Tech / B.E.' },
      { title: 'Application Security (AppSec) Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 17, maxLpa: 27, skills: ['OWASP', 'SAST/DAST', 'Python', 'Burp Suite', 'CI/CD Security'], education: 'B.Tech / B.E.' },
      { title: 'SOC Detection & Threat Hunter', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 14, maxLpa: 22, skills: ['SIEM', 'Sigma Rules', 'Incident Response', 'Linux', 'MITRE ATT&CK'], education: 'B.Tech / B.E.', schedule: 'Shift work' },
      { title: 'Penetration Tester / Red Team Specialist', level: 'Senior', expYears: '4–7 yrs', minLpa: 22, maxLpa: 34, skills: ['Red Teaming', 'Active Directory', 'API Pentesting', 'Exploit Dev', 'Python'], education: 'B.Tech / B.E.' },
      { title: 'Security Operations Analyst (L1/L2)', level: 'Junior', expYears: '1–3 yrs', minLpa: 7.5, maxLpa: 12.5, skills: ['SOC Monitoring', 'Splunk', 'Phishing Triage', 'Networking', 'Firewall'], education: 'B.Tech / B.E.', schedule: 'Shift work' },
      { title: 'Lead Product Security Engineer', level: 'Lead', expYears: '8+ yrs', minLpa: 38, maxLpa: 54, skills: ['Cryptography', 'Supply Chain SBOM', 'Go', 'Security Architecture', 'SOC2'], education: 'MCA / M.Tech' },
      { title: 'IAM & Zero-Trust Identity Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 25, skills: ['OIDC', 'SAML', 'Okta/Keycloak', 'PAM', 'Python'], education: 'B.Tech / B.E.' },
      { title: 'GRC & InfoSec Compliance Lead', level: 'Senior', expYears: '5–8 yrs', minLpa: 20, maxLpa: 30, skills: ['ISO 27001', 'SOC 2', 'RBI Guidelines', 'Risk Audit', 'DPDP Act'], education: 'MBA / PGDM' },
      { title: 'Junior Security Engineer — Vulnerability Ops', level: 'Fresher', expYears: '0–1 yrs', minLpa: 6, maxLpa: 9.5, skills: ['Linux', 'Networking', 'OWASP', 'Python', 'Vulnerability Triage'], education: 'B.Tech / B.E.' },
      { title: 'IoT & Firmware Security Researcher', level: 'Senior', expYears: '4–7 yrs', minLpa: 24, maxLpa: 36, skills: ['Embedded C', 'UART/JTAG', 'Reverse Engineering', 'mTLS', 'Hardware Security'], education: 'MCA / M.Tech' },
      { title: 'DevSecOps Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 18, maxLpa: 27, skills: ['GitHub Actions', 'Trivy', 'OPA', 'Kubernetes', 'Terraform'], education: 'B.Tech / B.E.', workMode: 'Remote' },
      { title: 'Principal CISO Advisory Consultant', level: 'Lead', expYears: '10+ yrs', minLpa: 44, maxLpa: 64, skills: ['Enterprise Security', 'Board Advisory', 'Incident Command', 'Zero Trust'], education: 'MBA / PGDM' },
    ],
  },
  {
    category: 'Cloud Computing',
    companyIds: ['comp-meghacloud', 'comp-sankalp-cloud', 'comp-sahyadri-consult', 'comp-indusstack', 'comp-vasudha-green'],
    summaryStem:
      'Design sovereign, resilient, cost-efficient multi-cloud topologies across AWS, GCP, and Azure with Infrastructure as Code.',
    responsibilitiesPool: [
      'Architect multi-AZ VPC networking, private peering, and disaster recovery topologies.',
      'Build reusable Terraform/OpenTofu modules with automated FinOps tagging and budget alerts.',
      'Migrate legacy monolith workloads to cloud-native managed databases and serverless primitives.',
      'Author clear cloud architecture blueprints and lead Well-Architected reviews.',
    ],
    qualificationsPool: [
      'Deep expertise in AWS, GCP, or Azure networking, IAM, storage, and compute primitives.',
      'Hands-on Terraform/Pulumi IaC and Linux systems administration fluency.',
      'Track record driving measurable cloud cost optimization without losing availability.',
    ],
    benefitsPool: [
      '100% reimbursement for cloud certifications',
      'Flexible hybrid schedule + remote days',
      'Health coverage for parents & dependents',
      'Performance bonus & annual increments',
    ],
    roles: [
      { title: 'Senior Cloud Infrastructure Architect (AWS)', level: 'Senior', expYears: '6–9 yrs', minLpa: 28, maxLpa: 44, skills: ['AWS', 'Terraform', 'Networking', 'Multi-Region', 'Security'], education: 'B.Tech / B.E.' },
      { title: 'Cloud Platform Engineer (GCP / Kubernetes)', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 17, maxLpa: 26, skills: ['GCP', 'GKE', 'Terraform', 'IAM', 'Cloud Run'], education: 'B.Tech / B.E.' },
      { title: 'FinOps & Cloud Cost Engineer', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 15, maxLpa: 24, skills: ['AWS Cost Explorer', 'Kubecost', 'Python', 'SQL', 'Terraform'], education: 'B.Tech / B.E.' },
      { title: 'Junior Cloud Support & Operations Engineer', level: 'Junior', expYears: '1–3 yrs', minLpa: 7.5, maxLpa: 12, skills: ['AWS', 'Linux', 'Bash', 'Networking', 'Monitoring'], education: 'B.Tech / B.E.' },
      { title: 'Lead Azure Enterprise Architect', level: 'Lead', expYears: '8+ yrs', minLpa: 36, maxLpa: 52, skills: ['Azure', 'AKS', 'Bicep/Terraform', 'Entra ID', 'ExpressRoute'], education: 'MCA / M.Tech' },
      { title: 'Cloud Migration Specialist', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 24, skills: ['AWS', 'DMS', 'Docker', 'PostgreSQL', 'Terraform'], education: 'B.Tech / B.E.' },
      { title: 'Sovereign Cloud Networking Engineer', level: 'Senior', expYears: '5–8 yrs', minLpa: 25, maxLpa: 38, skills: ['BGP', 'Cilium', 'VPC', 'Istio', 'Linux Kernel'], education: 'B.Tech / B.E.' },
      { title: 'Associate Cloud Administrator', level: 'Fresher', expYears: '0–1 yrs', minLpa: 5.5, maxLpa: 9, skills: ['Linux', 'AWS Basics', 'Networking', 'Python', 'Git'], education: 'B.Tech / B.E.' },
      { title: 'Serverless & Edge Compute Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 18, maxLpa: 27, skills: ['Cloudflare Workers', 'AWS Lambda', 'DynamoDB', 'TypeScript', 'IaC'], education: 'B.Tech / B.E.', workMode: 'Remote' },
      { title: 'Staff Cloud Reliability Architect', level: 'Lead', expYears: '9+ yrs', minLpa: 42, maxLpa: 60, skills: ['Multi-Cloud', 'Chaos Engineering', 'Terraform', 'Kubernetes', 'SRE'], education: 'MCA / M.Tech' },
      { title: 'Cloud Storage & Backup Specialist', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 14, maxLpa: 21, skills: ['Ceph', 'S3', 'Kubernetes CSI', 'Linux', 'Go'], education: 'B.Tech / B.E.' },
      { title: 'Hybrid Cloud Solutions Consultant', level: 'Senior', expYears: '5–8 yrs', minLpa: 24, maxLpa: 36, skills: ['AWS', 'VMware', 'OpenShift', 'Terraform', 'Architecture'], education: 'B.Tech / B.E.' },
    ],
  },
  {
    category: 'DevOps',
    companyIds: ['comp-zestscale', 'comp-meghacloud', 'comp-sankalp-cloud', 'comp-navapay', 'comp-tarang-media'],
    summaryStem:
      'Automate zero-downtime delivery pipelines, GitOps Kubernetes fleets, and full-stack observability across high-velocity engineering orgs.',
    responsibilitiesPool: [
      'Maintain declarative GitOps pipelines with ArgoCD, Flux, and progressive canary rollouts.',
      'Build unified observability stacks across OpenTelemetry, Prometheus, Grafana, and Loki.',
      'Reduce build and deployment times through remote build caches and ephemeral environments.',
      'Lead incident response drills and eliminate toil through self-service developer tooling.',
    ],
    qualificationsPool: [
      'Strong production experience with Kubernetes, Docker, Terraform, and CI/CD systems.',
      'Fluency in Go, Python, or Bash scripting alongside Linux system diagnostics.',
      'Calm incident triage demeanor and blameless postmortem mindset.',
    ],
    benefitsPool: [
      'Compensated on-call rotation + recovery time off',
      'Remote-first engineering culture',
      'Generous workstation & internet stipend',
      'Comprehensive medical & term insurance',
    ],
    roles: [
      { title: 'Senior DevOps & SRE Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 24, maxLpa: 36, skills: ['Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus', 'AWS'], education: 'B.Tech / B.E.' },
      { title: 'Platform DevOps Engineer (GitOps)', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 25, skills: ['GitHub Actions', 'Helm', 'Docker', 'Kubernetes', 'Python'], education: 'B.Tech / B.E.', workMode: 'Remote' },
      { title: 'Site Reliability Engineer — Streaming Media', level: 'Senior', expYears: '4–8 yrs', minLpa: 25, maxLpa: 38, skills: ['CDN', 'Kubernetes', 'Go', 'Grafana', 'Linux'], education: 'B.Tech / B.E.' },
      { title: 'Lead DevOps & Release Architect', level: 'Lead', expYears: '8+ yrs', minLpa: 36, maxLpa: 52, skills: ['Internal Developer Platform', 'Backstage', 'Kubernetes', 'Terraform', 'Go'], education: 'MCA / M.Tech' },
      { title: 'Junior DevOps Engineer', level: 'Junior', expYears: '1–3 yrs', minLpa: 8, maxLpa: 13, skills: ['Docker', 'Linux', 'GitHub Actions', 'AWS', 'Bash'], education: 'B.Tech / B.E.' },
      { title: 'Observability & Telemetry SRE', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 17, maxLpa: 26, skills: ['OpenTelemetry', 'Prometheus', 'Grafana', 'ClickHouse', 'Kubernetes'], education: 'B.Tech / B.E.' },
      { title: 'Build & Release Automation Engineer', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 14, maxLpa: 22, skills: ['Bazel', 'Turborepo', 'Docker', 'CI/CD', 'Python'], education: 'B.Tech / B.E.' },
      { title: 'Graduate SRE Trainee', level: 'Fresher', expYears: '0–1 yrs', minLpa: 6, maxLpa: 9.5, skills: ['Linux', 'Docker', 'Git', 'Networking', 'Bash'], education: 'B.Tech / B.E.' },
      { title: 'Database Reliability Engineer (DBRE)', level: 'Senior', expYears: '5–8 yrs', minLpa: 27, maxLpa: 40, skills: ['PostgreSQL', 'Patroni', 'Terraform', 'Kubernetes', 'Ansible'], education: 'B.Tech / B.E.' },
      { title: 'Kubernetes Infrastructure Consultant', level: 'Senior', expYears: '5–7 yrs', minLpa: 22, maxLpa: 34, skills: ['EKS/GKE', 'Istio', 'Helm', 'Terraform', 'Security'], education: 'B.Tech / B.E.', employmentType: 'Contract' },
      { title: 'Staff Production Engineer', level: 'Lead', expYears: '8+ yrs', minLpa: 38, maxLpa: 54, skills: ['Linux Kernel', 'eBPF', 'Kubernetes', 'Go', 'Capacity Planning'], education: 'MCA / M.Tech' },
      { title: 'DevOps Engineer — Healthcare Cloud', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 16, maxLpa: 24, skills: ['AWS', 'Terraform', 'HIPAA Compliance', 'Docker', 'GitLab CI'], education: 'B.Tech / B.E.' },
    ],
  },
  {
    category: 'UI/UX Design',
    companyIds: ['comp-shilpa-studio', 'comp-ananya-design', 'comp-sutra-saas', 'comp-pixelveda', 'comp-tarang-media'],
    summaryStem:
      'Shape calm, intuitive, accessible enterprise & consumer experiences from user research and wireframes to token-driven Figma design systems.',
    responsibilitiesPool: [
      'Lead user interviews, workflow mapping, and rapid interactive prototyping in Figma.',
      'Own visual craft, micro-interactions, typography hierarchy, and WCAG contrast fidelity.',
      'Evolve shared multi-platform component libraries with frontend engineering partners.',
      'Run moderated usability testing sessions and iterate based on qualitative findings.',
    ],
    qualificationsPool: [
      'Compelling portfolio showing systems thinking, real shipped workflows, and interaction craft.',
      'Mastery of Figma variables, auto-layout, prototyping, and accessibility annotations.',
      'Clear articulation of design tradeoffs with product managers and engineers.',
    ],
    benefitsPool: [
      'Studio display & ergonomic furniture grant',
      'Design conference & workshop budget',
      'Calm critique culture + zero-meeting Wednesdays',
      'Comprehensive health & wellness cover',
    ],
    roles: [
      { title: 'Senior Product Designer — Enterprise SaaS', level: 'Senior', expYears: '4–7 yrs', minLpa: 20, maxLpa: 32, skills: ['Figma', 'Design Systems', 'Information Architecture', 'Prototyping', 'UX Research'], education: 'Design / Arts Degree' },
      { title: 'UI/UX Designer — Mobile & FinTech', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 13, maxLpa: 21, skills: ['Figma', 'Mobile UX', 'Micro-interactions', 'Usability Testing', 'Design Tokens'], education: 'Design / Arts Degree' },
      { title: 'Design Systems Lead', level: 'Lead', expYears: '7+ yrs', minLpa: 30, maxLpa: 44, skills: ['Figma Variables', 'Accessibility', 'Design Tokens', 'CSS/React Collaboration', 'Governance'], education: 'Design / Arts Degree' },
      { title: 'UX Researcher — Healthcare & Civic', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 12, maxLpa: 19, skills: ['Field Research', 'Usability Testing', 'Synthesis', 'Journey Mapping', 'Accessibility'], education: 'Any Graduate' },
      { title: 'Junior UI/UX Designer', level: 'Junior', expYears: '1–2 yrs', minLpa: 6.5, maxLpa: 11, skills: ['Figma', 'Wireframing', 'Visual Design', 'Prototyping', 'Typography'], education: 'Design / Arts Degree' },
      { title: 'Brand & Interactive Motion Designer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 14, maxLpa: 22, skills: ['Motion Design', 'Lottie/Rive', 'Figma', 'Illustration', 'Typography'], education: 'Design / Arts Degree' },
      { title: 'Principal Product Designer', level: 'Lead', expYears: '8+ yrs', minLpa: 36, maxLpa: 52, skills: ['Product Strategy', 'Complex Workflows', 'Data Visualization UX', 'Leadership'], education: 'Design / Arts Degree' },
      { title: 'UX Writer & Content Designer', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 12, maxLpa: 18, skills: ['Microcopy', 'Content Systems', 'Figma', 'Tone of Voice', 'Localization'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'Accessibility & Inclusive UX Specialist', level: 'Senior', expYears: '4–7 yrs', minLpa: 18, maxLpa: 28, skills: ['WCAG 2.2', 'Screen Readers', 'Figma', 'ARIA', 'Usability Audits'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'Associate Product Design Fellow', level: 'Fresher', expYears: '0–1 yrs', minLpa: 5.5, maxLpa: 8.5, skills: ['Figma', 'UI Craft', 'User Flows', 'Prototyping'], education: 'Design / Arts Degree' },
      { title: 'Freelance Visual & SaaS Web Designer', level: 'Senior', expYears: '4–6 yrs', minLpa: 15, maxLpa: 24, skills: ['Figma', 'Web Design', 'Art Direction', 'Design Systems'], education: 'Design / Arts Degree', employmentType: 'Freelance', workMode: 'Remote' },
      { title: 'Staff UX Architect — Data Platforms', level: 'Lead', expYears: '7+ yrs', minLpa: 32, maxLpa: 46, skills: ['Enterprise UX', 'Data Tables', 'Figma', 'BI Visualization', 'Research'], education: 'Design / Arts Degree' },
    ],
  },
  {
    category: 'Product Management',
    companyIds: ['comp-sutra-saas', 'comp-navapay', 'comp-kiranagrid', 'comp-swastika-hr', 'comp-arogya-pulse'],
    summaryStem:
      'Define sharp product strategy, align cross-functional engineering & design squads, and deliver measurable customer and revenue outcomes.',
    responsibilitiesPool: [
      'Own roadmap prioritization grounded in customer interviews, funnel data, and market realities.',
      'Author crisp PRDs with unambiguous acceptance criteria and success metrics.',
      'Partner with GTM, support, and engineering leads on enterprise launches and adoption.',
      'Run structured post-launch reviews and sunset low-impact complexity.',
    ],
    qualificationsPool: [
      'Proven track record shipping B2B SaaS, FinTech, or high-scale consumer products.',
      'Fluency with SQL/analytics tools, pricing tradeoffs, and technical architecture conversations.',
      'Structured communicator who creates clarity across diverse stakeholders.',
    ],
    benefitsPool: [
      'Leadership mentorship & executive visibility',
      'Significant ESOP upside',
      'Family health insurance & wellness wallet',
      'Flexible hybrid schedule',
    ],
    roles: [
      { title: 'Senior Product Manager — Payments & Treasury', level: 'Senior', expYears: '5–8 yrs', minLpa: 28, maxLpa: 42, skills: ['Payments', 'FinTech', 'Product Strategy', 'SQL', 'API Products'], education: 'MBA / PGDM' },
      { title: 'Product Manager — Workflow Automation', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 18, maxLpa: 28, skills: ['B2B SaaS', 'PRDs', 'User Research', 'Analytics', 'Roadmapping'], education: 'B.Tech / B.E.' },
      { title: 'Associate Product Manager (APM)', level: 'Junior', expYears: '1–2 yrs', minLpa: 10, maxLpa: 16, skills: ['Product Discovery', 'SQL', 'Wireframing', 'Analytics', 'Agile'], education: 'B.Tech / B.E.' },
      { title: 'Group Product Manager — Platform', level: 'Lead', expYears: '8+ yrs', minLpa: 42, maxLpa: 60, skills: ['Platform Strategy', 'Team Leadership', 'Enterprise GTM', 'P&L'], education: 'MBA / PGDM' },
      { title: 'Technical Product Manager — Cloud & APIs', level: 'Senior', expYears: '4–7 yrs', minLpa: 26, maxLpa: 38, skills: ['Developer Tools', 'APIs', 'Cloud', 'SQL', 'System Design'], education: 'B.Tech / B.E.' },
      { title: 'Product Manager — HealthTech Care', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 17, maxLpa: 26, skills: ['Clinical Workflows', 'UX Collaboration', 'Retention', 'SQL'], education: 'MBA / PGDM' },
      { title: 'Growth Product Manager — Activation', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 20, maxLpa: 30, skills: ['A/B Testing', 'Onboarding', 'PLG', 'SQL', 'Amplitude'], education: 'B.Tech / B.E.' },
      { title: 'Director of Product — HR Suite', level: 'Lead', expYears: '9+ yrs', minLpa: 46, maxLpa: 68, skills: ['Vision & Strategy', 'Enterprise Sales Alignment', 'Pricing', 'Hiring'], education: 'MBA / PGDM' },
      { title: 'Product Operations Specialist', level: 'Junior', expYears: '1–3 yrs', minLpa: 9, maxLpa: 14, skills: ['Release Ops', 'Customer Feedback', 'Jira/Linear', 'Data Reporting'], education: 'Any Graduate' },
      { title: 'Product Manager — AI Copilots', level: 'Senior', expYears: '4–7 yrs', minLpa: 27, maxLpa: 40, skills: ['AI Evaluation', 'UX Safety', 'B2B SaaS', 'SQL', 'Discovery'], education: 'B.Tech / B.E.' },
      { title: 'APM Fellow — Early Career', level: 'Fresher', expYears: '0–1 yrs', minLpa: 8, maxLpa: 12, skills: ['Problem Solving', 'User Empathy', 'SQL Basics', 'Figma'], education: 'B.Tech / B.E.' },
      { title: 'Principal Product Manager — Commerce', level: 'Lead', expYears: '8+ yrs', minLpa: 40, maxLpa: 58, skills: ['Marketplace Economics', 'Search/Discovery', 'Pricing', 'Leadership'], education: 'MBA / PGDM' },
    ],
  },
  {
    category: 'Digital Marketing',
    companyIds: ['comp-kalyani-growth', 'comp-verve-retail', 'comp-tarang-media', 'comp-gyanpath', 'comp-meera-commerce'],
    summaryStem:
      'Drive sustainable organic and paid customer acquisition through data-backed SEO, lifecycle CRM, and high-converting campaign storytelling.',
    responsibilitiesPool: [
      'Plan and optimize multi-channel acquisition campaigns across Search, Meta, and LinkedIn.',
      'Own technical SEO, content hubs, and landing page conversion rate experiments.',
      'Build automated lifecycle retention journeys across email, WhatsApp, and in-app cues.',
      'Report CAC, ROAS, LTV, and pipeline attribution accurately each week.',
    ],
    qualificationsPool: [
      'Hands-on track record managing meaningful performance or organic growth budgets.',
      'Fluency with GA4, Search Console, ad managers, and CRM automation tools.',
      'Sharp copywriting instincts paired with spreadsheet/SQL rigor.',
    ],
    benefitsPool: [
      'Quarterly performance incentive pool',
      'Hybrid schedule + creative workspace',
      'Upskilling & marketing certification grants',
      'Medical insurance coverage',
    ],
    roles: [
      { title: 'Performance Marketing Manager', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 18, skills: ['Meta Ads', 'Google Ads', 'ROAS', 'GA4', 'CRO'], education: 'MBA / PGDM' },
      { title: 'Senior Technical SEO Lead', level: 'Senior', expYears: '4–7 yrs', minLpa: 15, maxLpa: 24, skills: ['Technical SEO', 'Search Console', 'Core Web Vitals', 'Content Strategy', 'Ahrefs'], education: 'Any Graduate' },
      { title: 'B2B Demand Generation Manager', level: 'Senior', expYears: '4–7 yrs', minLpa: 16, maxLpa: 26, skills: ['ABM', 'LinkedIn Ads', 'HubSpot', 'Pipeline Attribution', 'Webinars'], education: 'MBA / PGDM' },
      { title: 'Lifecycle & CRM Marketing Specialist', level: 'Mid-Level', expYears: '2–4 yrs', minLpa: 9, maxLpa: 15, skills: ['CleverTap', 'Email Automation', 'Retention', 'Segmentation', 'Copywriting'], education: 'Any Graduate' },
      { title: 'Digital Marketing Executive', level: 'Junior', expYears: '1–2 yrs', minLpa: 5, maxLpa: 8.5, skills: ['Social Media', 'SEO', 'Canva', 'GA4', 'Campaign Ops'], education: 'Any Graduate' },
      { title: 'Head of Growth Marketing', level: 'Lead', expYears: '8+ yrs', minLpa: 28, maxLpa: 42, skills: ['Growth Strategy', 'Brand + Performance', 'Budgeting', 'Team Leadership'], education: 'MBA / PGDM' },
      { title: 'Content & Product Marketing Manager', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 13, maxLpa: 21, skills: ['Positioning', 'B2B Copywriting', 'Case Studies', 'GTM Launches'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'Marketplace Ads Specialist (D2C)', level: 'Junior', expYears: '1–3 yrs', minLpa: 6, maxLpa: 10, skills: ['Amazon Ads', 'Flipkart Ads', 'Keyword Bidding', 'Excel'], education: 'Any Graduate' },
      { title: 'Social & Creator Partnerships Lead', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 17, skills: ['Influencer Marketing', 'Reels/YouTube', 'Brand Storytelling', 'Negotiation'], education: 'Any Graduate' },
      { title: 'Marketing Analytics Associate', level: 'Fresher', expYears: '0–1 yrs', minLpa: 4.5, maxLpa: 7.5, skills: ['GA4', 'Excel', 'SQL Basics', 'Looker Studio', 'Reporting'], education: 'Any Graduate' },
      { title: 'Freelance Conversion Copywriter', level: 'Senior', expYears: '4+ yrs', minLpa: 10, maxLpa: 16, skills: ['SaaS Copywriting', 'Landing Pages', 'Email Funnels', 'UX Copy'], education: 'Any Graduate', employmentType: 'Freelance', workMode: 'Remote' },
      { title: 'Regional Brand Campaign Manager', level: 'Senior', expYears: '5–8 yrs', minLpa: 17, maxLpa: 27, skills: ['Omnichannel Campaigns', 'Media Buying', 'Vernacular Creative', 'ROI'], education: 'MBA / PGDM' },
    ],
  },
  {
    category: 'Finance',
    companyIds: ['comp-dhanaraksha', 'comp-rupayan-wealth', 'comp-nitya-fin', 'comp-bharatledger', 'comp-navapay'],
    summaryStem:
      'Steward financial clarity, statutory compliance, FP&A forecasting, and institutional treasury integrity for high-growth enterprises.',
    responsibilitiesPool: [
      'Prepare monthly MIS packs, variance analyses, and rolling 12-month cashflow forecasts.',
      'Oversee GST, TDS, statutory audits, and Ind-AS / IFRS financial closings.',
      'Partner with department heads on SaaS unit economics, burn optimization, and pricing models.',
      'Maintain airtight internal controls across ERP and treasury workflows.',
    ],
    qualificationsPool: [
      'CA, CFA, CMA, or MBA Finance with strong hands-on Excel and ERP modeling skills.',
      'Solid command of Indian tax compliance (GST/TDS), Ind-AS, and audit preparation.',
      'High ethical rigor, attention to detail, and executive presentation clarity.',
    ],
    benefitsPool: [
      'CA / CFA exam study leave & membership fee cover',
      'Performance bonus + medical insurance',
      'Structured hybrid Mumbai/Bengaluru hubs',
      'Gratuity & retirement contributions',
    ],
    roles: [
      { title: 'Senior FP&A Manager — SaaS Metrics', level: 'Senior', expYears: '5–8 yrs', minLpa: 22, maxLpa: 34, skills: ['FP&A', 'Financial Modeling', 'ARR/NRR', 'Excel', 'NetSuite'], education: 'MBA / PGDM' },
      { title: 'Chartered Accountant — Controllership', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 14, maxLpa: 22, skills: ['Ind-AS', 'Statutory Audit', 'GST/TDS', 'ERP', 'Reconciliation'], education: 'Any Graduate' },
      { title: 'Treasury & FX Operations Analyst', level: 'Mid-Level', expYears: '2–4 yrs', minLpa: 12, maxLpa: 18, skills: ['Treasury', 'FX Hedging', 'RBI Compliance', 'Cash Management', 'Excel'], education: 'MBA / PGDM' },
      { title: 'Junior Financial Analyst', level: 'Junior', expYears: '1–2 yrs', minLpa: 6.5, maxLpa: 10.5, skills: ['Excel', 'MIS Reporting', 'Budgeting', 'Accounting', 'SQL'], education: 'Any Graduate' },
      { title: 'VP Finance & Strategic Controller', level: 'Lead', expYears: '10+ yrs', minLpa: 45, maxLpa: 68, skills: ['Board Reporting', 'Fundraising', 'M&A Due Diligence', 'Governance', 'Tax'], education: 'MBA / PGDM' },
      { title: 'Corporate Tax & GST Specialist', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 12, maxLpa: 19, skills: ['GST Returns', 'Direct Tax', 'Transfer Pricing', 'Litigation Support'], education: 'Any Graduate' },
      { title: 'Credit Risk Underwriting Manager', level: 'Senior', expYears: '4–7 yrs', minLpa: 19, maxLpa: 29, skills: ['Credit Appraisal', 'Balance Sheet Analysis', 'NBFC Risk', 'Python/Excel'], education: 'MBA / PGDM' },
      { title: 'Accounts Payable & Billing Executive', level: 'Fresher', expYears: '0–1 yrs', minLpa: 4, maxLpa: 6.5, skills: ['Tally/Zoho Books', 'Invoicing', 'GST Basics', 'Excel'], education: 'Any Graduate' },
      { title: 'Investment & Wealth Advisory Associate', level: 'Junior', expYears: '1–3 yrs', minLpa: 8, maxLpa: 14, skills: ['Fixed Income', 'Mutual Funds', 'Portfolio Analytics', 'Client Advisory'], education: 'MBA / PGDM' },
      { title: 'Internal Audit & SOX Lead', level: 'Senior', expYears: '5–8 yrs', minLpa: 21, maxLpa: 32, skills: ['Internal Controls', 'SOX', 'Risk Matrix', 'Process Audit'], education: 'Any Graduate' },
      { title: 'Virtual CFO Advisory Consultant', level: 'Lead', expYears: '8+ yrs', minLpa: 30, maxLpa: 45, skills: ['Startup Finance', 'Unit Economics', 'Investor MIS', 'Compliance'], education: 'MBA / PGDM', workMode: 'Hybrid' },
      { title: 'Payroll & Statutory Compliance Analyst', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 8.5, maxLpa: 14, skills: ['PF/ESIC', 'TDS Payroll', 'Labour Laws', 'Excel'], education: 'Any Graduate' },
    ],
  },
  {
    category: 'HR',
    companyIds: ['comp-swastika-hr', 'comp-indusstack', 'comp-sahyadri-consult', 'comp-arogya-pulse', 'comp-sutra-saas'],
    summaryStem:
      'Build inclusive, high-trust talent engines spanning technical hiring, people partnering, compensation design, and employee experience.',
    responsibilitiesPool: [
      'Partner with engineering and business leaders to run structured, unbiased hiring loops.',
      'Drive onboarding, performance calibration, and manager coaching initiatives.',
      'Benchmark compensation bands and manage seamless employee lifecycle operations.',
      'Champion transparent workplace policies and high-engagement feedback cadences.',
    ],
    qualificationsPool: [
      'Proven experience in tech recruitment, HRBP partnering, or total rewards.',
      'Deep empathy paired with structured ATS/HRIS operational rigor.',
      'Strong command of Indian labour compliance and modern remote/hybrid policies.',
    ],
    benefitsPool: [
      'SHRM / people-ops certification sponsorship',
      'Flexible hybrid weeks & wellness leave',
      'Family health & maternity/paternity benefits',
      'Performance bonus',
    ],
    roles: [
      { title: 'Senior Technical Recruiter (Engineering & AI)', level: 'Senior', expYears: '4–7 yrs', minLpa: 14, maxLpa: 23, skills: ['Tech Sourcing', 'ATS Pipelines', 'Stakeholder Alignment', 'Offer Negotiation'], education: 'MBA / PGDM' },
      { title: 'HR Business Partner (HRBP)', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 13, maxLpa: 21, skills: ['Employee Relations', 'Performance Cycles', 'Org Design', 'Coaching'], education: 'MBA / PGDM' },
      { title: 'Talent Acquisition Coordinator', level: 'Junior', expYears: '1–2 yrs', minLpa: 5.5, maxLpa: 9, skills: ['Interview Scheduling', 'Candidate Experience', 'ATS', 'Reporting'], education: 'Any Graduate' },
      { title: 'Head of People & Culture', level: 'Lead', expYears: '8+ yrs', minLpa: 32, maxLpa: 48, skills: ['People Strategy', 'Total Rewards', 'Culture Building', 'HR Compliance'], education: 'MBA / PGDM' },
      { title: 'Compensation & Benefits Specialist', level: 'Senior', expYears: '4–7 yrs', minLpa: 16, maxLpa: 25, skills: ['Pay Benchmarking', 'ESOP Design', 'HR Analytics', 'Excel'], education: 'MBA / PGDM' },
      { title: 'Learning & Development (L&D) Manager', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 18, skills: ['Leadership Programs', 'LMS', 'Skill Mapping', 'Facilitation'], education: 'MBA / PGDM' },
      { title: 'Campus Hiring & Early Career Lead', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 17, skills: ['University Relations', 'Hackathons', 'Assessment Design', 'Onboarding'], education: 'Any Graduate' },
      { title: 'HR Operations & HRIS Executive', level: 'Junior', expYears: '1–3 yrs', minLpa: 5.5, maxLpa: 9.5, skills: ['HRIS', 'Background Checks', 'Onboarding', 'Compliance'], education: 'Any Graduate' },
      { title: 'Diversity, Equity & Inclusion Specialist', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 12, maxLpa: 19, skills: ['Inclusive Hiring', 'ERG Governance', 'Accessibility', 'Metrics'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'HR Trainee / People Associate', level: 'Fresher', expYears: '0–1 yrs', minLpa: 4, maxLpa: 6.5, skills: ['Communication', 'Scheduling', 'Excel', 'Employee Engagement'], education: 'MBA / PGDM' },
      { title: 'Employer Branding Specialist', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 10, maxLpa: 16, skills: ['Storytelling', 'LinkedIn Brand', 'Tech Events', 'Copywriting'], education: 'Any Graduate' },
      { title: 'Executive Talent Sourcer (Contract)', level: 'Senior', expYears: '4–6 yrs', minLpa: 12, maxLpa: 20, skills: ['Executive Search', 'Boolean Sourcing', 'Market Mapping'], education: 'Any Graduate', employmentType: 'Contract', workMode: 'Remote' },
    ],
  },
  {
    category: 'Sales',
    companyIds: ['comp-vikas-sales', 'comp-sutra-saas', 'comp-navapay', 'comp-meghacloud', 'comp-bharatledger'],
    summaryStem:
      'Consultative B2B revenue generation helping Indian & global enterprises modernize workflows with measurable ROI and high-trust closing discipline.',
    responsibilitiesPool: [
      'Own full-cycle enterprise sales from qualification and discovery demos to commercial close.',
      'Manage accurate CRM forecasting, MEDDPICC qualification, and multi-threaded executive alignment.',
      'Collaborate with Solutions Engineering on tailored POCs and security questionnaires.',
      'Exceed quarterly ARR targets while preserving long-term customer net retention.',
    ],
    qualificationsPool: [
      'Consistent track record hitting or exceeding B2B SaaS or FinTech quota.',
      'Strong discovery, executive storytelling, and procurement negotiation skills.',
      'Disciplined CRM hygiene and collaborative spirit with SDRs & Customer Success.',
    ],
    benefitsPool: [
      'Uncapped performance commissions & accelerators',
      'Annual President’s Club offsites',
      'Travel & client entertainment allowance',
      'Comprehensive health insurance',
    ],
    roles: [
      { title: 'Enterprise Account Executive — SaaS', level: 'Senior', expYears: '5–8 yrs', minLpa: 22, maxLpa: 38, skills: ['Enterprise Sales', 'MEDDPICC', 'CXO Pitching', 'SaaS Negotiations'], education: 'MBA / PGDM' },
      { title: 'Mid-Market Account Executive', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 12, maxLpa: 22, skills: ['Demo Storytelling', 'CRM Pipeline', 'Closing', 'B2B SaaS'], education: 'Any Graduate' },
      { title: 'Sales Development Representative (SDR)', level: 'Junior', expYears: '1–2 yrs', minLpa: 5.5, maxLpa: 9.5, skills: ['Outbound Prospecting', 'Cold Outreach', 'LinkedIn Sales Nav', 'Qualification'], education: 'Any Graduate' },
      { title: 'Pre-Sales Solutions Consultant', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 15, maxLpa: 24, skills: ['Technical Demos', 'RFPs', 'API Discovery', 'POC Delivery'], education: 'B.Tech / B.E.' },
      { title: 'Regional Sales Director — BFSI', level: 'Lead', expYears: '8+ yrs', minLpa: 36, maxLpa: 56, skills: ['BFSI Accounts', 'Team Coaching', 'Forecasting', 'Executive Closing'], education: 'MBA / PGDM' },
      { title: 'Inside Sales Specialist — EdTech', level: 'Junior', expYears: '1–3 yrs', minLpa: 5, maxLpa: 9, skills: ['Consultative Calling', 'CRM', 'Follow-ups', 'Conversion'], education: 'Any Graduate' },
      { title: 'Revenue Operations (RevOps) Manager', level: 'Senior', expYears: '4–7 yrs', minLpa: 18, maxLpa: 28, skills: ['Salesforce', 'Territory Modeling', 'Pipeline Analytics', 'Compensation'], education: 'MBA / PGDM' },
      { title: 'Account Manager — Renewals & Expansion', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 13, maxLpa: 21, skills: ['Upselling', 'QBRs', 'Contract Renewals', 'Retention'], education: 'Any Graduate' },
      { title: 'Graduate Sales Associate', level: 'Fresher', expYears: '0–1 yrs', minLpa: 4.5, maxLpa: 7.5, skills: ['Communication', 'Lead Qualification', 'CRM Basics', 'Research'], education: 'Any Graduate' },
      { title: 'Global Inside Sales AE (US/EU Shift)', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 14, maxLpa: 24, skills: ['Global SaaS Sales', 'Cold Discovery', 'HubSpot', 'Demos'], education: 'Any Graduate', schedule: 'Shift work', workMode: 'Remote' },
      { title: 'Sales Enablement Lead', level: 'Senior', expYears: '4–7 yrs', minLpa: 16, maxLpa: 26, skills: ['Playbooks', 'Battlecards', 'Rep Onboarding', 'Gong Analysis'], education: 'MBA / PGDM' },
      { title: 'Channel Sales Manager — West India', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 12, maxLpa: 20, skills: ['Distributor Network', 'Partner Quotas', 'B2B Channel', 'Negotiation'], education: 'Any Graduate' },
    ],
  },
  {
    category: 'Business Development',
    companyIds: ['comp-kiranagrid', 'comp-sahyadri-consult', 'comp-setu-logistics', 'comp-meera-commerce', 'comp-vikas-sales'],
    summaryStem:
      'Forge strategic partnerships, open new regional markets, and build long-horizon ecosystem alliances that unlock step-function growth.',
    responsibilitiesPool: [
      'Identify and close strategic channel, API, and enterprise alliance partnerships.',
      'Conduct market entry sizing, competitor mapping, and commercial proposal modeling.',
      'Represent the company at industry summits and co-sell alongside partner sales teams.',
      'Coordinate legal, onboarding, and joint GTM launches for signed partners.',
    ],
    qualificationsPool: [
      'Proven experience structuring B2B partnerships, alliances, or new market expansion.',
      'Strong commercial modeling, contract negotiation, and relationship management skills.',
      'Entrepreneurial comfort navigating ambiguity in emerging verticals.',
    ],
    benefitsPool: [
      'Performance incentives tied to partner revenue',
      'Business travel & summit sponsorship',
      'Comprehensive health & wellness cover',
      'Hybrid leadership collaboration',
    ],
    roles: [
      { title: 'Senior Strategic Partnerships Manager', level: 'Senior', expYears: '5–8 yrs', minLpa: 20, maxLpa: 32, skills: ['Alliances', 'Co-Selling', 'Contract Structuring', 'Ecosystem Strategy'], education: 'MBA / PGDM' },
      { title: 'Business Development Manager — Logistics', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 18, skills: ['Enterprise B2B', 'Freight Deals', 'RFPs', 'Client Acquisition'], education: 'MBA / PGDM' },
      { title: 'Merchant Acquisition Lead — Quick Commerce', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 10, maxLpa: 17, skills: ['Category Onboarding', 'Negotiation', 'City Expansion', 'CRM'], education: 'Any Graduate' },
      { title: 'Business Development Associate (BDA)', level: 'Junior', expYears: '1–2 yrs', minLpa: 5, maxLpa: 8.5, skills: ['Lead Gen', 'Pitching', 'Market Research', 'Relationship Building'], education: 'Any Graduate' },
      { title: 'VP Business Development & Alliances', level: 'Lead', expYears: '9+ yrs', minLpa: 38, maxLpa: 58, skills: ['M&A Partnerships', 'Banking Alliances', 'Executive Strategy', 'P&L'], education: 'MBA / PGDM' },
      { title: 'Healthcare Provider Network Manager', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 18, skills: ['Hospital Tie-ups', 'SLA Contracting', 'Field BD', 'Operations'], education: 'MBA / PGDM' },
      { title: 'EV Charging Network Expansion Lead', level: 'Senior', expYears: '4–7 yrs', minLpa: 17, maxLpa: 27, skills: ['Real Estate Tie-ups', 'Fleet Partnerships', 'ROI Modeling', 'Negotiation'], education: 'MBA / PGDM' },
      { title: 'Government & PSU Alliances Manager', level: 'Senior', expYears: '5–8 yrs', minLpa: 18, maxLpa: 28, skills: ['GeM Portal', 'RFP Bidding', 'Public Sector', 'Compliance'], education: 'MBA / PGDM' },
      { title: 'Junior Market Expansion Analyst', level: 'Fresher', expYears: '0–1 yrs', minLpa: 4.5, maxLpa: 7.5, skills: ['Market Sizing', 'Excel', 'Competitor Research', 'Decks'], education: 'Any Graduate' },
      { title: 'International Channel BD Manager', level: 'Senior', expYears: '4–7 yrs', minLpa: 20, maxLpa: 32, skills: ['APAC/MENA Expansion', 'Reseller Agreements', 'SaaS Ecosystem'], education: 'MBA / PGDM', workMode: 'Remote' },
      { title: 'University & Training Partnerships Lead', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 9, maxLpa: 15, skills: ['MoU Execution', 'EdTech BD', 'Presentations', 'Pipeline'], education: 'Any Graduate' },
      { title: 'Corporate Tie-ups & Wellness BD Manager', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 12, maxLpa: 19, skills: ['Corporate Benefits', 'Enterprise HR Pitching', 'Closing'], education: 'MBA / PGDM' },
    ],
  },
  {
    category: 'Healthcare',
    companyIds: ['comp-arogya-pulse', 'comp-chaitanya-med', 'comp-disha-med', 'comp-prana-bio'],
    summaryStem:
      'Advance patient outcomes through clinical informatics, tele-health coordination, quality accreditation, and diagnostic lab excellence.',
    responsibilitiesPool: [
      'Coordinate clinical workflows ensuring strict patient safety, privacy, and turnaround SLAs.',
      'Bridge physicians, nurses, and product teams to improve EHR and diagnostic usability.',
      'Maintain NABH/NABL compliance audits and continuous quality improvement metrics.',
      'Train clinical staff on digital triage tools and interoperability standards.',
    ],
    qualificationsPool: [
      'Relevant clinical, health informatics, biotech, or hospital management credentials.',
      'Strong empathy, regulatory awareness, and attention to clinical accuracy.',
      'Experience working inside hospital networks, diagnostics, or digital health teams.',
    ],
    benefitsPool: [
      'Comprehensive family medical & preventive checkups',
      'CME & clinical certification sponsorships',
      'Structured shift fairness & wellness days',
      'Gratuity & retirement support',
    ],
    roles: [
      { title: 'Clinical Informatics Specialist (HL7 FHIR)', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 14, maxLpa: 22, skills: ['HL7 FHIR', 'EHR Workflows', 'SNOMED CT', 'SQL', 'Clinical Ops'], education: 'MCA / M.Tech' },
      { title: 'Hospital Operations & NABH Quality Manager', level: 'Senior', expYears: '5–8 yrs', minLpa: 14, maxLpa: 23, skills: ['NABH Audits', 'Patient Safety', 'SOP Design', 'Hospital Ops'], education: 'MBA / PGDM' },
      { title: 'Telemedicine Clinical Coordinator', level: 'Junior', expYears: '1–3 yrs', minLpa: 5.5, maxLpa: 9, skills: ['Tele-triage', 'Patient Support', 'EMR', 'Care Coordination'], education: 'Any Graduate' },
      { title: 'Genomics & Pathology Lab Manager', level: 'Senior', expYears: '5–8 yrs', minLpa: 16, maxLpa: 25, skills: ['NABL Compliance', 'Molecular Diagnostics', 'QA/QC', 'Lab Ops'], education: 'PhD / Research' },
      { title: 'Medical Coding & Insurance Claims Analyst', level: 'Junior', expYears: '1–3 yrs', minLpa: 4.5, maxLpa: 8, skills: ['ICD-10', 'CPT Coding', 'TPA Claims', 'Clinical Audit'], education: 'Any Graduate' },
      { title: 'Digital Health Product Specialist', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 12, maxLpa: 19, skills: ['ABDM Integration', 'Patient Journeys', 'HealthTech', 'Analytics'], education: 'Any Graduate' },
      { title: 'Clinical Research Associate (CRA)', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 9, maxLpa: 15, skills: ['GCP Guidelines', 'Clinical Trials', 'eTMF', 'Regulatory Compliance'], education: 'Any Graduate' },
      { title: 'Director of Clinical Operations', level: 'Lead', expYears: '9+ yrs', minLpa: 28, maxLpa: 44, skills: ['Multi-Hospital Ops', 'Clinical Governance', 'P&L', 'Medical Staffing'], education: 'MBA / PGDM' },
      { title: 'Pharmacovigilance Safety Associate', level: 'Junior', expYears: '1–2 yrs', minLpa: 5, maxLpa: 8.5, skills: ['ICSR Processing', 'MedDRA', 'Drug Safety', 'Documentation'], education: 'Any Graduate' },
      { title: 'Healthcare Data & Outcomes Analyst', level: 'Mid-Level', expYears: '2–4 yrs', minLpa: 10, maxLpa: 16, skills: ['SQL', 'Health Economics', 'Tableau', 'Python'], education: 'Any Graduate', workMode: 'Hybrid' },
      { title: 'Biomedical Equipment Field Engineer', level: 'Junior', expYears: '1–3 yrs', minLpa: 5, maxLpa: 8.5, skills: ['Calibration', 'ICU Diagnostics', 'Preventive Maintenance'], education: 'B.Tech / B.E.' },
      { title: 'Nursing Informatics Educator', level: 'Senior', expYears: '4–7 yrs', minLpa: 11, maxLpa: 18, skills: ['Clinical Training', 'EHR Rollout', 'Care Protocols'], education: 'Any Graduate' },
    ],
  },
  {
    category: 'Education',
    companyIds: ['comp-gyanpath', 'comp-neelgiri-edu', 'comp-akshara-edu', 'comp-tara-talent'],
    summaryStem:
      'Design transformative learning journeys, interactive technical curricula, and cohort mentorship that accelerate real student outcomes.',
    responsibilitiesPool: [
      'Author structured project-based curricula, interactive assessments, and instructor guides.',
      'Facilitate engaging live cohorts, code/design clinics, and formative feedback sessions.',
      'Analyze learner completion metrics to eliminate conceptual roadblocks early.',
      'Collaborate with industry practitioners to keep coursework relevant and practical.',
    ],
    qualificationsPool: [
      'Deep domain mastery paired with patient, inspiring pedagogical clarity.',
      'Experience designing curricula, live teaching, or instructional design (LMS/SCORM).',
      'Commitment to equitable, accessible education across diverse learner backgrounds.',
    ],
    benefitsPool: [
      'Free family access to degree & skill programs',
      'Sabbatical & academic publishing support',
      'Balanced sustainable teaching hours',
      'Comprehensive family health insurance',
    ],
    roles: [
      { title: 'Lead Software Engineering Mentor', level: 'Senior', expYears: '5–8 yrs', minLpa: 18, maxLpa: 28, skills: ['React/Node', 'System Design', 'Live Teaching', 'Code Reviews'], education: 'B.Tech / B.E.', workMode: 'Remote' },
      { title: 'STEM Curriculum Designer (Physics & Math)', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 9, maxLpa: 15, skills: ['Pedagogy', 'Interactive Sims', 'Assessment Design', 'LaTeX'], education: 'MCA / M.Tech' },
      { title: 'Instructional Designer — Enterprise Learning', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 10, maxLpa: 16, skills: ['Storyboarding', 'LMS', 'Adult Learning', 'Micro-learning'], education: 'Any Graduate' },
      { title: 'Academic Program Manager — Online Degrees', level: 'Senior', expYears: '4–7 yrs', minLpa: 14, maxLpa: 22, skills: ['University Operations', 'Cohort Retention', 'Faculty Coordination'], education: 'MBA / PGDM' },
      { title: 'Data Science Instructor (Part-time Weekend)', level: 'Senior', expYears: '4+ yrs', minLpa: 8, maxLpa: 14, skills: ['Python', 'ML', 'SQL', 'Public Speaking', 'Mentoring'], education: 'MCA / M.Tech', employmentType: 'Part-time', schedule: 'Flexible hours', workMode: 'Remote' },
      { title: 'Student Success & Placement Coach', level: 'Junior', expYears: '1–3 yrs', minLpa: 5.5, maxLpa: 9, skills: ['Mock Interviews', 'Resume Feedback', 'CRM', 'Empathy'], education: 'Any Graduate' },
      { title: 'Head of Pedagogy & Learning Science', level: 'Lead', expYears: '8+ yrs', minLpa: 28, maxLpa: 42, skills: ['Learning Outcomes', 'Curriculum Strategy', 'EdTech Leadership'], education: 'PhD / Research' },
      { title: 'K-12 Coding & Robotics Educator', level: 'Junior', expYears: '1–3 yrs', minLpa: 5, maxLpa: 8.5, skills: ['Scratch/Python', 'Arduino', 'Classroom Facilitation'], education: 'B.Tech / B.E.' },
      { title: 'Educational Content Editor (Multilingual)', level: 'Mid-Level', expYears: '2–4 yrs', minLpa: 7, maxLpa: 12, skills: ['Copy Editing', 'Hindi/Tamil/English', 'Accessibility'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'Teaching Assistant — Full Stack Fellowship', level: 'Fresher', expYears: '0–1 yrs', minLpa: 4.5, maxLpa: 7.5, skills: ['JavaScript', 'React', 'Debugging', 'Mentoring'], education: 'B.Tech / B.E.' },
      { title: 'Assessment Psychometrician', level: 'Senior', expYears: '4–7 yrs', minLpa: 16, maxLpa: 24, skills: ['Item Response Theory', 'R/Python', 'Exam Design', 'Statistics'], education: 'PhD / Research' },
      { title: 'Career Outcomes & Corporate Bridge Lead', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 12, maxLpa: 19, skills: ['Hiring Partnerships', 'Placement Ops', 'Coaching'], education: 'MBA / PGDM' },
    ],
  },
  {
    category: 'Engineering',
    companyIds: ['comp-urjatek', 'comp-nirmaan-eng', 'comp-vikram-semi', 'comp-maruti-ev-labs'],
    summaryStem:
      'Design, simulate, and validate physical-digital systems spanning EV powertrains, industrial robotics, embedded firmware, and VLSI silicon.',
    responsibilitiesPool: [
      'Develop CAD assemblies, FEA/thermal simulations, or RTL/embedded firmware modules.',
      'Execute hardware-in-the-loop (HIL) validation and reliability stress testing.',
      'Collaborate with manufacturing suppliers on DFM/DFA tolerances and BOM optimization.',
      'Maintain strict engineering change control, schematics, and safety documentation.',
    ],
    qualificationsPool: [
      'Degree in Mechanical, Electrical, Electronics, Mechatronics, or VLSI Engineering.',
      'Proficiency with SolidWorks/ANSYS, Embedded C/RTOS, or SystemVerilog/UVM.',
      'Hands-on lab debugging experience with oscilloscopes, CAN analyzers, or test rigs.',
    ],
    benefitsPool: [
      'Patent filing rewards & inventor royalties',
      'EV lease subsidy & lab safety gear',
      'Relocation & factory shuttle assistance',
      'Medical & accidental insurance cover',
    ],
    roles: [
      { title: 'Embedded Firmware Engineer — EV BMS', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 15, maxLpa: 24, skills: ['Embedded C', 'FreeRTOS', 'CAN Bus', 'STM32', 'MISRA-C'], education: 'B.Tech / B.E.' },
      { title: 'Senior Mechanical Design & CAD Engineer', level: 'Senior', expYears: '5–8 yrs', minLpa: 16, maxLpa: 26, skills: ['SolidWorks', 'GD&T', 'DFM', 'Sheet Metal', 'Thermal CAD'], education: 'B.Tech / B.E.' },
      { title: 'VLSI RTL Verification Engineer', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 18, maxLpa: 28, skills: ['SystemVerilog', 'UVM', 'RISC-V', 'Python', 'Assertions'], education: 'MCA / M.Tech' },
      { title: 'Robotics Controls & ROS2 Engineer', level: 'Senior', expYears: '4–7 yrs', minLpa: 22, maxLpa: 34, skills: ['ROS2', 'C++', 'SLAM', 'Motion Planning', 'Linux'], education: 'MCA / M.Tech' },
      { title: 'Power Electronics Hardware Engineer', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 14, maxLpa: 23, skills: ['PCB Layout', 'Altium', 'Inverter Design', 'SPICE', 'EMI/EMC'], education: 'B.Tech / B.E.' },
      { title: 'Lead Systems Validation Architect', level: 'Lead', expYears: '8+ yrs', minLpa: 30, maxLpa: 45, skills: ['HIL Testing', 'ISO 26262', 'FMEA', 'Automotive Systems'], education: 'MCA / M.Tech' },
      { title: 'Graduate Engineer Trainee (GET) — Robotics', level: 'Fresher', expYears: '0–1 yrs', minLpa: 5.5, maxLpa: 8.5, skills: ['CAD', 'MATLAB', 'Embedded Basics', 'Manufacturing'], education: 'B.Tech / B.E.' },
      { title: 'FEA & Structural Simulation Analyst', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 12, maxLpa: 19, skills: ['ANSYS', 'HyperMesh', 'Fatigue Analysis', 'CFD'], education: 'MCA / M.Tech' },
      { title: 'Industrial IoT & PLC Automation Engineer', level: 'Junior', expYears: '1–3 yrs', minLpa: 7, maxLpa: 12, skills: ['PLC/SCADA', 'Modbus', 'OPC-UA', 'Panel Design'], education: 'B.Tech / B.E.' },
      { title: 'Physical Design (PD) Engineer — 5nm', level: 'Senior', expYears: '4–7 yrs', minLpa: 24, maxLpa: 38, skills: ['Floorplanning', 'Timing Closure', 'Tcl', 'Synopsys ICC2'], education: 'MCA / M.Tech' },
      { title: 'Battery Pack Thermal Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 14, maxLpa: 22, skills: ['Thermal Modeling', 'Star-CCM+', 'Lithium-Ion', 'Testing'], education: 'MCA / M.Tech' },
      { title: 'Quality & Supplier Reliability Engineer', level: 'Junior', expYears: '1–3 yrs', minLpa: 6.5, maxLpa: 11, skills: ['PPAP', 'Six Sigma', 'Metrology', 'Root Cause Analysis'], education: 'B.Tech / B.E.' },
    ],
  },
  {
    category: 'Operations',
    companyIds: ['comp-setu-logistics', 'comp-shakti-ops', 'comp-kiranagrid', 'comp-meera-commerce', 'comp-chaitanya-med'],
    summaryStem:
      'Scale reliable ground supply chains, warehouse throughput, vendor SLAs, and regional fulfillment centers with analytical rigor.',
    responsibilitiesPool: [
      'Optimize fulfillment turnaround, inventory accuracy, and cold-chain SLA adherence.',
      'Manage vendor performance scorecards, fleet routing, and hub capacity planning.',
      'Lead root-cause CAPA reviews to eliminate bottlenecks and shrink operational waste.',
      'Track daily unit cost metrics and coach site supervisors on safety compliance.',
    ],
    qualificationsPool: [
      'Hands-on track record in supply chain, dark-store ops, fleet logistics, or procurement.',
      'Strong spreadsheet/SQL analytical fluency and calm floor leadership.',
      'Experience implementing Lean, Kaizen, or Six Sigma operational improvements.',
    ],
    benefitsPool: [
      'Performance & SLA achievement incentives',
      'Group accident & comprehensive health insurance',
      'Relocation & transit assistance',
      'Structured leadership growth track',
    ],
    roles: [
      { title: 'Senior Supply Chain & Hub Operations Manager', level: 'Senior', expYears: '5–8 yrs', minLpa: 16, maxLpa: 26, skills: ['Warehouse Ops', 'SLA Governance', 'Lean Six Sigma', 'SQL/Excel'], education: 'MBA / PGDM' },
      { title: 'Procurement & Vendor Management Lead', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 12, maxLpa: 19, skills: ['Strategic Sourcing', 'Vendor Negotiation', 'Inventory Planning', 'ERP'], education: 'MBA / PGDM' },
      { title: 'Cold-Chain Fleet Operations Specialist', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 9, maxLpa: 15, skills: ['Route Optimization', 'IoT Telemetry', '3PL Management', 'Excel'], education: 'Any Graduate' },
      { title: 'Dark-Store Fulfillment Shift Supervisor', level: 'Junior', expYears: '1–3 yrs', minLpa: 5, maxLpa: 8.5, skills: ['WMS', 'Inventory Audits', 'Team Scheduling', 'Safety SOPs'], education: 'Any Graduate', schedule: 'Shift work' },
      { title: 'Director of National Logistics Operations', level: 'Lead', expYears: '9+ yrs', minLpa: 32, maxLpa: 48, skills: ['Network Design', 'Multimodal Freight', 'P&L Ownership', 'Automation'], education: 'MBA / PGDM' },
      { title: 'Marketplace Trust & Catalog Operations Analyst', level: 'Junior', expYears: '1–2 yrs', minLpa: 5.5, maxLpa: 9, skills: ['Data QA', 'Excel', 'Catalog Hygiene', 'SQL Basics'], education: 'Any Graduate' },
      { title: 'Central Inventory & Demand Planner', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 18, skills: ['Forecasting', 'Safety Stock', 'Python/Excel', 'ERP'], education: 'MBA / PGDM' },
      { title: 'Operations Excellence & Process Analyst', level: 'Fresher', expYears: '0–1 yrs', minLpa: 4.5, maxLpa: 7.5, skills: ['Process Mapping', 'Excel', 'Time Studies', 'Reporting'], education: 'B.Tech / B.E.' },
      { title: 'Port & Customs Compliance Coordinator', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 8.5, maxLpa: 14, skills: ['EXIM Docs', 'Customs Clearance', 'Container Ops', 'SAP'], education: 'Any Graduate' },
      { title: 'City Fleet Launch Manager', level: 'Senior', expYears: '4–7 yrs', minLpa: 15, maxLpa: 24, skills: ['Zero-to-One Ops', 'Driver Onboarding', 'Unit Economics'], education: 'MBA / PGDM' },
      { title: 'Legal & Contract Operations Specialist', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 10, maxLpa: 16, skills: ['CLM Tools', 'MSA Reviews', 'Vendor Compliance', 'Documentation'], education: 'Any Graduate' },
      { title: 'Workplace Facilities & Admin Manager', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 8, maxLpa: 13, skills: ['Facility Ops', 'Vendor SLA', 'Budgeting', 'EHS Safety'], education: 'Any Graduate' },
    ],
  },
  {
    category: 'Customer Support',
    companyIds: ['comp-mitra-support', 'comp-navapay', 'comp-sutra-saas', 'comp-bharatledger', 'comp-gyanpath'],
    summaryStem:
      'Deliver empathetic, technically sharp resolution across enterprise SaaS onboarding, API troubleshooting, and high-touch customer success.',
    responsibilitiesPool: [
      'Resolve multi-channel technical and billing inquiries within tight CSAT and SLA benchmarks.',
      'Reproduce customer edge cases, capture clean logs, and escalate bugs to engineering.',
      'Author clear help-center playbooks and self-service troubleshooting guides.',
      'Conduct onboarding check-ins and proactively flag churn risks to account teams.',
    ],
    qualificationsPool: [
      'Exceptional written & spoken clarity with calm de-escalation instincts.',
      'Comfort reading API logs, browser devtools, or SQL queries for technical tiers.',
      'Experience with Zendesk, Intercom, Freshdesk, or enterprise CRM workflows.',
    ],
    benefitsPool: [
      'Shift allowances & safe night cab transport',
      'Clear progression into Customer Success or QA',
      'Family health & dental insurance',
      'Performance & CSAT quarterly bonus',
    ],
    roles: [
      { title: 'Enterprise Customer Success Manager', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 12, maxLpa: 20, skills: ['QBRs', 'Net Retention', 'SaaS Onboarding', 'Stakeholder Care'], education: 'Any Graduate' },
      { title: 'Technical Support Engineer — APIs & Logs', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 9, maxLpa: 15, skills: ['REST APIs', 'SQL', 'Postman', 'Browser DevTools', 'Zendesk'], education: 'B.Tech / B.E.' },
      { title: 'Customer Support Specialist (SaaS Chat)', level: 'Junior', expYears: '1–2 yrs', minLpa: 4.5, maxLpa: 7.5, skills: ['Intercom', 'Empathetic Writing', 'SLA Management', 'CRM'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'Customer Experience Team Lead', level: 'Senior', expYears: '4–7 yrs', minLpa: 13, maxLpa: 21, skills: ['QA Calibration', 'Roster Planning', 'CSAT Analytics', 'Coaching'], education: 'Any Graduate' },
      { title: 'Implementation & Onboarding Specialist', level: 'Mid-Level', expYears: '2–4 yrs', minLpa: 10, maxLpa: 16, skills: ['Data Migration', 'Training Workshops', 'Client Kickoffs', 'SQL'], education: 'Any Graduate' },
      { title: 'Bilingual Customer Care Advisor', level: 'Fresher', expYears: '0–1 yrs', minLpa: 3.6, maxLpa: 6, skills: ['English & Hindi/Regional', 'Active Listening', 'Ticket Triage'], education: 'Any Graduate' },
      { title: 'Head of Global Support Operations', level: 'Lead', expYears: '8+ yrs', minLpa: 26, maxLpa: 40, skills: ['Support Strategy', 'WFM Forecasting', 'Escalation Command', 'KPIs'], education: 'MBA / PGDM' },
      { title: 'FinTech Merchant Escalations Analyst', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 8, maxLpa: 13, skills: ['Payment Settlements', 'Chargebacks', 'SQL', 'Incident Comms'], education: 'Any Graduate', schedule: 'Shift work' },
      { title: 'Knowledge Base & Support Content Lead', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 9, maxLpa: 14, skills: ['Technical Writing', 'Help Docs', 'Deflection Analytics', 'Video Guides'], education: 'Any Graduate', workMode: 'Remote' },
      { title: 'Support Quality Assurance Auditor', level: 'Junior', expYears: '1–3 yrs', minLpa: 5.5, maxLpa: 8.5, skills: ['Ticket Audits', 'Calibration', 'Root Cause Tagging', 'Excel'], education: 'Any Graduate' },
      { title: 'Part-time Weekend Support Specialist', level: 'Junior', expYears: '1–3 yrs', minLpa: 3.6, maxLpa: 5.5, skills: ['Zendesk', 'Ticket Resolution', 'Documentation'], education: 'Any Graduate', employmentType: 'Part-time', schedule: 'Flexible hours', workMode: 'Remote' },
      { title: 'VIP Client Concierge — WealthTech', level: 'Senior', expYears: '4–6 yrs', minLpa: 12, maxLpa: 19, skills: ['HNI Communication', 'White-Glove Service', 'Compliance', 'CRM'], education: 'Any Graduate' },
    ],
  },
  {
    category: 'Internships',
    companyIds: ['comp-tara-talent', 'comp-pixelveda', 'comp-vaani-ai', 'comp-shilpa-studio', 'comp-zestscale', 'comp-navapay'],
    summaryStem:
      'Structured 6-month mentored fellowship working alongside senior engineers, designers, or analysts on real production tickets with PPO pathways.',
    responsibilitiesPool: [
      'Ship scoped production pull requests, design explorations, or analytics notebooks weekly.',
      'Pair closely with an assigned staff mentor for code/design reviews and growth check-ins.',
      'Present sprint demos to your product squad at the end of each cycle.',
      'Document learnings and edge cases cleanly for incoming fellows.',
    ],
    qualificationsPool: [
      'Final-year student or recent graduate with strong fundamentals and personal/open-source projects.',
      'Curiosity, responsiveness to feedback, and pride in clean execution.',
      'Available for 24 weeks full-time or academic-aligned flexible internship hours.',
    ],
    benefitsPool: [
      'Guaranteed monthly stipend + laptop shipping',
      '1-on-1 mentorship from staff engineers & designers',
      'Fast-track Pre-Placement Offer (PPO) evaluation',
      'Official fellowship completion certificate',
    ],
    roles: [
      { title: 'Frontend React Engineering Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3.6, maxLpa: 5.4, skills: ['React', 'TypeScript', 'Tailwind CSS', 'Git'], education: 'B.Tech / B.E.', employmentType: 'Internship', isStipend: true, workMode: 'Remote' },
      { title: 'Backend & APIs Engineering Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3.6, maxLpa: 6, skills: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs'], education: 'B.Tech / B.E.', employmentType: 'Internship', isStipend: true },
      { title: 'UI/UX Product Design Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3, maxLpa: 4.8, skills: ['Figma', 'Prototyping', 'Wireframes', 'Design Systems'], education: 'Design / Arts Degree', employmentType: 'Internship', isStipend: true, workMode: 'Hybrid' },
      { title: 'Applied AI & Speech Research Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 4.8, maxLpa: 7.2, skills: ['Python', 'PyTorch', 'NLP', 'Linux'], education: 'MCA / M.Tech', employmentType: 'Internship', isStipend: true },
      { title: 'Data Science & SQL Analytics Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3, maxLpa: 4.8, skills: ['Python', 'SQL', 'Pandas', 'Visualization'], education: 'Any Graduate', employmentType: 'Internship', isStipend: true },
      { title: 'Cloud & DevOps Apprentice Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3.6, maxLpa: 5.4, skills: ['Linux', 'Docker', 'AWS Basics', 'GitHub Actions'], education: 'B.Tech / B.E.', employmentType: 'Internship', isStipend: true, workMode: 'Remote' },
      { title: 'Java & Spring Boot Developer Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3, maxLpa: 4.8, skills: ['Java', 'Spring Boot', 'MySQL', 'JUnit'], education: 'B.Tech / B.E.', employmentType: 'Internship', isStipend: true },
      { title: 'Product Management Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3.6, maxLpa: 6, skills: ['Product Research', 'Wireframing', 'SQL Basics', 'PRDs'], education: 'MBA / PGDM', employmentType: 'Internship', isStipend: true },
      { title: 'Cybersecurity & AppSec Fellow Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3.6, maxLpa: 5.4, skills: ['OWASP', 'Linux', 'Python', 'Web Security'], education: 'B.Tech / B.E.', employmentType: 'Internship', isStipend: true },
      { title: 'Digital Marketing & Growth Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 2.4, maxLpa: 3.6, skills: ['SEO', 'Content Writing', 'GA4', 'Social Analytics'], education: 'Any Graduate', employmentType: 'Internship', isStipend: true },
      { title: 'Embedded EV & Robotics Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3, maxLpa: 4.8, skills: ['Embedded C', 'ROS2', 'CAD', 'PCB Basics'], education: 'B.Tech / B.E.', employmentType: 'Internship', isStipend: true },
      { title: 'Finance & FP&A Summer Intern', level: 'Fresher', expYears: '0 yrs (Intern)', minLpa: 3, maxLpa: 4.5, skills: ['Excel', 'Financial Statements', 'Valuation', 'PowerPoint'], education: 'MBA / PGDM', employmentType: 'Internship', isStipend: true },
    ],
  },
  {
    category: 'Government Jobs',
    companyIds: ['comp-loksetu-gov', 'comp-sevakendra', 'comp-swaraj-psu'],
    summaryStem:
      'Illustrative public-sector digital infrastructure & utility engineering role focused on civic transparency, accessibility, and national scale.',
    responsibilitiesPool: [
      'Build and audit WCAG-accessible public digital portals serving millions of citizens.',
      'Ensure strict adherence to open-API standards, data localization, and security audits.',
      'Coordinate with state nodal officers on rollout milestones and training manuals.',
      'Maintain transparent documentation and disaster recovery drills across NIC/PSU nodes.',
    ],
    qualificationsPool: [
      'Recognized engineering, MCA, or postgraduate qualification meeting PSU/Mission norms.',
      'Strong command of open standards, cybersecurity hygiene, and multilingual web apps.',
      'Note: Illustrative demo listing modeled on public digital missions (not an official govt notification).',
    ],
    benefitsPool: [
      'Structured pay grade with DA & HRA allowances',
      'Comprehensive CGHS/PSU medical & family benefits',
      'LTC, pension contribution & paid study leave',
      'High civic impact & predictable work hours',
    ],
    roles: [
      { title: 'Assistant Systems Officer — Digital India Portal', level: 'Junior', expYears: '1–3 yrs', minLpa: 8, maxLpa: 12, skills: ['Java', 'PostgreSQL', 'WCAG Accessibility', 'NIC Cloud'], education: 'B.Tech / B.E.', workMode: 'On-site' },
      { title: 'Senior Civic DPI Architect', level: 'Senior', expYears: '5–8 yrs', minLpa: 18, maxLpa: 26, skills: ['Open Standards', 'Microservices', 'OAuth2', 'System Design'], education: 'MCA / M.Tech', workMode: 'On-site' },
      { title: 'Cybersecurity Audit Officer (CERT-Aligned)', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 12, maxLpa: 18, skills: ['Security Audits', 'VAPT', 'ISO 27001', 'Linux'], education: 'B.Tech / B.E.', workMode: 'On-site' },
      { title: 'Smart Grid SCADA Telemetry Engineer', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 11, maxLpa: 17, skills: ['SCADA', 'IEC 61850', 'Power Systems', 'Cyber Hygiene'], education: 'B.Tech / B.E.', workMode: 'On-site' },
      { title: 'Municipal Data & GIS Analyst', level: 'Junior', expYears: '1–3 yrs', minLpa: 7, maxLpa: 11, skills: ['QGIS', 'PostGIS', 'Python', 'Urban Analytics'], education: 'B.Tech / B.E.', workMode: 'On-site' },
      { title: 'Public Sector Project Manager — e-Governance', level: 'Lead', expYears: '8+ yrs', minLpa: 22, maxLpa: 32, skills: ['e-Governance', 'GeM Procurement', 'Program Governance', 'PMP'], education: 'MBA / PGDM', workMode: 'On-site' },
      { title: 'Multilingual Portal Accessibility Developer', level: 'Mid-Level', expYears: '2–5 yrs', minLpa: 9, maxLpa: 14, skills: ['React', 'GIGW 3.0', 'ARIA', 'TypeScript', 'Localization'], education: 'B.Tech / B.E.', workMode: 'Hybrid' },
      { title: 'Junior Telecom & Network Officer', level: 'Fresher', expYears: '0–1 yrs', minLpa: 6.5, maxLpa: 9.5, skills: ['CCNA/Routing', 'BGP', 'Fiber Networks', 'Linux'], education: 'B.Tech / B.E.', workMode: 'On-site' },
      { title: 'State Scholarship DBT Backend Engineer', level: 'Mid-Level', expYears: '3–5 yrs', minLpa: 11, maxLpa: 16, skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Encryption'], education: 'MCA / M.Tech', workMode: 'On-site' },
      { title: 'Renewable Grid Forecasting Scientist', level: 'Senior', expYears: '4–7 yrs', minLpa: 15, maxLpa: 22, skills: ['Python', 'Weather Forecasting', 'Time Series', 'SQL'], education: 'MCA / M.Tech', workMode: 'Hybrid' },
      { title: 'Digital Citizen Helpdesk Operations Lead', level: 'Mid-Level', expYears: '3–6 yrs', minLpa: 8.5, maxLpa: 13, skills: ['Grievance Redressal', 'SLA Governance', 'Multilingual Ops'], education: 'Any Graduate', workMode: 'On-site' },
      { title: 'PSU Graduate Engineering Fellow (IT/ECE)', level: 'Fresher', expYears: '0–1 yrs', minLpa: 7, maxLpa: 10, skills: ['C/Java', 'Networking', 'Databases', 'Software Testing'], education: 'B.Tech / B.E.', workMode: 'On-site' },
    ],
  },
];

const ALL_WORK_MODES: WorkMode[] = ['Hybrid', 'Remote', 'On-site'];
const ALL_SCHEDULES: WorkingSchedule[] = ['Full day', 'Flexible hours', 'Full day', 'Shift work'];

function formatSalary(minLpa: number, maxLpa: number, isStipend?: boolean): string {
  if (isStipend) {
    const minMo = Math.round((minLpa * 100000) / 12 / 1000) * 1000;
    const maxMo = Math.round((maxLpa * 100000) / 12 / 1000) * 1000;
    return `₹${minMo.toLocaleString('en-IN')} – ₹${maxMo.toLocaleString('en-IN')} /mo`;
  }
  return `₹${minLpa}L – ₹${maxLpa}L /yr`;
}

function isoDateDaysAgo(daysAgo: number): string {
  const base = new Date('2026-12-20T12:00:00Z');
  base.setUTCDate(base.getUTCDate() - daysAgo);
  return base.toISOString().slice(0, 10);
}

function isoDeadlineDaysAhead(daysAhead: number): string {
  const base = new Date('2026-12-20T12:00:00Z');
  base.setUTCDate(base.getUTCDate() + daysAhead);
  return base.toISOString().slice(0, 10);
}

function buildJobsCatalog(): JobListing[] {
  const list: JobListing[] = [];
  let seq = 1;

  // First pass: interleave roles across categories so page 1 has rich category & pastel variety
  const maxRoles = Math.max(...BLUEPRINTS.map((b) => b.roles.length));

  for (let roleIdx = 0; roleIdx < maxRoles; roleIdx++) {
    for (let catIdx = 0; catIdx < BLUEPRINTS.length; catIdx++) {
      const bp = BLUEPRINTS[catIdx];
      const role = bp.roles[roleIdx];
      if (!role) continue;

      const companyId = bp.companyIds[(roleIdx + catIdx) % bp.companyIds.length];
      const company = COMPANY_MAP[companyId] ?? COMPANIES[0];
      const pastel = PASTELS[(seq - 1) % PASTELS.length];

      const workMode: WorkMode =
        role.workMode ??
        (company.headquarters.startsWith('Remote')
          ? 'Remote'
          : ALL_WORK_MODES[(seq + catIdx) % ALL_WORK_MODES.length]);

      const location =
        workMode === 'Remote'
          ? seq % 5 === 0
            ? 'Remote (Global)'
            : 'Remote (India)'
          : seq % 3 === 0
            ? INDIAN_LOCATIONS[(seq + catIdx) % 8]
            : company.headquarters;

      const employmentType: EmploymentType = role.employmentType ?? 'Full-time';
      const workingSchedule: WorkingSchedule =
        role.schedule ??
        (workMode === 'Remote' ? 'Flexible hours' : ALL_SCHEDULES[seq % 2]);

      const postedDaysAgo =
        seq <= 16 ? (seq % 3) : ((seq * 7 + catIdx * 3) % 28) + 1;
      const deadlineAhead = 14 + ((seq * 5) % 40);

      const id = `kc-job-${String(seq).padStart(3, '0')}`;
      list.push({
        id,
        title: role.title,
        companyId: company.id,
        companyName: company.name,
        category: bp.category,
        industry: company.industry,
        description: `${company.name} is seeking a ${role.title} to join our ${bp.category} group. ${bp.summaryStem} (Illustrative demo listing for platform exploration.)`,
        responsibilities: bp.responsibilitiesPool,
        qualifications: bp.qualificationsPool,
        benefits: role.isStipend ? bp.benefitsPool : [...bp.benefitsPool.slice(0, 3), ...company.benefits.slice(0, 1)],
        skills: role.skills,
        location,
        workMode,
        employmentType,
        workingSchedule,
        experienceLevel: role.level,
        experienceYears: role.expYears,
        education: role.education,
        companySize: company.size,
        salaryMinLpa: role.minLpa,
        salaryMaxLpa: role.maxLpa,
        salaryLabel: formatSalary(role.minLpa, role.maxLpa, role.isStipend),
        isStipend: role.isStipend,
        postedDate: isoDateDaysAgo(postedDaysAgo),
        postedDaysAgo,
        deadline: isoDeadlineDaysAhead(deadlineAhead),
        applicantsCount: 14 + ((seq * 13) % 140),
        pastel,
        featured: seq <= 18,
        status: 'Active',
        isDemo: true,
      });

      seq++;
    }
  }

  return list;
}

export const INITIAL_JOBS: JobListing[] = buildJobsCatalog();

export const ALL_INDUSTRIES: string[] = Array.from(
  new Set(COMPANIES.map((c) => c.industry))
).sort();

export const POPULAR_SKILLS: string[] = [
  'React',
  'TypeScript',
  'Java',
  'Spring Boot',
  'Python',
  'Node.js',
  'PostgreSQL',
  'AWS',
  'Kubernetes',
  'Docker',
  'Figma',
  'PyTorch',
  'SQL',
  'Kafka',
  'Terraform',
  'FastAPI',
  'Tailwind CSS',
  'Next.js',
  'Go',
  'OWASP',
  'Product Strategy',
  'Excel',
];

export const POPULAR_SEARCHES: string[] = [
  'React Developer',
  'Java Developer',
  'UI/UX Designer',
  'Data Analyst',
  'Remote Software Engineer',
];
