export type IconName = 'linkedin' | 'mail' | 'github' | 'arrow';

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  email: string;
  resumeUrl: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}

export interface Job {
  period: string;
  role: string;
  company: string;
  url?: string;
  description: string;
  tags: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  status?: string;
  url?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Credential {
  period: string;
  title: string;
  org: string;
  note?: string;
}

export interface NavSection {
  id: string;
  label: string;
}
