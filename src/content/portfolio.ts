export const profile = {
  name: 'Jesella Fermo',
  firstName: 'Jesella',
  initials: 'JF',
  role: 'AI Engineer & Full-Stack Developer',
  tagline:
    'I build intelligent systems and precise web experiences — from fine-tuned transformers to production web apps.',
  credential: 'BS Computer Science · University of the Philippines Los Baños · Class of 2026',
  email: 'jesella.fermo@gmail.com',
  phone: '09957105486',
  location: 'Las Piñas, NCR, Philippines',
  resumeUrl: '/resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
  ],
}

export const navLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export interface Project {
  title: string
  summary: string
  tags: string[]
  links: { label: string; href: string; external?: boolean }[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'NLP Text Classification Research',
    summary:
      'Fine-tuned DistilBERT on 78,916 social media posts, beating a BERT-base baseline at 90.67% accuracy (p < 0.001). Shipped an end-to-end pipeline — preprocessing, training, FastAPI inference — with SHAP token-level explanations.',
    tags: ['PyTorch', 'Transformers', 'FastAPI', 'SHAP'],
    links: [{ label: 'GitHub', href: 'https://github.com/jbfermo/ScoutKat', external: true }],
    featured: true,
  },
  {
    title: 'ARTEMIS Alumni Website',
    summary:
      'Full-stack alumni platform for scholarships, events, and job posts — React frontend with a Node.js/Express API and MariaDB backend.',
    tags: ['React', 'Node.js', 'Express', 'MariaDB'],
    links: [{ label: 'GitHub', href: 'https://github.com/', external: true }],
  },
  {
    title: 'Elbi Donation Management System',
    summary:
      'Donor-facing UI with real-time Firebase Firestore CRUD — donation drives, live updates, and accessible, usable screens.',
    tags: ['React', 'Firebase', 'Firestore'],
    links: [{ label: 'GitHub', href: 'https://github.com/', external: true }],
  },
  {
    title: 'Food Establishment Review System',
    summary:
      'Team-built review platform with a normalized MariaDB backend powering search, filtering, and rating aggregation across REST APIs.',
    tags: ['JavaScript', 'MariaDB', 'REST APIs'],
    links: [{ label: 'GitHub', href: 'https://github.com/jbfermo/cmsc-127-project', external: true }],
  },
  {
    title: 'Alay-ay E-commerce Website',
    summary:
      'Designed the Figma prototypes and built the admin dashboard, product listing, order fulfillment, and sales report pages.',
    tags: ['React', 'CSS', 'Figma'],
    links: [{ label: 'GitHub', href: 'https://github.com/jbfermo/Alay-Ay-Ecommerce-Website', external: true }],
  },
]

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  highlights: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Research Assistant',
    company: 'Systems Research Group, UPLB',
    period: ' Feb 2026 – May 2026',
    location: 'Los Baños',
    highlights: [
      'Streamlined research group data operations, cutting deliverable turnaround by an estimated 15%.',
      'Implemented data organization practices for faster access to critical research data.',
    ],
  },
  {
    role: 'IT Systems Management Intern',
    company: 'Bangko Sentral ng Pilipinas',
    period: 'Jun 2025 – July 2025',
    location: 'Manila',
    highlights: [
      'Designed interactive UI/UX prototypes for the Currency Management System redesign.',
      'Documented 35+ backend Java/Spring Boot APIs with GraphQL gateway integration.',
      'Mapped API data across Oracle and IBM DB2 schemas with DBeaver for seamless integration.',
    ],
  },
  {
    role: 'Work Intern',
    company: 'CBRE Global Workplace Solutions',
    period: 'Nov 2019',
    location: 'Makati',
    highlights: [
      'Led a three-person team automating department tasks, improving workflow efficiency.',
      'Handled datasets up to 50GB using Excel and SQL for improved research data accuracy.',
    ],
  },
]

export interface AwardItem {
  title: string
  detail: string
  period: string
  tags: string[]
}

export const awards: AwardItem[] = [
  {
    title: 'CMSC 191 Cybersecurity CTF — 2nd Place',
    detail:
      'Exploited stack buffer overflows with ASLR bypass, chained web vulnerabilities into shell access, and solved crypto and password-cracking challenges.',
    period: '2025 – 2026',
    tags: ['Binary Exploitation', 'Web Security', 'Cryptography'],
  },
]

export interface SkillGroup {
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'SQL', 'Flutter', 'R', 'HTML/CSS'],
  },
  {
    title: 'ML & Backend',
    skills: ['PyTorch', 'Transformers', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'Docker', 'MariaDB', 'Firebase'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'DBeaver', 'Oracle', 'IBM DB2', 'Figma', 'VS Code'],
  },
]

export const highlights = ['Fine-tuned LLMs', 'Full-stack Web', 'Penetration Testing']
