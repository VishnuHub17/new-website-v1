import { Link } from 'react-router-dom';
import { ROADMAPS } from '../data/roadmaps';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

const HOW_PROJECT_WORKS = [
  {
    num: 1,
    color: '#5B4BF0',
    title: 'Pick a project',
    body: 'Each roadmap has projects that grow in size. Start with the first one.',
  },
  {
    num: 2,
    color: '#16A34A',
    title: 'Follow milestones',
    body: 'A project is split into small milestones. Each one is a clear step you can check off.',
  },
  {
    num: 3,
    color: '#F97316',
    title: 'Build it yourself',
    body: 'You build on your own laptop, using what the lessons just taught you.',
  },
  {
    num: 4,
    color: '#E5484D',
    title: 'Share your work',
    body: 'Your progress and repo link show in your updates feed, so you can show what you built.',
  },
];

const HOW_HELP_LEARN = [
  {
    eyebrow: 'APPLY',
    title: 'Use it straight away',
    body: 'After a lesson you put the idea to work in your project, while it is still fresh.',
  },
  {
    eyebrow: 'STAY ON TRACK',
    title: 'Never wonder what is next',
    body: 'Milestones tell you exactly what to build next, so you do not get lost.',
  },
  {
    eyebrow: 'SHOW IT',
    title: 'Leave with proof',
    body: 'You finish with working projects you can share with people who hire.',
  },
];

const WALKTHROUGH_STEPS = [
  {
    num: 1,
    title: 'Set up your project',
    body: 'Open the starter and check it runs on your laptop.',
  },
  {
    num: 2,
    title: 'Build the first working version',
    body: 'Get a simple version working end to end.',
  },
  {
    num: 3,
    title: 'Improve it step by step',
    body: 'Each milestone adds one real capability.',
  },
  {
    num: 4,
    title: 'Test it and fix problems',
    body: 'Check your work and fix what breaks.',
  },
  {
    num: 5,
    title: 'Share it',
    body: 'Post your update and link your repo.',
  },
];

const ROADMAP_PROJECT_SUMMARIES: Record<string, string> = {
  'ai-engineer': 'Projects like chatting with your own documents.',
  'forward-deployed-engineer': 'Projects built around real customer workflows.',
  'ai-agents-developer': 'Projects where an agent finishes a multi-step job.',
  'ai-system-design-engineer': 'Projects where you design systems that scale.',
};

export default function ProjectsPage() {
  return (
    <>
      <PageMeta
        title="Projects | Pathwisse"
        description="Every roadmap is built around projects. Learn how a project works and how it teaches you."
      />

      <section
        className="pt-16 pb-10 sm:pt-20 sm:pb-12 text-center"
        style={{
          background:
            'radial-gradient(800px 320px at 50% 0%, #E9E5FF 0%, rgba(250,250,248,0) 70%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="mono-label text-[#7C7C88]">PROJECTS</div>
          <h1 className="mt-4 text-[40px] sm:text-[54px] font-semibold tracking-[-0.045em] leading-[1.05] text-ink max-w-[720px] mx-auto">
            You learn by building something real.
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18.5px] text-[#4A4A55] max-w-[580px] mx-auto leading-relaxed">
            Every roadmap is built around projects. Here is how a project works,
            and how it teaches you.
          </p>
        </div>
      </section>

      {/* How a project works */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-8">
        <SectionHeader title="How a project works" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_PROJECT_WORKS.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#E7E7E0] rounded-[22px] p-6"
            >
              <span
                className="w-10 h-10 rounded-[11px] text-white grid place-items-center font-bold text-[15px]"
                style={{ backgroundColor: step.color }}
              >
                {step.num}
              </span>
              <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink mt-5">
                {step.title}
              </h3>
              <p className="text-[14px] text-[#5A5A66] mt-2 leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How projects help you learn */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-10">
        <SectionHeader title="How projects help you learn" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HOW_HELP_LEARN.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#E7E7E0] rounded-[22px] p-7"
            >
              <div className="mono-label text-[10.5px] text-[#7C7C88]">
                {item.eyebrow}
              </div>
              <h3 className="text-[21px] font-semibold tracking-[-0.025em] text-ink mt-2.5">
                {item.title}
              </h3>
              <p className="text-[14.5px] text-[#5A5A66] mt-2 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* A project from start to finish */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-10">
        <SectionHeader
          title="A project from start to finish"
          rightText="SAMPLE WALK-THROUGH"
        />

        <div className="bg-white border border-[#E7E7E0] rounded-[22px] divide-y divide-[#EEEEE8]">
          {WALKTHROUGH_STEPS.map((step) => (
            <div key={step.num} className="flex items-start gap-4 px-6 py-5">
              <span className="w-8 h-8 rounded-[9px] bg-violet-tint text-violet grid place-items-center font-bold text-[13px] shrink-0 mt-0.5">
                {step.num}
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#5A5A66] mt-0.5">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects on every roadmap */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-10 pb-6">
        <SectionHeader title="Projects on every roadmap" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROADMAPS.map((rm) => (
            <Link
              key={rm.id}
              to={`/roadmaps/${rm.slug}#projects`}
              className="group bg-white border border-[#E7E7E0] rounded-[22px] overflow-hidden hover:-translate-y-0.5 transition-transform"
            >
              <div className="h-1.5" style={{ backgroundColor: rm.colour }} />
              <div className="p-6">
                <h3 className="text-[17px] font-semibold text-ink group-hover:text-violet transition-colors">
                  {rm.name}
                </h3>
                <p className="text-[13.5px] text-[#5A5A66] mt-2 leading-relaxed">
                  {ROADMAP_PROJECT_SUMMARIES[rm.slug]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
