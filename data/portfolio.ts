// Portfolio data — all developer information
export const developer = {
  name: "Shivam Raj",
  title: "Full Stack Developer | AI Enthusiast",
  subtitle: "AI Enthusiast",
  headline: "Engineering Intelligent Digital Experiences with Full Stack & AI",
  email: "shivamraj918815@gmail.com",
  phone: "+91 6399666608",
  linkedin: "https://www.linkedin.com/in/shivam-raj-9s",
  github: "https://github.com/ShivamRaj9188",
  leetcode: "https://leetcode.com/u/ShivamRaj9",
  resumeFile: "/Shivam_Raj_CV.pdf",
};

export const aboutMe =
  "A Full Stack Developer and AI Enthusiast skilled in the MERN stack, Java, Spring Boot, and Maven. I chose Full Stack Development and AI because the most impactful digital products emerge at the intersection of clean engineering and intelligent automation. My goal is to engineer scalable, AI-integrated web applications that solve real-world problems — from concept to deployment.";

export const education = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Lovely Professional University",
    grade: "CGPA 8.34",
    icon: "",
  },
  {
    degree: "Intermediate (12th)",
    institution: "Touch Wood School Dehradun",
    grade: "80%",
    icon: "",
  },
  {
    degree: "Matriculation (10th)",
    institution: "Touch Wood School Dehradun",
    grade: "90%",
    icon: "",
  },
];

export const experience = [
  {
    title: "AI Lead",
    provider: "Aispire Pvt Ltd",
    period: "June 2026 – Present",
    badge: "Current Role",
    description: "Built the AI for Vyrix, a product of Aispire Pvt Ltd that gives design students a tailored research assistant. Its local AI helps students validate assumptions, spot gaps, and decide the next step in their projects.",
    skillsGained: ["Local AI", "AI Product Development", "Research Assistant"],
    link: "https://www.vyrix.in",
    linkLabel: "Visit Vyrix",
  },
];

export const training = [
  {
    title: "FLAMES '25 MERN with Gen AI",
    provider: "W3grads",
    period: "2025",
    role: "Trainee Developer",
    tasks: "Built full-stack MERN applications with Generative AI integration, streamlined Git workflows, and participated in daily SCRUMs.",
    description: "Addressed major development bottlenecks—skill gaps, AI inconsistencies, database lag, and deployment issues; streamlined workflows and optimized processes. Established strict Git workflows and daily SCRUMs to reduce collaboration hurdles.",
    skillsGained: ["MERN Stack", "Generative AI", "Git Workflows", "Agile/SCRUM", "Database Optimization"],
    link: "https://drive.google.com/file/d/1bG9__h0E66NP9uDl3CW-yi3yVSJ7oivL/view?usp=sharing",
    image: "/certs/flames-25.png"
  }
];

export const skills = {
  languages: ["JavaScript", "TypeScript", "Java", "Python", "C++"],
  frameworksLibraries: ["React", "Node.js", "Express", "Spring Boot", "OpenCV", "NumPy", "Pandas"],
  toolsPlatforms: ["Git", "GitHub", "MongoDB", "PostgreSQL", "Vercel", "VS Code"],
  osScripting: ["Linux", "Bash", "Windows"],
  // Keep old keys for backward compat with 3D orbital canvas
  frameworks: ["React", "Node.js", "Express", "Spring Boot"],
  libraries: ["OpenCV", "NumPy", "Pandas"],
  tools: ["Git", "GitHub", "Linux", "PostgreSQL"],
  soft: ["Leadership", "Critical Thinking", "Articulation", "Team Collaboration"],
};

export const softSkills = ["Articulation", "Organizer", "Critical Thinking", "Leadership"];

export const toolsPlatformsTable = [
  { category: "Languages", tools: "JavaScript, TypeScript, Java, Python, C++" },
  { category: "Frameworks & Libraries", tools: "React, Node.js, Express, Spring Boot, OpenCV, NumPy, Pandas" },
  { category: "Databases", tools: "MongoDB, PostgreSQL" },
  { category: "Tools & Platforms", tools: "Git, GitHub, Vercel, VS Code" },
  { category: "OS & Scripting", tools: "Linux, Bash, Windows" },
  { category: "Version Control", tools: "Git, GitHub" },
];

