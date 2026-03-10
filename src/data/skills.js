// src/data/skills.js

import { FaReact, FaNodeJs, FaGitAlt, FaJava, FaHtml5, FaCss3Alt } from 'react-icons/fa'
import { SiTailwindcss, SiJavascript, SiMongodb, SiGithub, SiExpress, SiC } from 'react-icons/si'
import { FaGithub } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
import { IoLogoGithub } from "react-icons/io";

const skills = [
  {
    id: 1,
    name: 'HTML',
    icon: FaHtml5,
    color: '#E34F26',
    description: 'Structuring web pages with semantic and accessible markup.',
    category: 'Frontend'
  },
  {
    id: 2,
    name: 'CSS',
    icon: FaCss3Alt,
    color: '#1572B6',
    description: 'Styling and layouting web pages with modern CSS techniques.',
    category: 'Frontend'
  },
  {
    id: 3,
    name: 'JavaScript',
    icon: SiJavascript,
    color: '#F7DF1E',
    description: 'Core language for logic, DOM manipulation and async operations.',
    category: 'Frontend'
  },
  {
    id: 4,
    name: 'React',
    icon: FaReact,
    color: '#61DAFB',
    description: 'Building dynamic UIs with components, hooks and state management.',
    category: 'Frontend'
  },
  {
    id: 5,
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    color: '#06B6D4',
    description: 'Utility-first CSS for building clean, responsive layouts fast.',
    category: 'Frontend'
  },
  {
    id: 6,
    name: 'Node.js',
    icon: FaNodeJs,
    color: '#339933',
    description: 'Server-side JavaScript for building fast backend services.',
    category: 'Backend'
  },
  {
    id: 7,
    name: 'Express',
    icon: SiExpress,
    color: '#ffffff',
    description: 'Minimal Node framework for building REST APIs quickly.',
    category: 'Backend'
  },
  {
    id: 8,
    name: 'MongoDB',
    icon: SiMongodb,
    color: '#47A248',
    description: 'NoSQL database for flexible, document-based data storage.',
    category: 'Backend'
  },
  {
    id: 9,
    name: 'Git',
    icon: FaGitAlt,
    color: '#F05032',
    description: 'Version control for tracking changes and managing code history.',
    category: 'Tools'
  },
  {
    id: 10,
    name: 'GitHub',
    icon: BsGithub,
    color: '#ffffff',
    description: 'Remote repository hosting and collaboration platform.',
    category: 'Tools'
  },
  {
    id: 11,
    name: 'Java',
    icon: FaJava,
    color: '#007396',
    description: 'Object-oriented programming for backend logic and DSA practice.',
    category: 'Languages'
  },
  {
    id: 12,
    name: 'C',
    icon: SiC,
    color: '#A8B9CC',
    description: 'Low-level programming language, foundation of computer science.',
    category: 'Languages'
  },
]

export default skills