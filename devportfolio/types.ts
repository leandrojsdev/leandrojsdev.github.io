import { LucideIcon } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  hours: number;
  details: string[];
}

export interface Contribution {
  id: number;
  project: string;
  role: string;
  description: string;
  impact: string;
  link: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    icon?: LucideIcon;
  }[];
}