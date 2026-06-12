export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  achievements: string[];
}

export interface Education {
  id: string;
  degree: string;
  university: string;
  year: string;
  achievements: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

export interface Microlearning {
  id: string;
  course: string;
  platform: string;
  date: string;
  link?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[]; /* level out of 100 */
}

export interface PortfolioData {
  name: string;
  roles: string[];
  status: string;
  email: string;
  resume: string;
  bio: string;
  socials: Record<string, string>;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  microlearning: Microlearning[];
  skills: SkillCategory[];
}
