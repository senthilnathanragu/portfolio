// ------------------------------------------------------------------
//  All the content of the site lives here.
//  Edit this file to update your portfolio — no need to touch the components.
// ------------------------------------------------------------------
import type { Credential, Job, Profile, Project, SkillGroup, SocialLink } from './types';

export const profile: Profile = {
  name: 'Senthilnathan R',
  title: 'Full Stack Developer',
  tagline: 'I build Java & React applications and train the next generation of developers.',
  email: 'senthilnathanformal@gmail.com',
  resumeUrl: '/resume.pdf', // file lives in /public/resume.pdf
};

// Add more links here (GitHub, Instagram…). `icon` must be a key of Icons in Icons.tsx
export const socials: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/senthilnathanragupathi',
    icon: 'linkedin',
  },
  { label: 'Email', href: 'mailto:senthilnathanformal@gmail.com', icon: 'mail' },
  // { label: 'GitHub', href: 'https://github.com/your-username', icon: 'github' },
];

// Paragraphs for the About section. Wrap words in **double stars** to highlight them.
export const about: string[] = [
  "I'm a developer who enjoys two things equally: **building software** and **teaching people how to build it**. My work sits where clean backend engineering meets clear, practical explanation — whether that's designing a REST API or walking a classroom through object-oriented design.",
  "Currently, I'm a **Subject Matter Expert at HCL GUVI**, where I design training roadmaps, deliver technical programs for HCL-selected students, and run hackathons, coding assessments, and workshops end to end. Before that I was a **Full Stack Developer at Profit.co**, integrating AI-powered features into enterprise applications and building scalable backend services.",
  'Outside work, I share Java, career, and interview-prep content with a community of **3,500+ followers** across Instagram, LinkedIn, and Telegram, and keep shipping side projects in Spring Boot and React.',
];

export const experience: Job[] = [
  {
    period: 'Jan 2026 — Present',
    role: 'Subject Matter Expert',
    company: 'HCL GUVI',
    url: 'https://www.guvi.in/',
    description:
      'Collaborate with multiple teams to deliver structured technical training programs for HCL-selected students. Prepare execution plans, training roadmaps, and session structures for large-scale learning programs, and conduct and evaluate hackathons, coding assessments, and technical workshops end to end.',
    tags: ['Java', 'DSA', 'Curriculum Design', 'Hackathons', 'Program Coordination'],
  },
  {
    period: 'Jul — Dec 2025',
    role: 'Technical Trainer',
    company: 'Freelance',
    description:
      'Conducted hands-on training sessions in Java and Python, delivered structured curricula on OOP and problem-solving, mentored students for coding interviews and DSA, and designed real-world coding exercises and projects.',
    tags: ['Java', 'Python', 'OOP', 'DSA', 'Mentoring'],
  },
  {
    period: 'Jun 2024 — Jun 2025',
    role: 'Full Stack Developer',
    company: 'Profit.co',
    url: 'https://www.profit.co/',
    description:
      'Developed and optimized AI prompts for better model responses, integrated AI-powered features into enterprise applications, and designed scalable backend architectures while working closely with cross-functional teams to ship user-centric AI solutions.',
    tags: ['Java', 'Spring', 'React', 'SQL', 'AI Integration', 'Prompt Engineering'],
  },
];

export const projects: Project[] = [
  {
    title: 'Task Management Application',
    description:
      'A team-based task management system with RESTful APIs and optimized SQL queries. Built for teams to plan, assign, and track work — with a commercial launch planned.',
    tags: ['Java', 'Spring Boot', 'React', 'SQL'],
    status: 'In progress',
    // url: 'https://…',
  },
  {
    title: 'Automated Comment-to-DM Responder',
    description:
      'Automatically replies to specific Instagram post and reel comments by sending a direct message. A Core Java backend processes comments and triggers DMs, with MongoDB storing users, rules, and conversation history.',
    tags: ['Core Java', 'Instagram API', 'MongoDB'],
    status: 'In development',
  },
];

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['Java', 'Python', 'SQL', 'C++'] },
  { group: 'Frameworks', items: ['React.js', 'Spring Framework', 'Spring Boot', 'J2EE'] },
  { group: 'Tools', items: ['Git', 'Adobe Audition'] },
  {
    group: 'Also',
    items: ['AI Integration', 'Prompt Engineering', 'OKR Management', 'Technical Training', 'Public Speaking'],
  },
];

export const credentials: Credential[] = [
  {
    period: '2020 — 2024',
    title: 'B.E. Computer Science',
    org: 'K Ramakrishnan College of Engineering',
    note: 'CGPA 8.2',
  },
  { period: 'Certification', title: 'Azure Fundamentals', org: 'Microsoft Certified' },
  { period: 'Certification', title: 'Java Fundamentals', org: 'Oracle Academy' },
];
