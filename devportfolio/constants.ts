import { 
  Code2, 
  Database, 
  Server, 
  Layout, 
  Terminal, 
  Cpu,
  GitBranch,
  ShieldCheck
} from 'lucide-react';
import { Project, Certification, Contribution, SkillCategory, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contributions', href: '#opensource' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Backend & Distributed Systems',
    skills: [
      { name: 'System Architecture', icon: Layout },
      { name: 'High-Performance APIs', icon: Server },
      { name: 'Python & Go Ecosystems', icon: Code2 },
      { name: 'Concurrency & Async', icon: Cpu },
      { name: 'Microservices Patterns', icon: GitBranch },
    ]
  },
  {
    title: 'Data & Infrastructure',
    skills: [
      { name: 'Database Modeling & SQL', icon: Database },
      { name: 'Query Optimization', icon: Terminal },
      { name: 'Docker & Containers', icon: Server },
      { name: 'CI/CD Pipelines', icon: GitBranch },
      { name: 'Caching Strategies', icon: Cpu },
    ]
  },
  {
    title: 'Craftsmanship & Quality',
    skills: [
      { name: 'Clean Architecture', icon: Layout },
      { name: 'TDD & Automated Testing', icon: ShieldCheck },
      { name: 'Security Best Practices', icon: ShieldCheck },
      { name: 'Domain-Driven Design', icon: Code2 },
      { name: 'Code Review & Standards', icon: Terminal },
    ]
  }
];

export const CONTRIBUTIONS: Contribution[] = [
  {
    id: 1,
    project: 'Django Ninja',
    role: 'Open Source Contributor',
    description: 'Fixed critical flaws in the generation of partial schemas (PATCH) involving complex field inheritance.',
    impact: 'Resulted in more consistent, predictable API contracts compatible with static typing for thousands of developers using the framework.',
    link: '#'
  },
  {
    id: 2,
    project: 'AbacatePay Python SDK',
    role: 'Contributor & Refactorer',
    description: 'Addressed data modeling issues and client interface inconsistencies within the payment gateway integration SDK.',
    impact: 'Established better coding and architectural practices, leading to a clearer, more stable, and developer-friendly integration experience.',
    link: '#'
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    title: 'Python 3 Course: Basic to Advanced',
    issuer: 'Udemy',
    date: 'October 13, 2023',
    hours: 141,
    details: ['OOP', 'Django', 'Selenium', 'TDD', 'Design Patterns (GoF)', 'MySQL']
  },
  {
    id: 2,
    title: 'SQL Database Specialist',
    issuer: 'DIO',
    date: 'November 21, 2023',
    hours: 72,
    details: ['Entity-Relational Modeling', 'Advanced Querying', 'Transactions', 'Database Fundamentals']
  },
  {
    id: 3,
    title: 'Golang Web Development',
    issuer: 'Udemy',
    date: 'December 21, 2025',
    hours: 31,
    details: ['Web Architecture', 'Authentication', 'Docker', 'Security Certification', 'Scalable Systems']
  },
  {
    id: 4,
    title: 'JavaScript Developer',
    issuer: 'DIO',
    date: 'December 2, 2024',
    hours: 39,
    details: ['Async Programming', 'Promises', 'Prototypes', 'ES6+ Features']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'NexusStream Core',
    description: 'A high-performance scalable video streaming backend service written in Go. Implements concurrent chunk processing and adaptive bitrate streaming logic.',
    tags: ['Go', 'Fiber', 'Docker', 'Redis', 'Microservices'],
    imageUrl: 'https://picsum.photos/600/400?grayscale', 
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    id: 2,
    title: 'InventoryFlow SaaS',
    description: 'A robust inventory management system designed for SMEs. Features real-time stock tracking, automated reordering triggers, and comprehensive analytical dashboards.',
    tags: ['Python', 'Django', 'React', 'PostgreSQL', 'Celery'],
    imageUrl: 'https://picsum.photos/600/401?grayscale',
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    id: 3,
    title: 'SecureVault CLI',
    description: 'A terminal-based password manager focusing on local encryption and security best practices. Demonstrates deep understanding of cryptography and file handling.',
    tags: ['Python', 'Cryptography', 'Click', 'SQLite', 'Security'],
    imageUrl: 'https://picsum.photos/600/402?grayscale',
    githubUrl: '#'
  }
];