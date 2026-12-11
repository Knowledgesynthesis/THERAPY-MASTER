// Content model. Every clinical number in /content carries a source id (see sources.ts).

export type SourceId = string;

export interface Source {
  id: SourceId;
  label: string;
  year: number;
  url: string;
  /** what was checked and how */
  note?: string;
}

export interface Drug {
  name: string;
  cls: string;
  /** start → target, as plain text */
  dose: string;
  /** what to check and when */
  monitor?: string;
  /** hard stops / cautions */
  avoid?: string;
  /** one-line reason it is used */
  why?: string;
  src: SourceId[];
}

export interface Rung {
  id: string;
  title: string;
  /** when to climb onto this rung */
  when: string;
  /** what to do on this rung */
  action: string;
  drugs?: string[]; // names that match Drug.name
  tone: 'base' | 'core' | 'add' | 'special' | 'urgent';
}

export interface MonitorItem {
  when: string; // e.g. "1–2 wk"
  dayOffset: number; // for the timeline position (days from start)
  what: string;
  why: string;
  src?: SourceId[];
}

export interface Question {
  id: string;
  topic: string;
  stem: string;
  choices: string[];
  answer: number;
  why: string;
  src: SourceId[];
}

export interface Pearl {
  text: string;
  src?: SourceId[];
}

export interface Topic {
  id: string;
  name: string;
  short: string;
  group: 'Cardiometabolic' | 'Lungs' | 'Kidney' | 'Endocrine & Bone';
  hue: number; // HSL hue for the topic's color
  icon: string; // lucide icon name (resolved in ui/TopicIcon)
  oneLiner: string;
  /** the 3 ideas that carry the topic */
  bigIdeas: string[];
  ladder: Rung[];
  drugs: Drug[];
  monitoring: MonitorItem[];
  admit: string[];
  pitfalls: Pearl[];
  sim?: string; // simulator key
  simTitle?: string;
  src: SourceId[];
  updated: string; // what is new vs older teaching
}

export interface CaseChoice {
  text: string;
  correct: boolean;
  feedback: string;
}

export interface CaseStep {
  prompt: string;
  data?: { label: string; value: string; flag?: 'high' | 'low' | 'ok' }[];
  choices: CaseChoice[];
}

export interface CaseFile {
  id: string;
  topic: string;
  title: string;
  patient: string;
  steps: CaseStep[];
  takeaway: string;
  src: SourceId[];
}
