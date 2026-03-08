import type { Project, ExperienceItem } from "../types";

export const skills: string[] = [
  "React",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MySQL",
  "MongoDB",
  "REST APIs",
  "Git & GitHub",
];

export const projects: Project[] = [
  {
    title: "Telemedicine Web App",
    description:
      "A healthcare web application for online consultations, appointments, and prescription workflows.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MySQL"],
  },
  {
    title: "AussieConnect",
    description:
      "A platform concept designed to support international students and service providers in Australia.",
    tech: ["React", "UI/UX", "Research"],
  },
  {
    title: "PTE Excellence Landing Page",
    description:
      "A modern landing page with hero section, testimonials, and pricing cards.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Master of Information Technology",
    period: "CQUniversity, Sydney",
    details:
      "Focused on software development, frontend technologies, APIs, and full-stack project work.",
  },
  {
    role: "IT Internship",
    period: "Sebiz Finishing School",
    details:
      "Worked with Angular, JavaScript, HTML, CSS, and responsive web design.",
  },
  {
    role: "Professional Year Program",
    period: "QIBA, Australia",
    details:
      "Developed communication, teamwork, and workplace-readiness skills.",
  },
];