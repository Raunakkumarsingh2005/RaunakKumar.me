import {
  SiGithub,
  SiLinkedin,
  SiGit,
  SiReact,
  SiX,
  SiSpring,
  SiDocker,
  SiKubernetes,
  SiPostgresql,
  SiMysql,
  SiApachekafka,
  SiElasticsearch,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

// =================================================================================
// 1. TYPES & INTERFACES
// =================================================================================

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  description: string;
  logo: string;
  certificateUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  logo: string;
}

export interface ProjectItem {
  name: string;
  tagline: string;
  url: string;
  repo?: string;
  image: string;
}

// =================================================================================
// 2. PERSONAL DETAILS & LINKS
// =================================================================================

export const BANNER_IMAGE = "/banner-image.jpeg";

// External Links
export const RESUME_URL = "https://drive.google.com/file/d/1wur8c7fqTK_16ZLQOV1cJ9vOjUbTTn7g/view?usp=sharing";
export const DISCORD_LINK = "https://discord.gg/zStkbGkH";
export const CAL_URL = "https://cal.com/raunak-kumar-singh-7xmc9m/15min";
export const FIVERR_URL = "";

// =================================================================================
// 3. SOCIAL MEDIA
// =================================================================================

export const SOCIALS = [
  { 
    platform: "linkedin", 
    url: "https://www.linkedin.com/in/raunak-kumar-singh-729343280/", 
    icon: SiLinkedin, 
    color: "#0A66C2" 
  },
  { 
    platform: "github", 
    url: "https://github.com/Raunakkumarsingh2005", 
    icon: SiGithub, 
    color: "#ffffff" 
  },
  { 
    platform: "x", 
    url: "https://x.com/RaunakKumar_27", 
    icon: SiX, 
    color: "#ffffff" 
  },
  { 
    platform: "leetcode", 
    url: "https://leetcode.com/u/Raunak2005/", 
    icon: SiLeetcode, 
    color: "#FFA116" 
  },
];

// =================================================================================
// 4. TECH STACK
// =================================================================================

export const STACK = [
  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "Spring Boot", icon: SiSpring, color: "#6DB33F" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Kafka", icon: SiApachekafka, color: "#231F20" },
  { name: "Elasticsearch", icon: SiElasticsearch, color: "#005571" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Git", icon: SiGit, color: "#F05032" },
];

// =================================================================================
// 5. EXPERIENCE
// =================================================================================

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Udemy",
    role: "Certified Developer",
    date: "2025",
    description: "Master Microservices with Spring Boot, Docker, Kubernetes",
    logo: "/images/companies/Udemy logo.png",
    certificateUrl: "https://www.udemy.com/certificate/UC-ff3cba20-e7ca-49c0-bd32-691adb4ba205/",
  },
  {
    company: "Udemy",
    role: "Certified Developer",
    date: "2025",
    description: "Master Spring 6, Spring Boot 3, REST, JPA, Hibernate",
    logo: "/images/companies/Udemy logo.png",
    certificateUrl: "https://www.udemy.com/certificate/UC-b7fda261-e050-4d24-b4c2-516bdeb219ea/",
  },
  {
    company: "Udemy",
    role: "Certified Developer",
    date: "2025",
    description: "Java Masterclass 2025",
    logo: "/images/companies/Udemy logo.png",
    certificateUrl: "https://www.udemy.com/certificate/UC-19234967-66b0-49a7-a088-74fb5d14e222/",
  },
];

// =================================================================================
// 6. EDUCATION
// =================================================================================

export const EDUCATION: EducationItem[] = [
  {
    institution: "Dronacharya College of Engineering",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "2023 - 2027",
    logo: "/images/education/dce-logo.jpg",
  },
];

// =================================================================================
// 7. PROJECTS
// =================================================================================

export const PROJECTS: ProjectItem[] = [
  {
    name: "Nudge",
    tagline: "AI-powered meeting intelligence platform built using Spring AI.",
    url: "https://nudge.raunakkumar.me",
    repo: "https://github.com/Raunakkumarsingh2005/nudge",
    image: "/images/projects/Nudge cover.png",
  },
  {
    name: "FinFlow",
    tagline: "Cloud-native microservices banking system with Kafka, Keycloak & Kubernetes.",
    url: "https://www.postman.com/flight-explorer-96510814/workspace/portfolio/collection/37965721-f7b4d086-f10e-4b14-a874-ba3d0af5465d?action=share&source=copy-link&creator=37965721",
    repo: "https://github.com/Raunakkumarsingh2005/Eazybank-microservice-app",
    image: "/images/projects/finflow-cover.png",
  },
  {
    name: "SmartBills",
    tagline: "AI-powered bill management with OCR, Elasticsearch & cloud storage.",
    url: "https://smartbills.raunakkumar.me/",
    repo: "https://github.com/Raunakkumarsingh2005/SmartBills",
    image: "/images/projects/smartbills-cover.png",
  },
  {
    name: "SecureNotes",
    tagline: "Secure note-taking app with OAuth2, JWT, MFA & React frontend.",
    url: "https://www.postman.com/flight-explorer-96510814/workspace/portfolio/collection/37965721-c4388766-3ce6-42f2-959b-7fd8aa616714?action=share&creator=37965721",
    repo: "https://github.com/Raunakkumarsingh2005/Secure-Notes",
    image: "/images/projects/securenotes-cover.png",
  },
];
