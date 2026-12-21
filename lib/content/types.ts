export type Html = string;

export interface Task {
  meta: {
    taskId: string;
    title: string;
    slug: string;
    category: string;
    tags: string[];
    role: string;
    oneLineSummary: string;
    status: "draft" | "published";
    featured: boolean;
    // home-page order among featured tasks (lower first); a plain `featured: true` sorts last
    featuredRank: number;
    impact?: string;
    organization?: string;
    confidential: boolean;
    links: { label: string; url: string }[];
    cover?: string;
    gallery: { src: string; alt: string; caption?: string }[];
  };
  sections: {
    overview: Html | null;
    problem: Html | null;
    objectives: string[] | null;
    approach: { html: Html; phases: string[] } | null;
    tools: string[] | null;
    challenges: { challenge: string; mitigation: string }[] | null;
    outcomes: { deliverables: string[]; value: string[] } | null;
    skills: string[] | null;
    highlights: string[] | null;
    summary: { text: string; html: Html } | null;
  };
}

export interface Profile {
  name: string;
  title: string;
  headline: string;
  tagline: string;
  years: string;
  location: string;
  email: string;
  links: { label: string; url: string }[];
  stack: string[];
  role: string;
  company: string;
  period: string;
  focus: { name: string; text: string }[];
  groups: { name: string; items: { lead: string; text: string }[] }[];
  core: { name: string; proof: string }[];
  skills: { area: string; items: string[] }[];
  education: { school: string; degree: string; period: string }[];
  achievements?: { title: string; issuer: string; period: string; text: string }[];
  languages: { name: string; level: string }[];
  summary: string;
}

export interface Ranked {
  name: string;
  tasks: Task[];
}
