export interface Experience {
  company: string;
  role: string;
  location: string;
  dates: string;
  context: string;
  achievements: string[];
  technologies: string[];
}
export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  metrics: { value: string; label: string }[];
  technologies: string[];
  workflow: string[];
  problem: string;
  role: string;
  solution: string;
  challenges: string;
  architecture?: {
    summary: string;
    modules: { name: string; description: string }[];
    stages: { title: string; description: string }[];

    limits: string;
  };
  image?: string;
  github?: string;
  demo?: string;
}
export const DATA = {
  name: "Lee Ming",
  initials: "LM",
  url: process.env.NEXT_PUBLIC_SITE_URL || "",
  email: "leeming8495@gmail.com",
  schedulingUrl: "",
  contact: {
    phone: "+95 9682981848",
    location: "Yangon, Myanmar",
    timezone: "UTC+6:30",
    status: "OPEN TO REMOTE WORK",
  },
  github: "https://github.com/leeming8495",
  socialLinks: [
    { label: "DEV.to", href: "https://dev.to/leeming8495" },
    { label: "Medium", href: "https://medium.com/@leeming8495" },
    { label: "Threads", href: "https://www.threads.com/@leeming8495" },
    { label: "Facebook", href: "https://www.facebook.com/leeming8495" },
  ],
  description: "Senior Software Engineer with 8+ years building web products, backend services, and AI workflows. Delivered RAG assistants, document-processing tools, and cloud APIs for business users. Experienced in taking product work from requirements through production.",
  education: { school: "Ningbo University", degree: "Bachelor of Engineering (B.Eng.) in Computer Science and Technology", location: "Ningbo, China", dates: "2014–2018", gpa: "3.6/4.0" },
  skills: ["Python", "TypeScript", "JavaScript", "SQL", "React", "Next.js", "Node.js", "Express.js", "NestJS", "FastAPI", "REST APIs", "LLM APIs", "OCR", "RAG", "Embeddings", "Hybrid Search", "Reranking", "PostgreSQL", "pgvector", "MongoDB", "Redis", "AWS EC2", "S3", "Lambda", "API Gateway", "Docker", "GitHub Actions", "CI/CD", "pytest", "unittest", "Jest", "React Testing Library", "Playwright", "Cypress"],
  resumes: [
    {
      title: "Senior Engineer",
      file: "/resumes/applied-ai-engineer.pdf",
      primary: true,
    },
  ],
} as const;
export const configured = (value: string) =>
  Boolean(value && !value.includes("[YOUR_"));
