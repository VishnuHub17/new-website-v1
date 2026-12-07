export interface BlogArticleBlock {
  type: 'paragraph' | 'heading' | 'diagram' | 'callout' | 'code' | 'list' | 'takeaways';
  id?: string;
  text?: string;
  label?: string;
  items?: string[];
  code?: string;
  diagramRows?: { label: string; tone: 'neutral' | 'violet' | 'green' }[][];
}

export interface BlogPost {
  slug: string;
  roadmapId: string;
  roadmapLabel: string;
  roadmapColor: string;
  cardTint: string;
  iconBg: string;
  iconType: 'search' | 'network' | 'flask' | 'code' | 'share' | 'check' | 'gauge' | 'cube' | 'link' | 'brain';
  title: string;
  tags: string[];
  category: string;
  readTimeMinutes: number;
  isSample: boolean;
  author: string;
  intro: string;
  blocks: BlogArticleBlock[];
  faq: { question: string; answer: string }[];
}

export const BLOG_CATEGORIES = [
  'View all',
  'AI Engineer',
  'Forward deployed',
  'AI agents',
  'System design',
  'Python',
  'Prompting',
  'RAG',
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-retrieval-works-in-plain-words',
    roadmapId: 'ai-engineer',
    roadmapLabel: 'AI ENGINEER',
    roadmapColor: '#2F6BFF',
    cardTint: '#CFE0FF',
    iconBg: '#2F6BFF',
    iconType: 'search',
    title: 'How retrieval works, in plain words',
    tags: ['RAG', 'AI Engineer'],
    category: 'RAG',
    readTimeMinutes: 6,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'A language model only knows what it saw while it was trained. Ask it about your own notes or your company documents and it has nothing to go on. Retrieval fixes this by finding the right pages first, then handing them to the model together with your question.',
    blocks: [
      {
        type: 'heading',
        id: 'the-problem-retrieval-solves',
        text: 'The problem retrieval solves',
      },
      {
        type: 'paragraph',
        text: 'Models can sound sure even when they are guessing. If you give them the exact text that answers the question, they stop guessing and start reading. Retrieval is simply the step that picks that text.',
      },
      {
        type: 'heading',
        id: 'three-steps-split-find-answer',
        text: 'Three steps: split, find, answer',
      },
      {
        type: 'paragraph',
        text: 'First you split your documents into small pieces called chunks. Then you store each chunk in a way that lets you search by meaning. When a question comes in, you find the closest chunks and pass them to the model.',
      },
      {
        type: 'diagram',
        diagramRows: [
          [
            { label: 'Your documents', tone: 'neutral' },
            { label: 'Split into chunks', tone: 'neutral' },
            { label: 'Store as numbers', tone: 'neutral' },
          ],
          [
            { label: 'Question', tone: 'violet' },
            { label: 'Find closest chunks', tone: 'violet' },
            { label: 'Model answers', tone: 'green' },
            { label: 'Answer', tone: 'green' },
          ],
        ],
      },
      {
        type: 'callout',
        label: 'In one line:',
        text: 'retrieval gives the model the right pages before it answers.',
      },
      {
        type: 'heading',
        id: 'a-tiny-example',
        text: 'A tiny example',
      },
      {
        type: 'paragraph',
        text: 'This is the whole idea in a few lines. Real projects add more care, but the shape stays the same.',
      },
      {
        type: 'code',
        code: `# the whole idea in four lines
chunks = split(document, size=500)
index = embed_and_store(chunks)
best = index.search(question, top=3)
answer = model(question, context=best)`,
      },
      {
        type: 'heading',
        id: 'common-mistakes',
        text: 'Common mistakes',
      },
      {
        type: 'list',
        items: [
          'Chunks that are too big, so the right sentence gets buried.',
          'Chunks that are too small, so the meaning is cut in half.',
          'Never checking the answer against the source it came from.',
          'Skipping a small test set, so you cannot tell if a change helped.',
        ],
      },
      {
        type: 'heading',
        id: 'key-takeaways',
        text: 'Key takeaways',
      },
      {
        type: 'takeaways',
        items: [
          'Retrieval finds the right text first, then the model answers.',
          'Good chunking matters more than people expect.',
          'Always show the source next to the answer.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do I need retrieval for every project?',
        answer:
          'No. If your question can be answered from what the model already knows, a plain prompt is enough.',
      },
      {
        question: 'Can I try this myself?',
        answer: 'Yes. The RAG module on the AI Engineer roadmap walks through a full build.',
      },
    ],
  },
  {
    slug: 'your-first-ai-agent-in-five-steps',
    roadmapId: 'ai-agents-developer',
    roadmapLabel: 'AI AGENTS DEVELOPER',
    roadmapColor: '#16A34A',
    cardTint: '#CDEFD9',
    iconBg: '#16A34A',
    iconType: 'network',
    title: 'Your first AI agent in five steps',
    tags: ['Agents'],
    category: 'AI agents',
    readTimeMinutes: 7,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'An agent is a model inside a small loop that can pick a tool, inspect the result, and decide what to do next.',
    blocks: [
      {
        type: 'heading',
        id: 'the-loop-in-plain-terms',
        text: 'The loop in plain terms',
      },
      {
        type: 'paragraph',
        text: 'Start with a single goal, two or three clear tools, and a hard cap on steps so the loop cannot run forever.',
      },
      {
        type: 'heading',
        id: 'key-takeaways',
        text: 'Key takeaways',
      },
      {
        type: 'takeaways',
        items: [
          'Keep tool inputs small and strongly typed.',
          'Log every tool call so you can trace failures.',
          'Add a max-step limit before running on real data.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do I need a framework first?',
        answer: 'No. Writing the first loop in plain Python teaches you how every framework works.',
      },
    ],
  },
  {
    slug: 'prompting-or-fine-tuning-how-to-choose',
    roadmapId: 'forward-deployed-engineer',
    roadmapLabel: 'FORWARD DEPLOYED ENGINEER',
    roadmapColor: '#F97316',
    cardTint: '#FFDDC4',
    iconBg: '#F97316',
    iconType: 'flask',
    title: 'Prompting or fine-tuning? How to choose',
    tags: ['Prompting'],
    category: 'Prompting',
    readTimeMinutes: 5,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Most teams jump to fine-tuning too early. Start with clear prompts and retrieval, measure them with an eval set, and only fine-tune when you have a clear gap.',
    blocks: [
      {
        type: 'heading',
        id: 'start-with-prompts',
        text: 'Start with prompts and evals',
      },
      {
        type: 'paragraph',
        text: 'Prompts are fast to change and easy to debug. Build a 30-example eval set before touching weights.',
      },
      {
        type: 'heading',
        id: 'key-takeaways',
        text: 'Key takeaways',
      },
      {
        type: 'takeaways',
        items: [
          'Prompting + retrieval solves most product problems.',
          'Fine-tuning helps with strict style, latency, or narrow classification.',
        ],
      },
    ],
    faq: [],
  },
  {
    slug: 'how-to-pick-your-first-project',
    roadmapId: 'ai-engineer',
    roadmapLabel: 'AI ENGINEER',
    roadmapColor: '#2F6BFF',
    cardTint: '#CFE0FF',
    iconBg: '#2F6BFF',
    iconType: 'code',
    title: 'How to pick your first project',
    tags: ['Projects', 'Careers'],
    category: 'AI Engineer',
    readTimeMinutes: 4,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Pick a small problem you can finish in a weekend and explain in two minutes. Working proof beats a half-finished giant idea.',
    blocks: [
      {
        type: 'heading',
        id: 'keep-the-scope-small',
        text: 'Keep the scope small',
      },
      {
        type: 'paragraph',
        text: 'Choose one dataset or workflow, build a working CLI or simple web view, and write a short README with screenshots.',
      },
    ],
    faq: [],
  },
  {
    slug: 'what-a-forward-deployed-engineer-does-all-day',
    roadmapId: 'forward-deployed-engineer',
    roadmapLabel: 'FORWARD DEPLOYED ENGINEER',
    roadmapColor: '#F97316',
    cardTint: '#FFDDC4',
    iconBg: '#F97316',
    iconType: 'share',
    title: 'What a forward deployed engineer does all day',
    tags: ['FDE', 'Careers'],
    category: 'Forward deployed',
    readTimeMinutes: 6,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Forward deployed engineers sit close to customers, translate messy workflows into clear technical scopes, and ship working AI into production.',
    blocks: [
      {
        type: 'heading',
        id: 'between-product-and-engineering',
        text: 'Between customers and engineering',
      },
      {
        type: 'paragraph',
        text: 'Half the job is listening carefully to how work actually happens; the other half is shipping reliable integrations fast.',
      },
    ],
    faq: [],
  },
  {
    slug: 'why-every-ai-system-needs-evals',
    roadmapId: 'ai-engineer',
    roadmapLabel: 'AI ENGINEER',
    roadmapColor: '#2F6BFF',
    cardTint: '#CFE0FF',
    iconBg: '#2F6BFF',
    iconType: 'check',
    title: 'Why every AI system needs evals',
    tags: ['Evals'],
    category: 'AI Engineer',
    readTimeMinutes: 5,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Without evals, every prompt edit is guesswork. A small test suite turns vibes into numbers you can track.',
    blocks: [
      {
        type: 'heading',
        id: 'stop-eyeballing-outputs',
        text: 'Stop eyeballing outputs',
      },
      {
        type: 'paragraph',
        text: 'Save real user inputs that broke your prompt and turn them into automated checks.',
      },
    ],
    faq: [],
  },
  {
    slug: 'latency-and-cost-the-two-numbers-to-watch',
    roadmapId: 'ai-system-design-engineer',
    roadmapLabel: 'AI SYSTEM DESIGN ENGINEER',
    roadmapColor: '#E5484D',
    cardTint: '#FAD2D4',
    iconBg: '#E5484D',
    iconType: 'gauge',
    title: 'Latency and cost: the two numbers to watch',
    tags: ['System design'],
    category: 'System design',
    readTimeMinutes: 7,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Before scaling an AI feature, track time to first token and cost per request. Those two numbers drive most architecture choices.',
    blocks: [
      {
        type: 'heading',
        id: 'measure-early',
        text: 'Measure early',
      },
      {
        type: 'paragraph',
        text: 'Streaming improves perceived latency, while caching and model routing keep unit costs predictable.',
      },
    ],
    faq: [],
  },
  {
    slug: 'python-habits-that-save-you-hours',
    roadmapId: 'ai-engineer',
    roadmapLabel: 'AI ENGINEER',
    roadmapColor: '#2F6BFF',
    cardTint: '#CFE0FF',
    iconBg: '#2F6BFF',
    iconType: 'cube',
    title: 'Python habits that save you hours',
    tags: ['Python'],
    category: 'Python',
    readTimeMinutes: 4,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Use virtual environments, type hints, and small focused functions from day one so your AI scripts stay easy to debug.',
    blocks: [
      {
        type: 'heading',
        id: 'clean-basics',
        text: 'Clean basics compound',
      },
      {
        type: 'paragraph',
        text: 'A tiny test for each helper function saves hours when you start wiring APIs together.',
      },
    ],
    faq: [],
  },
  {
    slug: 'how-to-ask-for-guidance-and-get-a-reply',
    roadmapId: 'forward-deployed-engineer',
    roadmapLabel: 'FORWARD DEPLOYED ENGINEER',
    roadmapColor: '#F97316',
    cardTint: '#FFDDC4',
    iconBg: '#F97316',
    iconType: 'link',
    title: 'How to ask for guidance and get a reply',
    tags: ['Community', 'Careers'],
    category: 'Forward deployed',
    readTimeMinutes: 3,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Working professionals answer faster when you share what you tried, where you got stuck, and one specific question.',
    blocks: [
      {
        type: 'heading',
        id: 'make-it-easy-to-help',
        text: 'Make it easy to help',
      },
      {
        type: 'paragraph',
        text: 'Keep your message short, include your context, and ask one clear question.',
      },
    ],
    faq: [],
  },
  {
    slug: 'which-ai-roadmap-is-right-for-you',
    roadmapId: 'ai-agents-developer',
    roadmapLabel: 'AI AGENTS DEVELOPER',
    roadmapColor: '#16A34A',
    cardTint: '#CDEFD9',
    iconBg: '#16A34A',
    iconType: 'brain',
    title: 'Which AI roadmap is right for you?',
    tags: ['Roadmaps'],
    category: 'AI Engineer',
    readTimeMinutes: 5,
    isSample: true,
    author: 'Pathwisse team',
    intro:
      'Start with AI Engineer if you want the core path from Python to RAG and agents. Pick a specialist path once you know your target role.',
    blocks: [
      {
        type: 'heading',
        id: 'start-with-the-core',
        text: 'Start with the core path',
      },
      {
        type: 'paragraph',
        text: 'AI Engineer gives you the foundation for Forward deployed engineer, AI agents developer, and AI system design engineer.',
      },
    ],
    faq: [],
  },
];
