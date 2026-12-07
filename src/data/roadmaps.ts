export type LessonStatus = 'free' | 'annual' | 'planned';

export interface RoadmapLesson {
  number: number;
  title: string;
  status: LessonStatus;
}

export interface RoadmapModule {
  number: number;
  title: string;
  subtitle: string;
  badgeColor: string;
  badgeTint: string;
  lessonCount: number;
  freeCount: number;
  youWillLearn?: string[];
  youWillBuild?: string;
  whatThisCovers?: string;
  lessons: RoadmapLesson[];
}

export interface RoadmapProject {
  tag: string;
  statusLabel: string;
  title: string;
  description: string;
  gradient: string;
}

export interface RoadmapFaq {
  question: string;
  answer: string;
}

export interface Roadmap {
  id: string;
  orderLabel: string;
  slug: string;
  name: string;
  shortDesc: string;
  heroDesc: string;
  status: 'open' | 'soon';
  colour: string;
  tint: string;
  cardBg: string;
  iconName: 'cpu' | 'trending' | 'bot' | 'network';
  moduleCount: number;
  lessonCount: number;
  stepsPerLesson: number;
  freeLessonsOrProjectsLabel: string;
  freeLessonsOrProjectsCount: number;
  metaSummary: string;
  curriculumSubhead: string;
  gateBannerTitle: string;
  gateBannerBody: string;
  lockTitle: string;
  lockBody: string;
  modules: RoadmapModule[];
  outcomes: string[];
  projectsNote: string;
  projects: RoadmapProject[];
  toolIds: string[];
  faq: RoadmapFaq[];
  closingTitle: string;
  closingBody: string;
}

