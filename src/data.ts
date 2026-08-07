import { PortfolioData } from "./types";

export const data: PortfolioData = {
  name: "Vishal T Shekha",
  roles: ["Aspiring DevOps[MLOps] Engineer"],
  status: "Available for new opportunities",
  email: "vishal.tshekha@gmail.com",
  resume: "https://drive.google.com/file/d/1ZgvCIPo4Ey3Rx-bx0Wk6ORtS_FMqmvQc/view?usp=sharing",
  bio: "Computer Science undergrad specializing in AI/ML, with hands-on experience in full-stack engineering, DevOps pipelines, and machine learning systems",
  socials: {
    github: "https://github.com/vishalshekha",
    linkedin: "https://linkedin.com/in/vishal-shekha/",
    mail: "mailto:vishal.tshekha@gmail.com",
  },
  experience: [
    {
      id: "exp_1",
      company: "Dautom",
      role: "Product Delivery",
      duration: "Jan 2025 – Aug 2025",
      achievements: [
        "Developed a comprehensive talent matching platform, replacing manual Excel processes with an automated solution featuring visual dashboards and role-based access for 3 user tiers.",
        "Architected full-stack web application using Next.js, Material-UI, Node.js, and PostgreSQL with AWS S3 integration.",
      ],
    },
  ],
  education: [
    {
      id: "edu_1",
      degree: "B.Tech Computer Science and Engineering (AI & ML)",
      university: "Vellore Institute of Technology, Chennai",
      year: "2023 – 2027 (Expected)",
      achievements: [
        "CGPA: 8.64 / 10.0",
        "Relevant Coursework: Data Structures and Algorithms, OOP, DBMS, Computer Networks, Operating Systems.",
      ],
    },
  ],
  projects: [
    {
      id: "proj_1",
      name: "todo-app-cicd",
      description:
        "Containerized task management platform with a complete software development lifecycle — Spring Boot backend with 95% code coverage across 25+ JUnit tests, Docker containerization, Jenkins CI/CD pipeline, and Git version control.",
      techStack: ["Java", "Spring Boot", "Docker", "Jenkins", "Git"],
      githubUrl: "https://github.com/vishalshekha",
    },
    {
      id: "proj_2",
      name: "traffic-management-system",
      description:
        "Intelligent computer vision–aided traffic light scheduling system that dynamically optimizes signal timings based on real-time vehicle density using YOLOv5s object detection on live camera feeds.",
      techStack: ["Python", "YOLOv5s", "Computer Vision", "OpenCV"],
      githubUrl: "https://github.com/vishalshekha",
    },
  ],
  certifications: [
    {
      id: "cert_1",
      name: "DevOps Engineering and Agile Methodologies",
      issuer: "IBM",
      date: "2024",
    },
    {
      id: "cert_2",
      name: "Machine Learning and Cloud Computing",
      issuer: "Corizo",
      date: "2024",
    },
  ],
microlearning: [
  {
    id: "ml_1",
    course: "Docker Essentials: A Developer Introduction",
    platform: "CO0101EN, provided by IBM",
    date: "2025",
    link: "https://courses.cognitiveclass.ai/certificates/2b361906f8654b879f5977878dcf3c5c"
  },
  {
    id: "ml_2",
    course: "Introduction to Containers, Kubernetes, and OpenShift",
    platform: "CC0201EN, provided by IBM",
    date: "2025",
    link: "https://courses.cognitiveclass.ai/certificates/9cc4d09c2c5640e2928f7d00adba1395"
  },
  {
    id: "ml_3",
    course: "AI Skills Fest 2026",
    platform: "Issued by Microsoft",
    date: "2026",
    link: "https://www.credly.com/badges/f38beb08-fb7a-4022-9b22-8e2202fcd41f"
  },
  {
    id: "ml_4",
    course: "GIT",
    platform: "simplilearn",
    date: "2024",
    link: "https://simpli-web.app.link/e/XYeByMXlp5b"
  },
],
  skills: [
    {
      category: "Programming Languages",
      skills: [
        { name: "Python", level: 85 },
        { name: "JavaScript (ES6+)", level: 60 },
        { name: "Java", level: 75 },
        { name: "C/C++", level: 70 },
      ],
    },
    {
      category: "Frameworks & Libraries",
      skills: [
        { name: "Next.js", level: 80 },
        { name: "Node.js", level: 75 },
        { name: "Spring Boot", level: 70 },
        { name: "Material-UI", level: 70 },
      ],
    },
    {
      category: "Databases",
      skills: [
        { name: "PostgreSQL", level: 75 },
        { name: "MySQL", level: 70 },
        { name: "MongoDB", level: 65 },
      ],
    },
    {
      category: "DevOps Tools",
      skills: [
        { name: "Docker", level: 80 },
        { name: "AWS", level: 70 },
        { name: "Jenkins / CI/CD", level: 75 },
        { name: "Git / GitHub", level: 85 },
      ],
    },
    {
      category: "AI / ML",
      skills: [
        { name: "Prompt Engineering", level: 80 },
        { name: "NLP", level: 65 },
        { name: "CNNs / YOLOv5s", level: 70 },
      ],
    },
  ],
};