export const experiences: Experience[] = [
  {
    "company": "Myanmar First Financial Group Co., Ltd.",
    "role": "Senior Software Engineer",
    "location": "Yangon, Myanmar",
    "dates": "October 2025 \u2013 Present",
    "context": "Internal knowledge and AI email workflows",
    "achievements": [
      "Built an internal RAG assistant with hybrid search and role-based access, reducing average document search time from about 10 minutes to 30 seconds.",
      "Built an AI email workflow that classifies customer inquiries, retrieves company knowledge, and drafts replies using OpenRouter, LangChain, embeddings, and vector search.",
      "Added an employee review and approval flow before AI-drafted emails are sent, cutting manual email processing time by 90%.",
      "Mentor two junior engineers through code reviews and pair programming."
    ],
    "technologies": [
      "RAG",
      "Hybrid Search",
      "RBAC",
      "OpenRouter",
      "LangChain",
      "Vector Search"
    ]
  },
  {
    "company": "Shenzhen Tengdaxun Technology Co., Ltd.",
    "role": "Software Engineer",
    "location": "Shenzhen, China",
    "dates": "November 2020 \u2013 July 2025",
    "context": "B2B access-control, workforce management, and enterprise management systems",
    "achievements": [
      "Designed VALS (Vendor-Agnostic Library Standard), a shared interface that hides vendor-specific APIs behind one application layer.",
      "Worked with device makers to build 30+ VALS-compatible integrations for access-control and attendance devices.",
      "Built REST APIs and backend services with Node.js, Express.js, and MongoDB for device communication, access control, and employee workflows.",
      "Implemented role-based access control, permission management, and admin approval flows for security, HR, labor, and finance teams.",
      "Modernized backend services from the MERN stack to NestJS and TypeScript, supporting a Next.js frontend.",
      "Migrated 40+ API endpoints from AWS EC2 to Lambda and API Gateway, cutting infrastructure costs by 30%.",
      "Built a purchase-order extraction workflow for 100+ customer formats, with PDF/JPG upload, field highlighting, and human review before export to JSON.",
      "Reached 80% field-extraction accuracy and cut manual data-entry time by 70%.",
      "Automated deployments with Serverless Framework, GitHub Actions, and AWS CI/CD, reducing deployment time from 40 to 10 minutes."
    ],
    "technologies": [
      "Node.js",
      "Express.js",
      "MongoDB",
      "NestJS",
      "TypeScript",
      "Next.js",
      "AWS Lambda",
      "API Gateway",
      "Serverless Framework",
      "GitHub Actions"
    ]
  },
  {
    "company": "Ningbo Yilian Huishang Information Technology Co., Ltd.",
    "role": "Junior Software Engineer",
    "location": "Ningbo, China",
    "dates": "September 2018 \u2013 October 2020",
    "context": "E-commerce and retail web products",
    "achievements": [
      "Built web features for e-commerce and retail clients, including product administration, inventory management, and customer-facing pages.",
      "Developed React components and supported Node.js/Express APIs and MongoDB data workflows.",
      "Tested features, helped with deployments, and troubleshot application issues."
    ],
    "technologies": [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB"
    ]
  }
];
export const projects: Project[] = [
  {
    "slug": "docops-ai",
    "title": "DocOps AI",
    "category": "Invoice Document Intelligence \u00b7 November 2026 \u2013 Present",
    "description": "An invoice-processing pipeline for extracting fields and line items from varied document layouts. Currently in development.",
    "metrics": [
      {
        "value": "In progress",
        "label": "pipeline development"
      }
    ],
    "technologies": [
      "Python",
      "invoice2data",
      "Docling",
      "PaddleOCR"
    ],
    "workflow": [
      "Invoice upload",
      "Layout and OCR",
      "Table recovery",
      "Numeric validation"
    ],
    "problem": "Invoice layouts vary, making reliable line-item extraction difficult.",
    "role": "Software engineering and implementation.",
    "solution": "Building a Python pipeline with invoice2data, Docling, and PaddleOCR. Testing table recovery using OCR agreement, table geometry, and arithmetic checks.",
    "challenges": "Improve line-item coverage while preserving numeric accuracy; evaluation is ongoing.",
    "image": "/images/projects/docops-ai.webp"
  },
  {
    "slug": "enterprise-rag",
    "title": "KnowledgeBase",
    "category": "RAG Knowledge Assistant \u00b7 October 2025",
    "description": "A deployed RAG application combining hybrid retrieval, reciprocal rank fusion, and cross-encoder reranking.",
    "metrics": [
      {
        "value": "100",
        "label": "evaluation questions"
      }
    ],
    "technologies": [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "RAG"
    ],
    "workflow": [
      "User question",
      "Hybrid retrieval",
      "Fusion and reranking",
      "Grounded answer"
    ],
    "problem": "Retrieve relevant knowledge and measure retrieval quality.",
    "role": "Software engineering and implementation.",
    "solution": "Built and deployed a RAG app using Python, FastAPI, React, TypeScript, and PostgreSQL/pgvector.",
    "challenges": "Evaluated retrieval using Recall@k, MRR, and latency across a 100-question dataset.",
    "demo": "https://rag.leeming.space/"
  },
  {
    "slug": "customer-support",
    "title": "AI Email Workflow",
    "category": "Applied AI / Workflow Automation",
    "description": "Classify inquiries, retrieve company knowledge, and draft replies for employee review.",
    "metrics": [
      {
        "value": "90%",
        "label": "less manual email processing time"
      }
    ],
    "technologies": [
      "OpenRouter",
      "LangChain",
      "Embeddings",
      "Vector Search"
    ],
    "workflow": [
      "Customer inquiry",
      "Knowledge retrieval",
      "Draft reply",
      "Employee approval"
    ],
    "problem": "Manual email processing takes time and requires company context.",
    "role": "Software engineering and implementation.",
    "solution": "Connected classification, retrieval, and AI drafting with employee review and approval before sending.",
    "challenges": "Keep employees in control of outgoing AI-drafted replies."
  },
  {
    "slug": "document-processing",
    "title": "Purchase-Order Extraction",
    "category": "Document Processing / Enterprise Software",
    "description": "Extract purchase-order fields from PDF/JPG uploads across 100+ customer formats, with highlighting and human review.",
    "metrics": [
      {
        "value": "80%",
        "label": "field-extraction accuracy"
      },
      {
        "value": "70%",
        "label": "less manual data-entry time"
      }
    ],
    "technologies": [
      "OCR",
      "Document Processing",
      "Human Review"
    ],
    "workflow": [
      "PDF or JPG",
      "Field extraction",
      "Human review",
      "JSON export"
    ],
    "problem": "Purchase orders arrive in many customer-specific formats.",
    "role": "Software engineering and implementation.",
    "solution": "Built upload, field highlighting, review, and JSON export workflows.",
    "challenges": "Handle varied formats while making extracted fields reviewable."
  }
];
export const capabilities: { title: string; text: string; tools: string[] }[] =
  [
    {
      title: "Full-Stack Products",
      text: "Responsive interfaces and connected services for SaaS and fintech products, built around real customer workflows.",
      tools: ["TypeScript", "Next.js", "Node.js"],
    },
    {
      title: "Backend & Data",
      text: "APIs, business logic, and data models that support reliable transactions, integrations, and everyday operations.",
      tools: ["Python", "FastAPI", "PostgreSQL"],
    },
    {
      title: "Applied AI",
      text: "Document-grounded answers and tool-driven workflows, with retrieval, source citations, and output validation.",
      tools: ["LLM APIs", "RAG", "AI Agents"],
    },
    {
      title: "Cloud & Delivery",
      text: "Containerized applications and automated build, test, and deployment pipelines that carry changes into production.",
      tools: ["AWS", "Docker", "GitHub Actions"],
    },
  ];