export const projects = [
  {
    id: "fintrackai",
    name: "FinTrackAI",
    tagline: "AI-Powered Financial Intelligence",
    description:
      "A full-stack financial analytics platform featuring automated expense tracking, CSV/PDF data pipelines, and AI-driven insights. It utilizes a classification pipeline with TF-IDF and Gemini Pro for intelligent expense categorization and real-time spending visualization.",
    features: [
      "AI-driven analytics via Google Gemini Pro with anti-hallucination guardrails",
      "Secure JWT & Google OAuth 2.0 authentication with bcrypt hashing",
      "Automated CSV/PDF ingestion pipelines with validation & preview summaries",
      "Expense categorization using hybrid rule-based & TF-IDF scoring",
      "Interactive dashcard interface for real-time spending & savings trends",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Scikit Learn", "Gemini Pro"],
    skillsDemonstrated: ["MERN Stack", "Gen AI Integration", "Secure Data Pipelines", "Applied Machine Learning"],
    image: "/projects/fintrackai.png",
    color: "#ff4d79",
    accentColor: "#990024",
    github: "https://github.com/ShivamRaj9188/FinTrackAI_Secure",
    live: "https://fin-track-ai-secure.vercel.app",
  },
  {
    id: "repmate",
    name: "RepMate",
    tagline: "AI-Powered Fitness Tracker",
    description:
      "A real-time computer vision fitness tracker that acts as your digital personal trainer. It counts reps and analyzes posture using only a webcam, achieves 96% rep detection, and improves workout precision by 60%, with a Python AI service streaming feedback over WebSockets.",
    features: [
      "Real-time AI tracking via MediaPipe with mathematical movement smoothing",
      "ML Form Classification (Random Forest) analyzing 5-frame moving windows",
      "Privacy-focused: frames are processed in memory and never stored",
      "Gamified consistency (streaks, badges, rep-speed) boosting retention by 58%",
      "Personalized 7-day diet generation based on body metrics and goals",
      "Curated video library and multi-exercise support seamlessly integrated",
    ],
    tech: ["React 19", "Spring Boot 3.4", "PostgreSQL", "Python 3.11", "FastAPI", "MediaPipe", "Scikit-Learn"],
    skillsDemonstrated: ["Computer Vision", "Machine Learning", "Privacy-Centric Architecture", "Gamification"],
    image: "/projects/repmate.png",
    color: "#ff80a0",
    accentColor: "#e2e8f0",
    github: "https://github.com/ShivamRaj9188/Repmate.git",
  },
  {
    id: "gym-management",
    name: "Gym Management System",
    tagline: "Enterprise Administration Platform",
    description:
      "A comprehensive, full-stack enterprise platform designed for gym administration and member lifecycle management utilizing a decoupled architecture.",
    features: [
      "JWT-driven RBAC authentication & security",
      "Operational Dashboard with real-time metrics",
      "Subscription, Attendance & Financial Tracking",
      "Automated Notifications & Data Export",
    ],
    tech: ["React 19", "Spring Boot 3", "PostgreSQL", "Java 17", "JWT"],
    skillsDemonstrated: ["Enterprise Architecture", "Authentication & Security", "Database Design", "Full Stack Java"],
    image: "/projects/gym.png",
    color: "#e2e8f0",
    accentColor: "#cc0030",
    github: "https://github.com/ShivamRaj9188/Gym-Management-System.git",
    live: "https://gym-management-system-blond.vercel.app",
  },
  {
    id: "campusgpt",
    name: "CampusGPT",
    tagline: "Private RAG Study Assistant",
    description:
      "A locally hosted academic assistant built on a Retrieval-Augmented Generation architecture. Students upload PDFs and chat with them through a small language model running on Ollama, so documents, embeddings, and chat history stay on their own hardware.",
    features: [
      "Semantic retrieval with pgvector and MMR re-ranking for relevant, varied context",
      "Local inference with Llama 3.2 3B and Nomic embeddings via Ollama, streamed over SSE",
      "6 smart study modes including 10-Mark Answer, Viva Prep, and Revision Blast",
      "Embedding analytics with K-Means clustering, PCA maps, and LOF anomaly detection",
      "JWT authentication, multi-session chat history, and study streaks",
    ],
    tech: ["Spring Boot 3", "React 18", "pgvector", "TypeScript", "PostgreSQL", "Ollama", "Docker"],
    skillsDemonstrated: ["RAG Architecture", "Vector Search", "Local LLM Integration", "Unsupervised Learning"],
    image: "/projects/campusgpt.png",
    color: "#ff1a53",
    accentColor: "#990024",
    github: "https://github.com/ShivamRaj9188/CampusGPT",
  },
];

export const certifications = [
  {
    name: "Build Generative AI Apps and Solutions with No-Code Tools",
    issuer: "Infosys",
    icon: "",
    image: "/certs/infosys-nocode.png",
    link: "https://drive.google.com/file/d/1KMxPWtJj-fUyzQjit_qterMQ9QdaQXyj/view?usp=sharing",
  },
  {
    name: "Master Generative AI and Generative AI Tools",
    issuer: "Infosys",
    icon: "",
    image: "/certs/infosys-genai.png",
    link: "https://drive.google.com/file/d/18n7fnL7vJnZ-cnGbqOSk1GUWzUnnjWb9/view",
  },
  {
    name: "The Bits and Bytes of Computer Networking",
    issuer: "Google",
    icon: "",
    image: "/certs/google-networking.png",
    link: "https://www.coursera.org/account/accomplishments/verify/00NLBLTA5IU1?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
  {
    name: "Computer Communications",
    issuer: "University of Colorado",
    icon: "",
    image: "/certs/uc-comm.png",
    link: "https://www.coursera.org/account/accomplishments/specialization/WOJRINRKWNMP?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=s12n",
  },
];
