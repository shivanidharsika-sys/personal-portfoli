
import React from 'react';
import { EducationEntry, Skill, Project, HackathonEntry } from './types';

export const PERSONAL_INFO = {
  name: "Shivani",
  title: "Shivani",
  tagline: "",
  about: "Motivated first-year B.Tech CSEBS (Computer Science and Engineering and Business) student at Sri Manakula Vinayagar Engineering College, seeking an internship opportunity to gain practical knowledge and improve technical and professional skills.",
  email: "shivanidharsika@gmail.com",
  phone: "9943529287",
  location: "Puducherry, India",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};

export const EDUCATION: EducationEntry[] = [
  {
    id: '1',
    institution: "Sri Manakula Vinayagar Engineering College",
    degree: "B.Tech in Computer Science and Engineering and Business Systems",
    period: "2025 - 2029",
    description: "First-year student focusing on foundational computer science concepts and business integration."
  },
  {
    id: '2',
    institution: "Cauvery Public School",
    degree: "Higher Secondary Schooling",
    period: "2024 - 2025",
    description: "Successfully completed higher secondary education with a focus on Core Sciences and Mathematics."
  }
];

export const SKILLS: Skill[] = [
  { name: "C / C++", level: 75, category: 'Frontend' }, // Using categories loosely based on current schema
  { name: "Python", level: 70, category: 'Backend' },
  { name: "HTML / CSS", level: 85, category: 'Frontend' },
  { name: "Problem Solving", level: 80, category: 'Tools' },
  { name: "Public Speaking", level: 85, category: 'Tools' }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: "Student Portfolio",
    description: "A modern responsive portfolio built to showcase academic achievements and technical skills.",
    tags: ["HTML", "CSS", "Tailwind"],
    image: "https://picsum.photos/seed/portfolio/600/400",
    githubUrl: "#",
    liveUrl: "#"
  }
];

export const HACKATHONS: HackathonEntry[] = [
  {
    id: 'h1',
    name: "College Induction Hack",
    award: "Participant",
    description: "Collaborated with peers to brainstorm innovative solutions for campus sustainability.",
    year: "2024"
  }
];
