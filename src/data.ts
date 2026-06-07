import { PortfolioData } from "./types";

export const data: PortfolioData = {
  name: "Alex Byte",
  roles: ["Software Engineer", "AI Engineer", "System Architect"],
  status: "Available for new opportunities",
  email: "alex.byte@example.terminal",
  socials: {
    github: "github.com/alexbyte",
    linkedin: "linkedin.com/in/alexbyte",
    twitter: "twitter.com/alexbyte",
  },
  experience: [
    {
      id: "exp_1",
      company: "CyberDyne Systems",
      role: "Senior AI Engineer",
      duration: "2023 - Present",
      achievements: [
        "Architected scalable neural network infrastructure reducing inference latency by 40%.",
        "Lead a team of 5 engineers in developing an autonomous edge-processing module.",
        "Implemented secure, encrypted data pipelines for real-time model fine-tuning.",
      ],
    },
    {
      id: "exp_2",
      company: "Nexus Tech",
      role: "Full Stack Developer",
      duration: "2020 - 2023",
      achievements: [
        "Migrated legacy monolithic application to microservices using Node.js and Docker.",
        "Built dynamic, accessible UI components used by over 100k daily active users.",
        "Integrated extensive CI/CD pipelines decreasing deployment times by 65%.",
      ],
    },
  ],
  education: [
    {
      id: "edu_1",
      degree: "M.S. Computer Science",
      university: "Tech Institute of Grid",
      year: "2018 - 2020",
      achievements: [
        "Specialization in Artificial Intelligence and Distributed Systems.",
        "Published thesis on 'Efficient Routing in Mesh Networks'.",
      ],
    },
    {
      id: "edu_2",
      degree: "B.S. Software Engineering",
      university: "State University",
      year: "2014 - 2018",
      achievements: [
        "Graduated Summa Cum Laude.",
        "President of the Cybersecurity Club.",
      ],
    },
  ],
  projects: [
    {
      id: "proj_1",
      name: "project-alpha",
      description: "A distributed task runner designed for large scale parallel computing tasks.",
      techStack: ["Go", "React", "PostgreSQL", "Docker"],
      githubUrl: "https://github.com",
    },
    {
      id: "proj_2",
      name: "ai-assistant",
      description: "Contextual CLI-based AI assistant using advanced LLMs to automate local workflows.",
      techStack: ["Python", "TypeScript", "Gemini API"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      id: "proj_3",
      name: "portfolio-v3",
      description: "Terminal-inspired developer portfolio simulating a retro OS environment.",
      techStack: ["React", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
  ],
  certifications: [
    {
      id: "cert_1",
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
    },
    {
      id: "cert_2",
      name: "Certified Kubernetes Administrator",
      issuer: "Cloud Native Computing Foundation",
      date: "2022",
    },
  ],
  microlearning: [
    { id: "ml_1", course: "Advanced React Patterns", platform: "Frontend Masters", date: "2023" },
    { id: "ml_2", course: "Rust for Beginners", platform: "Udemy", date: "2023" },
    { id: "ml_3", course: "Prompt Engineering", platform: "Coursera", date: "2024" },
    { id: "ml_4", course: "Linux Privilege Escalation", platform: "TryHackMe", date: "2024" }
  ],
  skills: [
    {
      category: "Programming Languages",
      skills: [
        { name: "TypeScript", level: 95 },
        { name: "Python", level: 90 },
        { name: "Go", level: 80 },
        { name: "Rust", level: 65 },
      ],
    },
    {
      category: "Frameworks & Libraries",
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "Node.js / Express", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Framer Motion", level: 85 },
      ],
    },
    {
      category: "Infrastructure & Tools",
      skills: [
        { name: "Docker / Kubernetes", level: 85 },
        { name: "AWS / GCP", level: 80 },
        { name: "Git / CI/CD", level: 90 },
        { name: "Linux / Bash", level: 95 },
      ],
    },
  ],
};
