export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  problem: string;
  features: string[];
  techStack: string[];
  challenges: string;
  solution: string;
  github?: string;
  live?: string;
  limitations: string[];
  improvements: string[];
  architecture?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "pricing",
    title: "AI Dynamic Pricing & Demand Forecasting Platform",
    shortDesc: "FastAPI backend and React frontend dynamic pricing platform integrating offline machine learning models (Prophet, XGBoost) and heuristic guardrails to optimize prices based on demand forecasting.",
    fullDesc: "A real-time price optimization engine integrating predictive machine learning models, custom background task workers, and robust inventory boundary control to maximize yields while minimizing stockout risk.",
    problem: "E-commerce and SaaS platforms lose revenue due to static pricing systems that fail to dynamically respond to volatile demand shifts, inventory limits, and market anomalies.",
    features: [
      "Multi-model forecasting pipeline caching offline-trained Prophet & XGBoost model inference states.",
      "Real-time heuristic pricing engine implementing inventory boundary checks & margin protection.",
      "Asynchronous worker process handling background ingestion, metrics computation, and anomaly alerting.",
      "Responsive React dashboard showcasing real-time price updates and demand forecasts.",
      "Containerized orchestration (Docker Compose) with isolated bridge networking and health checks."
    ],
    techStack: ["React", "FastAPI", "MongoDB", "Docker", "Python", "TypeScript", "XGBoost", "Prophet", "Scikit-learn", "Pandas"],
    challenges: "Loading multiple heavy pre-trained model artifacts during runtime can block event loops and affect request responsiveness.",
    solution: "Created a memory-cached, thread-isolated model loading manager to keep model inference separate from API request handling.",
    live: "https://ai-powered-dynamic-pricing-and-dema-psi.vercel.app/",
    limitations: [
      "Machine learning models are trained offline and must be manually updated.",
      "Model state is stored in memory and does not persist across container scale-ups.",
      "Basic user management is implemented without a fully integrated OAuth provider."
    ],
    improvements: [
      "Integrate automated model registry and versioning.",
      "Move model artifacts to shared object storage for horizontal scaling.",
      "Implement enterprise role-based access control."
    ]
  },
  {
    id: "hiretrack",
    title: "HireTrack ATS",
    shortDesc: "Full-stack Applicant Tracking System with a 9-stage recruitment pipeline and role-based access control.",
    fullDesc: "A full-stack Applicant Tracking System that organizes candidate progress across a nine-stage recruitment pipeline and separates the responsibilities of Admin, Recruiter, and Candidate roles.",
    problem: "Recruitment teams need structured candidate progression, role-specific permissions, and clear technical and HR evaluation records.",
    features: [
      "Nine-stage recruitment pipeline with role-based access control for Admin, Recruiter, and Candidate roles.",
      "Candidate evaluation module with separate Technical Pass/Reject and HR scorecards.",
      "Cloudinary-based resume uploads and inline PDF viewing.",
      "REST APIs with Mongoose models and server-side validation.",
      "MongoDB aggregation queries identify and flag inactive candidates."
    ],
    techStack: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "JWT", "RBAC"],
    challenges: "Coordinating candidate stages and evaluation actions across roles without allowing unauthorized access or inconsistent records.",
    solution: "Implemented role-aware APIs with JWT authentication, RBAC authorization, and server-side validation for candidate and scorecard workflows.",
    github: "https://github.com/Karthik-hr18/HireTrack.git",
    live: "https://hire-track-client.vercel.app/",
    limitations: [],
    improvements: []
  },
  {
    id: "jobtracker",
    title: "Job Tracker",
    shortDesc: "Full-stack job application tracker with JWT authentication, a drag-and-drop Kanban board, and analytics.",
    fullDesc: "A full-stack job application tracking system for organizing applications by stage, searching records, and reviewing application analytics.",
    problem: "Job seekers need a centralized, authenticated workflow for managing application stages and identifying progress trends.",
    features: [
      "JWT authentication, server-side validation, and centralized error handling.",
      "Drag-and-drop Kanban board for managing applications across stages.",
      "Analytics dashboard powered by MongoDB aggregation using $match and $group.",
      "Search functionality for quickly finding job applications.",
      "Responsive React 19 interface styled with Tailwind CSS."
    ],
    techStack: ["MongoDB", "Express.js", "React 19", "Node.js", "Tailwind CSS", "JWT"],
    challenges: "Keeping stage changes, validation, authentication, and aggregate analytics synchronized across the application.",
    solution: "Built authenticated REST APIs with centralized validation and error handling, plus MongoDB aggregation for dashboard metrics.",
    github: "https://github.com/Karthik-hr18/JobTracker.git",
    live: "https://job-tracker-git-master-karthik-hr18s-projects.vercel.app/",
    limitations: [],
    improvements: []
  },
  {
    id: "expense",
    title: "Expense Tracker",
    shortDesc: "Full-stack MERN application for managing income and expenses with JWT authentication and Recharts analytics.",
    fullDesc: "A full-stack MERN application for managing income and expenses, with protected routes and monthly expense analytics.",
    problem: "Users need a secure way to record transactions and understand monthly income and expense trends.",
    features: [
      "JWT-based authentication and protected REST API routes.",
      "RESTful CRUD APIs for managing income and expenses.",
      "Monthly expense analytics and transaction summaries.",
      "Data visualization using Recharts.",
      "Deployed on Vercel with MongoDB Atlas."
    ],
    techStack: ["MongoDB", "Express.js", "React 19", "Node.js", "JWT", "Recharts"],
    challenges: "Protecting transaction APIs while providing accurate monthly summaries and clear visualizations.",
    solution: "Implemented JWT authentication middleware and protected Express routes, with Recharts presenting monthly expense analytics.",
    github: "https://github.com/Karthik-hr18/Expense-tracker.git",
    live: "https://expense-tracker-dusky-seven-10.vercel.app/",
    limitations: [],
    improvements: []
  }
];

