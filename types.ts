
export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'Backend' | 'AI/ML' | 'Tools';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface HackathonEntry {
  id: string;
  name: string;
  award: string;
  description: string;
  year: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
