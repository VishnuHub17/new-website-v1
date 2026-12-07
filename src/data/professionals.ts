export interface ProfessionalSample {
  id: string;
  initial: string;
  role: string;
  status: string;
  avatarColor: string;
  roadmapId: string;
  isSample: true;
}

export interface CommunityQuestionSample {
  id: string;
  question: string;
  repliesCount: number;
  roadmapLabel: string;
  isSample: true;
}

export interface UpdateEntry {
  id: string;
  monthGroup: string;
  monthShort: string;
  title: string;
  summary: string;
  gradient: string;
  href: string;
}

export interface IdeaItem {
  id: string;
  title: string;
  description: string;
  status: 'Open' | 'Planned' | 'Shipped';
  votes: number | null;
}

export const PROFESSIONALS: ProfessionalSample[] = [
  {
    id: 'prof-1',
    initial: 'A',
    role: 'AI engineer',
    status: 'Working professional',
    avatarColor: '#2F6BFF',
    roadmapId: 'ai-engineer',
    isSample: true,
  },
  {
    id: 'prof-2',
    initial: 'B',
    role: 'Data engineer',
    status: 'Working professional',
    avatarColor: '#16A34A',
    roadmapId: 'ai-engineer',
    isSample: true,
  },
  {
    id: 'prof-3',
    initial: 'C',
    role: 'Solutions engineer',
    status: 'Working professional',
    avatarColor: '#F97316',
    roadmapId: 'forward-deployed-engineer',
    isSample: true,
  },
];

export const COMMUNITY_QUESTIONS: CommunityQuestionSample[] = [
  {
    id: 'q-1',
    question: 'How do I choose my first project?',
    repliesCount: 3,
    roadmapLabel: 'AI Engineer',
    isSample: true,
  },
  {
    id: 'q-2',
    question: 'What should I learn after Python?',
    repliesCount: 5,
    roadmapLabel: 'AI Engineer',
    isSample: true,
  },
];

export const UPDATES: UpdateEntry[] = [
  {
    id: 'upd-1',
    monthGroup: 'DECEMBER 2026',
    monthShort: 'DEC',
    title: 'AI Engineer is open',
    summary: 'Six modules and 48 lessons, with free previews in every module.',
    gradient: 'linear-gradient(135deg, #2F6BFF, #6C9BFF)',
    href: '/roadmaps/ai-engineer',
  },
  {
    id: 'upd-2',
    monthGroup: 'DECEMBER 2026',
    monthShort: 'DEC',
    title: 'Community and messages',
    summary: 'Feed, people, requests and chat, scoped to your roadmap.',
    gradient: 'linear-gradient(135deg, #5B4BF0, #8A7DFF)',
    href: '/community',
  },
  {
    id: 'upd-3',
    monthGroup: 'DECEMBER 2026',
    monthShort: 'DEC',
    title: 'Billing and annual plan',
    summary: 'Plans, checkout, invoices and manage plan.',
    gradient: 'linear-gradient(135deg, #F97316, #FFB067)',
    href: '/pricing',
  },
];

export const IDEAS: IdeaItem[] = [
  {
    id: 'idea-1',
    title: 'More hands-on tool guides',
    description: 'Questions grouped by company, with worked answers.',
    status: 'Planned',
    votes: null,
  },
  {
    id: 'idea-2',
    title: 'Dark mode on the website',
    description: 'Match the app theme.',
    status: 'Open',
    votes: null,
  },
  {
    id: 'idea-3',
    title: 'Certificate after each module',
    description: 'Share on LinkedIn.',
    status: 'Open',
    votes: null,
  },
];