export interface Skill {
  id: string;
  name: string;
  category: "languages" | "frontend" | "backend" | "databases" | "ai" | "tools" | "core" | "devops";
  projectIds: string[];
}

export const SKILLS: Skill[] = [
  { id: "java", name: "Java", category: "languages", projectIds: [] },
  { id: "javascript", name: "JavaScript", category: "languages", projectIds: ["jobtracker"] },
  { id: "typescript", name: "TypeScript", category: "languages", projectIds: ["hiretrack", "pricing"] },
  { id: "python", name: "Python", category: "languages", projectIds: [] },
  { id: "sql", name: "SQL", category: "languages", projectIds: [] },
  { id: "html", name: "HTML5", category: "frontend", projectIds: [] },
  { id: "css", name: "CSS3", category: "frontend", projectIds: [] },
  { id: "react", name: "React.js", category: "frontend", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "tailwind", name: "Tailwind CSS", category: "frontend", projectIds: ["hiretrack", "jobtracker"] },
  { id: "framer", name: "Framer Motion", category: "frontend", projectIds: ["jobtracker"] },
  { id: "dndkit", name: "@dnd-kit", category: "frontend", projectIds: ["jobtracker"] },
  { id: "nodejs", name: "Node.js", category: "backend", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "express", name: "Express.js", category: "backend", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "fastapi", name: "FastAPI", category: "backend", projectIds: ["pricing"] },
  { id: "rest", name: "REST APIs", category: "backend", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "jwt", name: "JWT Authentication", category: "backend", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "rbac", name: "Role-Based Access Control (RBAC)", category: "backend", projectIds: ["hiretrack"] },
  { id: "mongodb", name: "MongoDB", category: "databases", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "mongoose", name: "Mongoose", category: "databases", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "sql-db", name: "SQL", category: "databases", projectIds: [] },
  { id: "postgresql", name: "PostgreSQL", category: "databases", projectIds: [] },
  { id: "docker", name: "Docker", category: "devops", projectIds: ["pricing"] },
  { id: "cloudinary", name: "Cloudinary", category: "devops", projectIds: ["hiretrack"] },
  { id: "zod", name: "Zod", category: "devops", projectIds: ["hiretrack"] },
  { id: "joi", name: "Joi", category: "devops", projectIds: ["jobtracker"] },
  { id: "vitest", name: "Vitest", category: "devops", projectIds: ["hiretrack"] },
  { id: "llm", name: "Large Language Models (LLMs)", category: "ai", projectIds: [] },
  { id: "rag", name: "Retrieval-Augmented Generation (RAG)", category: "ai", projectIds: [] },
  { id: "ai-agents", name: "AI Agents", category: "ai", projectIds: [] },
  { id: "git", name: "Git", category: "tools", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "github", name: "GitHub", category: "tools", projectIds: ["hiretrack", "jobtracker", "expense"] },
  { id: "vscode", name: "VS Code", category: "tools", projectIds: [] },
  { id: "postman", name: "Postman", category: "tools", projectIds: [] },
  { id: "dsa", name: "Data Structures and Algorithms (DSA)", category: "core", projectIds: [] },
  { id: "oop", name: "Object-Oriented Programming (OOP)", category: "core", projectIds: [] },
  { id: "dbms", name: "Database Management Systems (DBMS)", category: "core", projectIds: [] },
  { id: "networks", name: "Computer Networks", category: "core", projectIds: [] }
];
