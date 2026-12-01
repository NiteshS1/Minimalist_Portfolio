export const profile = {
  name: "Nitesh Singh",
  role: "Backend-focused Full Stack Engineer",
  email: "niti2002sh@gmail.com",
  github: "https://github.com/NiteshS1",
  linkedin: "https://www.linkedin.com/in/nitesh-singh-84b417203/",
  cal: "https://cal.com/nitesh-singh-fmjgcw",
  x: "https://x.com/INiteshSinghl",
  location: "Pune, India",
};

export type Project = {
  name: string;
  kind: string;
  problem: string;
  contribution: string[];
  stack: string[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    name: "GTsetu",
    kind: "B2B platform · production",
    problem:
      "An end-to-end B2B platform with real-time collaboration, payments and AI-assisted workflows for enterprise users.",
    contribution: [
      "Backend services with RBAC + ABAC and payment gateway integration",
      "Socket.IO + Redis real-time chat with scalable event handling",
      "Meilisearch-backed search: ~1 min → under 1 s vs. raw DB queries",
      "RabbitMQ-driven async email to keep request latency low",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Redis", "Socket.IO", "RabbitMQ", "AWS"],
    link: { label: "platform.gtsetu.com", href: "https://platform.gtsetu.com/" },
  },
  {
    name: "Web Builder (CMS) + Image Gallery",
    kind: "Distributed services",
    problem:
      "Lets shops build and manage fully customizable websites through a drag-and-drop interface.",
    contribution: [
      "Go (Fiber) services split into Web Builder and Image Gallery",
      "gRPC binary streams to move image assets between services",
      "GrapesJS editor on top of a PostgreSQL-backed content model",
    ],
    stack: ["Go", "Fiber", "gRPC", "PostgreSQL", "Docker", "GrapesJS"],
    link: { label: "GitHub", href: "https://github.com/NiteshS1/Web-builder-Grapesjs-" },
  },
  {
    name: "Email Service",
    kind: "Async worker system",
    problem:
      "Transactional email for OTPs, password resets and account verification, sent from HTML templates.",
    contribution: [
      "RabbitMQ queue with background workers for delivery",
      "Retry mechanism for failed sends, state tracked in PostgreSQL",
      "Template rendering for HTML emails",
    ],
    stack: ["Go", "Fiber", "RabbitMQ", "PostgreSQL", "Docker"],
    link: { label: "GitHub", href: "https://github.com/NiteshS1/Email-Go-service" },
  },
  {
    name: "Expense Analyzer",
    kind: "REST backend",
    problem:
      "Backend for a Flutter app tracking expenses against weekly, monthly and yearly budgets.",
    contribution: [
      "REST APIs in TypeScript with the Repository Pattern",
      "GitHub Actions CI/CD and Dockerized services",
      "Prometheus + Grafana for observability",
    ],
    stack: ["TypeScript", "Node.js", "Express", "MongoDB", "Docker"],
    link: { label: "GitHub", href: "https://github.com/NiteshS1/expense_analyzer" },
  },
];

export type Job = {
  company: string;
  title: string;
  place: string;
  dates: string;
  href?: string;
  start: string;
  end?: string;
  stack: string[];
  points: string[];
};

export const experience: Job[] = [
  {
    company: "GTsetu",
    title: "Software Developer, Team Lead",
    place: "Pune, India",
    dates: "Mar 2026 – Present",
    href: "https://platform.gtsetu.com/",
    start: "2026-03",
    stack: [
      "Node.js",
      "React",
      "PostgreSQL",
      "Redis",
      "Socket.IO",
      "RabbitMQ",
      "Meilisearch",
      "AWS",
      "Docker",
      "Jenkins",
    ],
    points: [
      "Building and scaling an end-to-end B2B platform used by 10,000+ users every month, on Node.js, PostgreSQL, React, Redis and Socket.IO.",
      "Designed RBAC/ABAC access control, payment gateway integration and Generative AI workflows.",
      "Cut search response time from ~60 s to <1 s (60×+ faster) by moving search to Meilisearch.",
      "Moved outgoing email to a RabbitMQ queue processed by background workers, so API requests return immediately instead of waiting on mail delivery.",
      "Run infrastructure on AWS (EC2, ECR, S3, Lambda, RDS); Docker multi-stage builds and Jenkins CI/CD.",
    ],
  },
  {
    company: "Caygnus",
    title: "Software Developer",
    place: "Nashik, India",
    href: "https://caygnus.com/",
    dates: "Oct 2024 – Mar 2026",
    start: "2024-10",
    end: "2026-03",
    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "Go",
      "RabbitMQ",
      "Redis",
      "Docker",
    ],
    points: [
      "Built web applications with MERN, PostgreSQL and Go following Clean Architecture.",
      "Designed microservices and event-driven systems with RabbitMQ and Redis.",
      "Owned auth, validation, error handling, logging, monitoring and alerting in production.",
      "Containerized services with Docker and automated CI/CD pipelines.",
    ],
  },
];

export const education = [
  {
    degree: "MCA (Computer Application)",
    school: "Savitribai Phule Pune University",
    dates: "Jul 2024 – Jun 2026",
  },
  {
    degree: "BSc (Computer Science)",
    school: "Savitribai Phule Pune University",
    dates: "Jul 2020 – Apr 2023",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "languages", items: ["Go", "TypeScript", "JavaScript", "Java"] },
  {
    group: "backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Next.js",
      "Fiber",
      "Gin",
      "FastAPI",
      "REST",
      "gRPC",
    ],
  },
  {
    group: "data & cache",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "VectorDB", "GraphDB", "Meilisearch"],
  },
  { group: "messaging & realtime", items: ["RabbitMQ", "Socket.IO", "Message queues"] },
  {
    group: "cloud & devops",
    items: ["AWS (EC2, S3, ECR, IAM, Lambda, RDS)", "Docker", "Jenkins", "GitHub Actions", "Nginx"],
  },
  { group: "observability", items: ["Prometheus", "Grafana", "Loki", "PostHog", "Sentry"] },
  { group: "ai", items: ["Generative AI", "OpenAI API", "RAG", "Prompt engineering"] },
  { group: "frontend", items: ["React", "Redux", "React Query", "Flutter"] },
];