export const ROADMAPS: Roadmap[] = [
  {
    id: 'ai-engineer',
    orderLabel: '01',
    slug: 'ai-engineer',
    name: 'AI Engineer',
    shortDesc: 'Python to RAG and agents',
    heroDesc:
      'From Python to RAG systems and agents. Learn it in order, build real projects, and finish able to ship AI features.',
    status: 'open',
    colour: '#2F6BFF',
    tint: '#CFE0FF',
    cardBg: '#9BB8FF',
    iconName: 'cpu',
    moduleCount: 6,
    lessonCount: 48,
    stepsPerLesson: 3,
    freeLessonsOrProjectsLabel: 'free lessons',
    freeLessonsOrProjectsCount: 12,
    metaSummary: '6 MODULES . 48 LESSONS',
    curriculumSubhead:
      'Six modules in order. Open any module to see its lessons. Lesson titles shown are sample copy.',
    gateBannerTitle: 'Start free to open the first lessons',
    gateBannerBody:
      'Create a free account to open the free lessons in every module. Annual access unlocks all 48 lessons.',
    lockTitle: 'Log in to see the full curriculum',
    lockBody:
      'You are seeing the first 3 of 6 modules. Start free to see every module and open the free lessons.',
    modules: [
      {
        number: 1,
        title: 'Python programming',
        subtitle: 'Write clean Python you can build on.',
        badgeColor: '#2F6BFF',
        badgeTint: '#CFE0FF',
        lessonCount: 8,
        freeCount: 2,
        youWillLearn: [
          'Write functions and reuse code',
          'Handle files and errors',
          'Test what you write',
        ],
        youWillBuild: 'A small command-line tool',
        lessons: [
          { number: 1, title: 'Variables and types', status: 'free' },
          { number: 2, title: 'Control flow', status: 'free' },
          { number: 3, title: 'Functions and scope', status: 'annual' },
          { number: 4, title: 'Files and modules', status: 'annual' },
          { number: 5, title: 'Error handling', status: 'annual' },
          { number: 6, title: 'Classes and objects', status: 'annual' },
          { number: 7, title: 'Virtual environments', status: 'annual' },
          { number: 8, title: 'Testing basics', status: 'annual' },
        ],
      },
      {
        number: 2,
        title: 'Working with data',
        subtitle: 'Load, clean and shape real datasets.',
        badgeColor: '#F97316',
        badgeTint: '#FFDDC4',
        lessonCount: 10,
        freeCount: 2,
        youWillLearn: [
          'Load and clean messy data',
          'Join and summarise tables',
          'Chart what you find',
        ],
        youWillBuild: 'A data cleaning notebook',
        lessons: [
          { number: 1, title: 'Reading data files', status: 'free' },
          { number: 2, title: 'Cleaning with pandas', status: 'free' },
          { number: 3, title: 'Joins and aggregates', status: 'annual' },
          { number: 4, title: 'Missing values', status: 'annual' },
          { number: 5, title: 'Working with APIs and JSON', status: 'annual' },
          { number: 6, title: 'Visualising data', status: 'annual' },
          { number: 7, title: 'Dates and text', status: 'annual' },
          { number: 8, title: 'Feature basics', status: 'annual' },
          { number: 9, title: 'Data quality checks', status: 'annual' },
          { number: 10, title: 'Mini data project', status: 'annual' },
        ],
      },
      {
        number: 3,
        title: 'LLM basics',
        subtitle: 'Know how language models behave and fail.',
        badgeColor: '#16A34A',
        badgeTint: '#CDEFD9',
        lessonCount: 8,
        freeCount: 2,
        youWillLearn: [
          'Call model APIs cleanly',
          'Manage tokens and cost',
          'Stream responses to users',
        ],
        youWillBuild: 'A streaming CLI assistant',
        lessons: [
          { number: 1, title: 'How tokens work', status: 'free' },
          { number: 2, title: 'First API request', status: 'free' },
          { number: 3, title: 'System and user roles', status: 'annual' },
          { number: 4, title: 'Temperature and sampling', status: 'annual' },
          { number: 5, title: 'Streaming output', status: 'annual' },
          { number: 6, title: 'Structured JSON output', status: 'annual' },
          { number: 7, title: 'Rate limits and retries', status: 'annual' },
          { number: 8, title: 'Cost tracking', status: 'annual' },
        ],
      },
      {
        number: 4,
        title: 'Prompting and evals',
        subtitle: 'Write prompts you can measure and trust.',
        badgeColor: '#E5484D',
        badgeTint: '#FAD2D4',
        lessonCount: 6,
        freeCount: 2,
        youWillLearn: [
          'Build repeatable prompt templates',
          'Create test sets for model outputs',
          'Measure regressions before shipping',
        ],
        youWillBuild: 'A prompt evaluation harness',
        lessons: [
          { number: 1, title: 'Prompt structure', status: 'free' },
          { number: 2, title: 'Few-shot examples', status: 'free' },
          { number: 3, title: 'Building an eval set', status: 'annual' },
          { number: 4, title: 'Automated scoring', status: 'annual' },
          { number: 5, title: 'Model comparison', status: 'annual' },
          { number: 6, title: 'Regression checks', status: 'annual' },
        ],
      },
      {
        number: 5,
        title: 'RAG systems',
        subtitle: 'Ground model answers in your own documents.',
        badgeColor: '#5B4BF0',
        badgeTint: '#E6DCFA',
        lessonCount: 8,
        freeCount: 2,
        youWillLearn: [
          'Chunk and embed documents',
          'Store and search vectors',
          'Cite sources in answers',
        ],
        youWillBuild: 'Chat with your documents',
        lessons: [
          { number: 1, title: 'Why retrieval matters', status: 'free' },
          { number: 2, title: 'Chunking strategies', status: 'free' },
          { number: 3, title: 'Embeddings in practice', status: 'annual' },
          { number: 4, title: 'Vector stores with Chroma', status: 'annual' },
          { number: 5, title: 'Hybrid search', status: 'annual' },
          { number: 6, title: 'Re-ranking results', status: 'annual' },
          { number: 7, title: 'Source citations', status: 'annual' },
          { number: 8, title: 'Evaluating RAG quality', status: 'annual' },
        ],
      },
      {
        number: 6,
        title: 'AI agents',
        subtitle: 'Let models call tools safely and finish tasks.',
        badgeColor: '#C58A00',
        badgeTint: '#F6E7B0',
        lessonCount: 8,
        freeCount: 2,
        youWillLearn: [
          'Design tool schemas',
          'Build multi-step agent loops',
          'Add guardrails and limits',
        ],
        youWillBuild: 'A support triage agent',
        lessons: [
          { number: 1, title: 'Tool calling basics', status: 'free' },
          { number: 2, title: 'The agent loop', status: 'free' },
          { number: 3, title: 'State with LangGraph', status: 'annual' },
          { number: 4, title: 'Memory across turns', status: 'annual' },
          { number: 5, title: 'Error recovery', status: 'annual' },
          { number: 6, title: 'Human approval steps', status: 'annual' },
          { number: 7, title: 'Serving with FastAPI', status: 'annual' },
          { number: 8, title: 'Final capstone agent', status: 'annual' },
        ],
      },
    ],
    outcomes: [
      'Write and test Python for real tasks',
      'Clean and analyse real datasets',
      'Call language models and control cost',
      'Write prompts and measure them with evals',
      'Build a retrieval system over your documents',
      'Ship an agent that uses tools safely',
    ],
    projectsNote: 'Sample projects. Done on your laptop.',
    projects: [
      {
        tag: 'RAG',
        statusLabel: 'SAMPLE',
        title: 'Chat with your documents',
        description: 'A retrieval assistant over your own files.',
        gradient: 'linear-gradient(135deg, #2F6BFF, #6C9BFF)',
      },
      {
        tag: 'EVALS',
        statusLabel: 'SAMPLE',
        title: 'Prompt evaluation harness',
        description: 'Measure prompt changes with a test set.',
        gradient: 'linear-gradient(135deg, #F97316, #FFB067)',
      },
      {
        tag: 'AGENTS',
        statusLabel: 'SAMPLE',
        title: 'Support triage agent',
        description: 'An agent that reads tickets and routes them.',
        gradient: 'linear-gradient(135deg, #16A34A, #52D180)',
      },
    ],
    toolIds: [
      'python3',
      'colab',
      'pandas',
      'openai',
      'anthropic',
      'huggingface',
      'langchain',
      'chroma',
      'langgraph',
      'fastapi',
    ],
    faq: [
      {
        question: 'Do I need to know Python already?',
        answer:
          'No. Module 1 starts with Python programming from scratch and builds up to clean, testable code.',
      },
      {
        question: 'What is free?',
        answer:
          'The first two lessons in every module are free once you create a free account. Annual access unlocks all 48 lessons and projects.',
      },
      {
        question: 'Can I do projects on my phone?',
        answer:
          'You can watch lessons on any device, while projects are designed to be built on your laptop so you leave with real working code.',
      },
      {
        question: 'Is there a certificate?',
        answer:
          'Your main proof is the working projects and updates you share, plus a completion summary for your roadmap.',
      },
    ],
    closingTitle: 'Start with the free lessons today.',
    closingBody: 'No card needed. Annual access is ₹3,499 per year when you are ready.',
  },
  {
    id: 'forward-deployed-engineer',
    orderLabel: '02',
    slug: 'forward-deployed-engineer',
    name: 'Forward deployed engineer',
    shortDesc: 'Ship AI into customer workflows',
    heroDesc:
      'Scope, ship and run AI inside real customer workflows. Learn to work with customers, not just models.',
    status: 'soon',
    colour: '#F97316',
    tint: '#FFDDC4',
    cardBg: '#FFB05C',
    iconName: 'trending',
    moduleCount: 6,
    lessonCount: 38,
    stepsPerLesson: 3,
    freeLessonsOrProjectsLabel: 'projects',
    freeLessonsOrProjectsCount: 3,
    metaSummary: 'COMING SOON',
    curriculumSubhead:
      'Planned modules in order. Open any module to see its lessons. Titles are a draft and may change before launch.',
    gateBannerTitle: 'Opens soon',
    gateBannerBody:
      'Join the waitlist and we will email you when this roadmap opens. Lesson titles are a draft.',
    lockTitle: 'See the full plan when it opens',
    lockBody:
      'You are seeing the first 3 of 6 planned modules. Join the waitlist and we will email you at launch.',
    modules: [
      {
        number: 1,
        title: 'Customer discovery',
        subtitle: 'Understand the problem before you build.',
        badgeColor: '#2F6BFF',
        badgeTint: '#CFE0FF',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Understand the problem before you build.',
        lessons: [
          { number: 1, title: 'The business problem', status: 'planned' },
          { number: 2, title: 'Mapping workflows', status: 'planned' },
          { number: 3, title: 'Stakeholder interviews', status: 'planned' },
          { number: 4, title: 'Success metrics', status: 'planned' },
          { number: 5, title: 'Scoping an AI pilot', status: 'planned' },
          { number: 6, title: 'The one-page brief', status: 'planned' },
        ],
      },
      {
        number: 2,
        title: 'Integrating AI into workflows',
        subtitle: 'Plug AI into the tools customers use.',
        badgeColor: '#F97316',
        badgeTint: '#FFDDC4',
        lessonCount: 8,
        freeCount: 0,
        whatThisCovers: 'Plug AI into the tools customers use.',
        lessons: [
          { number: 1, title: 'Webhooks and triggers', status: 'planned' },
          { number: 2, title: 'CRM and ticket APIs', status: 'planned' },
          { number: 3, title: 'Document intake pipelines', status: 'planned' },
          { number: 4, title: 'Human-in-the-loop review', status: 'planned' },
          { number: 5, title: 'Handling messy inputs', status: 'planned' },
          { number: 6, title: 'Auth and permissions', status: 'planned' },
          { number: 7, title: 'Idempotency and retries', status: 'planned' },
          { number: 8, title: 'End-to-end integration', status: 'planned' },
        ],
      },
      {
        number: 3,
        title: 'Building the solution',
        subtitle: 'Prototype and prove it on real data.',
        badgeColor: '#16A34A',
        badgeTint: '#CDEFD9',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Prototype and prove it on real data.',
        lessons: [
          { number: 1, title: 'Fast UI with Streamlit', status: 'planned' },
          { number: 2, title: 'Backend services in FastAPI', status: 'planned' },
          { number: 3, title: 'Testing on customer samples', status: 'planned' },
          { number: 4, title: 'Error budgets and fallbacks', status: 'planned' },
          { number: 5, title: 'Live demo readiness', status: 'planned' },
          { number: 6, title: 'Pilot review', status: 'planned' },
        ],
      },
      {
        number: 4,
        title: 'Deploying',
        subtitle: 'Ship safely into customer environments.',
        badgeColor: '#E5484D',
        badgeTint: '#FAD2D4',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Ship safely into customer environments.',
        lessons: [
          { number: 1, title: 'Containers with Docker', status: 'planned' },
          { number: 2, title: 'Cloud deploy on Railway', status: 'planned' },
          { number: 3, title: 'Secrets and environments', status: 'planned' },
          { number: 4, title: 'Rollout checklists', status: 'planned' },
          { number: 5, title: 'Customer sign-off', status: 'planned' },
          { number: 6, title: 'Handover docs', status: 'planned' },
        ],
      },
      {
        number: 5,
        title: 'Running in production',
        subtitle: 'Keep it working after launch.',
        badgeColor: '#5B4BF0',
        badgeTint: '#E6DCFA',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Keep it working after launch.',
        lessons: [
          { number: 1, title: 'Tracing with Sentry', status: 'planned' },
          { number: 2, title: 'Latency and cost alerts', status: 'planned' },
          { number: 3, title: 'Handling incidents', status: 'planned' },
          { number: 4, title: 'Model drift checks', status: 'planned' },
          { number: 5, title: 'User feedback loops', status: 'planned' },
          { number: 6, title: 'Weekly health review', status: 'planned' },
        ],
      },
      {
        number: 6,
        title: 'Communicating and growing',
        subtitle: 'Present outcomes and expand adoption.',
        badgeColor: '#C58A00',
        badgeTint: '#F6E7B0',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Present outcomes and expand adoption.',
        lessons: [
          { number: 1, title: 'Executive summaries', status: 'planned' },
          { number: 2, title: 'Showing ROI clearly', status: 'planned' },
          { number: 3, title: 'Training customer teams', status: 'planned' },
          { number: 4, title: 'Spotting the next workflow', status: 'planned' },
          { number: 5, title: 'Writing case studies', status: 'planned' },
          { number: 6, title: 'Career path for FDEs', status: 'planned' },
        ],
      },
    ],
    outcomes: [
      'Turn a vague customer problem into a clear scope',
      'Connect AI to the systems customers already use',
      'Prototype fast and test on real data',
      'Deploy safely with permissions and logging',
      'Monitor quality and handle incidents',
      'Present results to customers and executives',
    ],
    projectsNote: 'Planned projects. Done on your laptop.',
    projects: [
      {
        tag: 'PILOT',
        statusLabel: 'PLANNED',
        title: 'Customer support copilot',
        description: 'Scope and ship an assistant for a support team.',
        gradient: 'linear-gradient(135deg, #F97316, #FFB067)',
      },
      {
        tag: 'WORKFLOW',
        statusLabel: 'PLANNED',
        title: 'Document intake workflow',
        description: 'Extract and route data from customer documents.',
        gradient: 'linear-gradient(135deg, #2F6BFF, #6C9BFF)',
      },
      {
        tag: 'OPS',
        statusLabel: 'PLANNED',
        title: 'Production monitor',
        description: 'Track quality and cost for a live AI feature.',
        gradient: 'linear-gradient(135deg, #16A34A, #52D180)',
      },
    ],
    toolIds: [
      'zapier',
      'n8n',
      'postman',
      'python3',
      'fastapi',
      'streamlit',
      'docker',
      'railway',
      'sentry',
      'openai',
    ],
    faq: [
      {
        question: 'When does Forward deployed engineer open?',
        answer:
          'It is currently in preparation. Join the waitlist and we will email you as soon as the first modules open.',
      },
      {
        question: 'Can I start learning right now?',
        answer:
          'Yes. The AI Engineer roadmap is open today and covers Python, LLM APIs, evals, and RAG that carry straight over.',
      },
    ],
    closingTitle: 'Be first in when it opens.',
    closingBody: 'Join the waitlist. Meanwhile, start the AI Engineer roadmap free.',
  },
  {
    id: 'ai-agents-developer',
    orderLabel: '03',
    slug: 'ai-agents-developer',
    name: 'AI agents developer',
    shortDesc: 'Build and evaluate agents',
    heroDesc:
      'Design, build and evaluate agents that use tools, remember context and finish multi-step jobs.',
    status: 'soon',
    colour: '#16A34A',
    tint: '#CDEFD9',
    cardBg: '#73CE9C',
    iconName: 'bot',
    moduleCount: 6,
    lessonCount: 42,
    stepsPerLesson: 3,
    freeLessonsOrProjectsLabel: 'projects',
    freeLessonsOrProjectsCount: 3,
    metaSummary: 'COMING SOON',
    curriculumSubhead:
      'Planned modules in order. Open any module to see its lessons. Titles are a draft and may change before launch.',
    gateBannerTitle: 'Opens soon',
    gateBannerBody:
      'Join the waitlist and we will email you when this roadmap opens. Lesson titles are a draft.',
    lockTitle: 'See the full plan when it opens',
    lockBody:
      'You are seeing the first 3 of 6 planned modules. Join the waitlist and we will email you at launch.',
    modules: [
      {
        number: 1,
        title: 'Agent fundamentals',
        subtitle: 'Understand the loop inside every agent.',
        badgeColor: '#2F6BFF',
        badgeTint: '#CFE0FF',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Understand the loop inside every agent.',
        lessons: [
          { number: 1, title: 'What is an agent', status: 'planned' },
          { number: 2, title: 'The agent loop', status: 'planned' },
          { number: 3, title: 'Models as reasoners', status: 'planned' },
          { number: 4, title: 'Simple agent from scratch', status: 'planned' },
          { number: 5, title: 'Failure modes', status: 'planned' },
          { number: 6, title: 'Agent patterns', status: 'planned' },
        ],
      },
      {
        number: 2,
        title: 'Tools and APIs',
        subtitle: 'Let agents act in the world.',
        badgeColor: '#F97316',
        badgeTint: '#FFDDC4',
        lessonCount: 8,
        freeCount: 0,
        whatThisCovers: 'Let agents act in the world.',
        lessons: [
          { number: 1, title: 'Function calling schemas', status: 'planned' },
          { number: 2, title: 'Validating inputs with Pydantic', status: 'planned' },
          { number: 3, title: 'Building MCP servers', status: 'planned' },
          { number: 4, title: 'Calling external APIs', status: 'planned' },
          { number: 5, title: 'Handling tool errors', status: 'planned' },
          { number: 6, title: 'Read vs write tools', status: 'planned' },
          { number: 7, title: 'Rate limits and timeouts', status: 'planned' },
          { number: 8, title: 'Tool sandbox project', status: 'planned' },
        ],
      },
      {
        number: 3,
        title: 'Memory and context',
        subtitle: 'Give agents the right context.',
        badgeColor: '#16A34A',
        badgeTint: '#CDEFD9',
        lessonCount: 8,
        freeCount: 0,
        whatThisCovers: 'Give agents the right context.',
        lessons: [
          { number: 1, title: 'Short-term state', status: 'planned' },
          { number: 2, title: 'Session storage in Redis', status: 'planned' },
          { number: 3, title: 'Long-term memory in Chroma', status: 'planned' },
          { number: 4, title: 'Context compaction', status: 'planned' },
          { number: 5, title: 'User preference recall', status: 'planned' },
          { number: 6, title: 'Memory retrieval evals', status: 'planned' },
          { number: 7, title: 'Sharing state across turns', status: 'planned' },
          { number: 8, title: 'Memory benchmark', status: 'planned' },
        ],
      },
      {
        number: 4,
        title: 'Planning and workflows',
        subtitle: 'Break big jobs into steps.',
        badgeColor: '#E5484D',
        badgeTint: '#FAD2D4',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Break big jobs into steps.',
        lessons: [
          { number: 1, title: 'Task decomposition', status: 'planned' },
          { number: 2, title: 'Graphs with LangGraph', status: 'planned' },
          { number: 3, title: 'Multi-agent handoffs', status: 'planned' },
          { number: 4, title: 'CrewAI role patterns', status: 'planned' },
          { number: 5, title: 'Parallel tool runs', status: 'planned' },
          { number: 6, title: 'Checkpointing state', status: 'planned' },
        ],
      },
      {
        number: 5,
        title: 'Guardrails and safety',
        subtitle: 'Keep agents safe and predictable.',
        badgeColor: '#5B4BF0',
        badgeTint: '#E6DCFA',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Keep agents safe and predictable.',
        lessons: [
          { number: 1, title: 'Prompt injection defense', status: 'planned' },
          { number: 2, title: 'Approval gates', status: 'planned' },
          { number: 3, title: 'Step and cost caps', status: 'planned' },
          { number: 4, title: 'PII and secret filtering', status: 'planned' },
          { number: 5, title: 'Audit logs', status: 'planned' },
          { number: 6, title: 'Safe failure states', status: 'planned' },
        ],
      },
      {
        number: 6,
        title: 'Evaluating and shipping',
        subtitle: 'Measure agent runs before production.',
        badgeColor: '#C58A00',
        badgeTint: '#F6E7B0',
        lessonCount: 8,
        freeCount: 0,
        whatThisCovers: 'Measure agent runs before production.',
        lessons: [
          { number: 1, title: 'Tracing runs with Langfuse', status: 'planned' },
          { number: 2, title: 'Trajectory evaluation', status: 'planned' },
          { number: 3, title: 'Tool accuracy metrics', status: 'planned' },
          { number: 4, title: 'Latency profiling', status: 'planned' },
          { number: 5, title: 'Serving agents via FastAPI', status: 'planned' },
          { number: 6, title: 'Streaming agent events', status: 'planned' },
          { number: 7, title: 'CI checks for agents', status: 'planned' },
          { number: 8, title: 'Capstone agent release', status: 'planned' },
        ],
      },
    ],
    outcomes: [
      'Explain how an agent loop works',
      'Give agents tools and APIs safely',
      'Manage memory and context',
      'Plan multi-step workflows',
      'Add guardrails and permissions',
      'Evaluate and ship an agent',
    ],
    projectsNote: 'Planned projects. Done on your laptop.',
    projects: [
      {
        tag: 'AGENTS',
        statusLabel: 'PLANNED',
        title: 'Research agent',
        description: 'An agent that searches, reads and summarises sources.',
        gradient: 'linear-gradient(135deg, #16A34A, #52D180)',
      },
      {
        tag: 'TOOLS',
        statusLabel: 'PLANNED',
        title: 'Support triage agent',
        description: 'Read tickets, call tools and route them.',
        gradient: 'linear-gradient(135deg, #2F6BFF, #6C9BFF)',
      },
      {
        tag: 'EVALS',
        statusLabel: 'PLANNED',
        title: 'Agent evaluation harness',
        description: 'Test agent runs and trace failures.',
        gradient: 'linear-gradient(135deg, #F97316, #FFB067)',
      },
    ],
    toolIds: [
      'openai',
      'anthropic',
      'mcp',
      'langgraph',
      'crewai',
      'fastapi',
      'redis',
      'chroma',
      'pydantic',
      'langfuse',
    ],
    faq: [
      {
        question: 'When does AI agents developer open?',
        answer:
          'It is currently in preparation. Join the waitlist and we will notify you as soon as the first modules open.',
      },
      {
        question: 'Should I do AI Engineer first?',
        answer:
          'Yes, if you are new to Python or LLM APIs. AI Engineer covers the fundamentals you will use in every agent project.',
      },
    ],
    closingTitle: 'Be first in when it opens.',
    closingBody: 'Join the waitlist. Meanwhile, start the AI Engineer roadmap free.',
  },
  {
    id: 'ai-system-design-engineer',
    orderLabel: '04',
    slug: 'ai-system-design-engineer',
    name: 'AI system design engineer',
    shortDesc: 'Architect AI systems at scale',
    heroDesc:
      'Architect AI systems that scale. Learn the building blocks, trade-offs and real case studies.',
    status: 'soon',
    colour: '#E5484D',
    tint: '#FAD2D4',
    cardBg: '#F28E91',
    iconName: 'network',
    moduleCount: 6,
    lessonCount: 42,
    stepsPerLesson: 3,
    freeLessonsOrProjectsLabel: 'projects',
    freeLessonsOrProjectsCount: 3,
    metaSummary: 'COMING SOON',
    curriculumSubhead:
      'Planned modules in order. Open any module to see its lessons. Titles are a draft and may change before launch.',
    gateBannerTitle: 'Opens soon',
    gateBannerBody:
      'Join the waitlist and we will email you when this roadmap opens. Lesson titles are a draft.',
    lockTitle: 'See the full plan when it opens',
    lockBody:
      'You are seeing the first 3 of 6 planned modules. Join the waitlist and we will email you at launch.',
    modules: [
      {
        number: 1,
        title: 'Building blocks',
        subtitle: 'Know the parts of an AI system.',
        badgeColor: '#2F6BFF',
        badgeTint: '#CFE0FF',
        lessonCount: 8,
        freeCount: 0,
        whatThisCovers: 'Know the parts of an AI system.',
        lessons: [
          { number: 1, title: 'Requests and responses', status: 'planned' },
          { number: 2, title: 'Queues and workers', status: 'planned' },
          { number: 3, title: 'Caching', status: 'planned' },
          { number: 4, title: 'Databases', status: 'planned' },
          { number: 5, title: 'Vector stores', status: 'planned' },
          { number: 6, title: 'APIs and gateways', status: 'planned' },
          { number: 7, title: 'Observability', status: 'planned' },
          { number: 8, title: 'Putting it together', status: 'planned' },
        ],
      },
      {
        number: 2,
        title: 'Data and storage for AI',
        subtitle: 'Store and move data well.',
        badgeColor: '#F97316',
        badgeTint: '#FFDDC4',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Store and move data well.',
        lessons: [
          { number: 1, title: 'Postgres for metadata', status: 'planned' },
          { number: 2, title: 'Event streams with Kafka', status: 'planned' },
          { number: 3, title: 'Embedding pipelines', status: 'planned' },
          { number: 4, title: 'Hot vs cold storage', status: 'planned' },
          { number: 5, title: 'Data retention and privacy', status: 'planned' },
          { number: 6, title: 'Storage trade-offs', status: 'planned' },
        ],
      },
      {
        number: 3,
        title: 'Serving models',
        subtitle: 'Get models into production traffic.',
        badgeColor: '#16A34A',
        badgeTint: '#CDEFD9',
        lessonCount: 8,
        freeCount: 0,
        whatThisCovers: 'Get models into production traffic.',
        lessons: [
          { number: 1, title: 'API vs self-hosted models', status: 'planned' },
          { number: 2, title: 'Batching and vLLM', status: 'planned' },
          { number: 3, title: 'Routing with Nginx', status: 'planned' },
          { number: 4, title: 'Containers and Kubernetes', status: 'planned' },
          { number: 5, title: 'Autoscaling GPU workers', status: 'planned' },
          { number: 6, title: 'Model fallbacks', status: 'planned' },
          { number: 7, title: 'Canary releases', status: 'planned' },
          { number: 8, title: 'Serving lab', status: 'planned' },
        ],
      },
      {
        number: 4,
        title: 'Latency and cost',
        subtitle: 'Keep it fast and affordable.',
        badgeColor: '#E5484D',
        badgeTint: '#FAD2D4',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Keep it fast and affordable.',
        lessons: [
          { number: 1, title: 'TTFT and tokens per second', status: 'planned' },
          { number: 2, title: 'Semantic caching with Redis', status: 'planned' },
          { number: 3, title: 'Model routing by difficulty', status: 'planned' },
          { number: 4, title: 'Prompt compression', status: 'planned' },
          { number: 5, title: 'Estimating unit cost', status: 'planned' },
          { number: 6, title: 'Cost review exercise', status: 'planned' },
        ],
      },
      {
        number: 5,
        title: 'Scaling and reliability',
        subtitle: 'Keep it up under load.',
        badgeColor: '#5B4BF0',
        badgeTint: '#E6DCFA',
        lessonCount: 6,
        freeCount: 0,
        whatThisCovers: 'Keep it up under load.',
        lessons: [
          { number: 1, title: 'Metrics with Prometheus', status: 'planned' },
          { number: 2, title: 'Dashboards in Grafana', status: 'planned' },
          { number: 3, title: 'Rate limiting and backpressure', status: 'planned' },
          { number: 4, title: 'Circuit breakers', status: 'planned' },
          { number: 5, title: 'Load testing AI endpoints', status: 'planned' },
          { number: 6, title: 'Writing a runbook', status: 'planned' },
        ],
      },
      {
        number: 6,
        title: 'Case studies',
        subtitle: 'Walk through real production architectures.',
        badgeColor: '#C58A00',
        badgeTint: '#F6E7B0',
        lessonCount: 8,
        freeCount: 0,
        whatThisCovers: 'Walk through real production architectures.',
        lessons: [
          { number: 1, title: 'Enterprise RAG search', status: 'planned' },
          { number: 2, title: 'High-volume chat product', status: 'planned' },
          { number: 3, title: 'Realtime voice assistant', status: 'planned' },
          { number: 4, title: 'Batch document processing', status: 'planned' },
          { number: 5, title: 'Multi-tenant isolation', status: 'planned' },
          { number: 6, title: 'Drawing in Excalidraw', status: 'planned' },
          { number: 7, title: 'System design interviews', status: 'planned' },
          { number: 8, title: 'Capstone architecture review', status: 'planned' },
        ],
      },
    ],
    outcomes: [
      'Choose the right building blocks for an AI system',
      'Design data and storage for AI workloads',
      'Plan model serving and batching',
      'Balance latency, cost and quality',
      'Design for scale and reliability',
      'Explain your design in an interview',
    ],
    projectsNote: 'Planned projects. Done on your laptop.',
    projects: [
      {
        tag: 'DESIGN',
        statusLabel: 'PLANNED',
        title: 'Design a RAG search service',
        description: 'Draw and justify the full architecture.',
        gradient: 'linear-gradient(135deg, #E5484D, #F58C90)',
      },
      {
        tag: 'CAPACITY',
        statusLabel: 'PLANNED',
        title: 'Capacity plan for a chat product',
        description: 'Estimate load, cost and latency.',
        gradient: 'linear-gradient(135deg, #F97316, #FFB067)',
      },
      {
        tag: 'RELIABILITY',
        statusLabel: 'PLANNED',
        title: 'Reliability review',
        description: 'Find failure points and write a runbook.',
        gradient: 'linear-gradient(135deg, #5B4BF0, #8A7DFF)',
      },
    ],
    toolIds: [
      'postgres',
      'redis',
      'kafka',
      'kubernetes',
      'docker',
      'nginx',
      'vllm',
      'prometheus',
      'grafana',
      'excalidraw',
    ],
    faq: [
      {
        question: 'When does AI system design engineer open?',
        answer:
          'It is currently in preparation. Join the waitlist and we will email you as soon as it launches.',
      },
      {
        question: 'Is this for interviews or production?',
        answer:
          'Both. You learn the real building blocks, capacity math, and trade-offs used in production and system design interviews.',
      },
    ],
    closingTitle: 'Be first in when it opens.',
    closingBody: 'Join the waitlist. Meanwhile, start the AI Engineer roadmap free.',
  },
];
