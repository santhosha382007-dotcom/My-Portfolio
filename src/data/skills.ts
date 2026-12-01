export type SkillCategoryId =
  | 'programming'
  | 'web'
  | 'databases'
  | 'cybersecurity'
  | 'tools';

export interface SkillItem {
  name: string;
  note: string;
  learning?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  code: string;
  summary: string;
  skills: SkillItem[];
}

// Technical skills grouped into 5 focused categories without fabricated percentages.
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    code: 'CORE // 01',
    summary: 'Languages used across coursework, problem solving, and projects.',
    skills: [
      { name: 'Python', note: 'Scripting, problem solving, and automation logic' },
      { name: 'JavaScript', note: 'Interactive web UI and Node.js applications' },
      { name: 'C', note: 'Core programming fundamentals and embedded logic' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    code: 'WEB // 02',
    summary: 'Frontend and backend technologies used in web projects and internships.',
    skills: [
      { name: 'HTML & CSS', note: 'Semantic markup, responsive layouts, accessibility' },
      { name: 'React', note: 'Component-based interfaces and interactive state' },
      { name: 'Node.js', note: 'Server-side JavaScript runtime and API services' },
      { name: 'Express.js', note: 'REST routes, middleware, and backend structure', learning: true },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    code: 'DATA // 03',
    summary: 'Relational and document databases used in academic and project builds.',
    skills: [
      { name: 'MySQL', note: 'Relational tables, schema design, and SQL queries' },
      { name: 'MongoDB', note: 'Document modeling for Node.js web apps', learning: true },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity / Networking',
    code: 'SEC // 04',
    summary: 'Core focus of my undergraduate specialization and lab practice.',
    skills: [
      { name: 'Computer Networking', note: 'OSI/TCP-IP models, protocols, and packet flow' },
      { name: 'Network Security Fundamentals', note: 'Defense basics, firewalls, and safe defaults', learning: true },
      { name: 'Kali Linux', note: 'Lab exploration and security tooling basics', learning: true },
      { name: 'Phishing & Threat Awareness', note: 'Recognizing social engineering patterns' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    code: 'OPS // 05',
    summary: 'Development, version control, CMS, and testing tools used regularly.',
    skills: [
      { name: 'VS Code', note: 'Primary code editing and debugging workspace' },
      { name: 'Git & GitHub', note: 'Version control, branching, and project hosting' },
      { name: 'Postman', note: 'Testing and inspecting REST API requests' },
      { name: 'Linux', note: 'Command-line navigation and shell workflows' },
      { name: 'WordPress', note: 'Theme/plugin setup, content updates, and site maintenance' },
    ],
  },
];
