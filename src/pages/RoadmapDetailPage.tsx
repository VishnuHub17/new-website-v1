import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Bot, Cpu, Network, Play, TrendingUp } from 'lucide-react';
import { ROADMAPS, type Roadmap } from '../data/roadmaps';
import { getRoadmapTools } from '../data/tools';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';
import { SectionHeader } from '../components/SectionHeader';
import { Accordion } from '../components/Accordion';
import { LockZone } from '../components/LockZone';
import { ToolsMarquee } from '../components/ToolsMarquee';
import { FAQ } from '../components/FAQ';
import { ClosingBanner } from '../components/ClosingBanner';

const ANCHOR_TABS = [
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'outcomes', label: 'What you can do' },
  { id: 'projects', label: 'Projects' },
  { id: 'tools', label: 'Tools' },
  { id: 'faq', label: 'FAQ' },
] as const;

function HeroRoadmapIcon({ iconName }: { iconName: Roadmap['iconName'] }) {
  const props = { className: 'w-10 h-10 text-[#17171A]', strokeWidth: 1.7 };
  switch (iconName) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'trending':
      return <TrendingUp {...props} />;
    case 'bot':
      return <Bot {...props} />;
    case 'network':
      return <Network {...props} />;
  }
}

export default function RoadmapDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const roadmap = ROADMAPS.find((r) => r.slug === slug);

  const [activeTab, setActiveTab] = useState<string>('curriculum');
  const [openModules, setOpenModules] = useState<number[]>([1]);

  useEffect(() => {
    setOpenModules([1]);
    setActiveTab('curriculum');
  }, [slug]);

  const tools = useMemo(
    () => (roadmap ? getRoadmapTools(roadmap.toolIds) : []),
    [roadmap]
  );

  if (!roadmap) {
    return <Navigate to="/roadmaps" replace />;
  }

  const isSoon = roadmap.status === 'soon';
  const visibleModules = roadmap.modules.slice(0, 3);
  const lockedModules = roadmap.modules.slice(3);
  const allVisibleOpen = visibleModules.every((m) =>
    openModules.includes(m.number)
  );

  const toggleModule = (num: number) => {
    setOpenModules((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const toggleExpandAll = () => {
    if (allVisibleOpen) {
      setOpenModules([]);
    } else {
      setOpenModules(visibleModules.map((m) => m.number));
    }
  };

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 128;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <PageMeta
        title={`${roadmap.name} Roadmap | Pathwisse`}
        description={roadmap.heroDesc}
      />

      {/* Sticky anchor tabs */}
      <div className="sticky top-16 z-30 bg-[#FAFAF8]/92 backdrop-blur-md border-b border-[#ECECE6]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 h-14 flex items-center gap-1.5 overflow-x-auto">
          {ANCHOR_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollToSection(tab.id)}
              className={`h-9 px-4 rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-ink text-white'
                  : 'text-[#4A4A55] hover:bg-[#EFEFE9]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <div className="ml-auto pl-3 shrink-0">
            <Button to="/signin" variant="green" size="sm">
              {isSoon ? 'Join waitlist' : 'Start free'}
            </Button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-14 pb-12 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
        <div>
          <div className="mono-label text-[#8A8A80] mb-5">
            ROADMAPS / {roadmap.name.toUpperCase()}
          </div>

          <div
            className="w-[84px] h-[84px] rounded-[22px] grid place-items-center"
            style={{ backgroundColor: roadmap.tint }}
          >
            <HeroRoadmapIcon iconName={roadmap.iconName} />
          </div>

          <h1 className="mt-6 text-[44px] sm:text-[62px] font-semibold tracking-[-0.045em] leading-[1.02] text-ink">
            {roadmap.name}
          </h1>

          <p className="mt-4 text-[17.5px] sm:text-[18.5px] text-[#4A4A55] max-w-[540px] leading-relaxed">
            {roadmap.heroDesc}
          </p>

          <div className="flex flex-wrap gap-7 sm:gap-9 my-7">
            <div>
              <b className="block text-[28px] sm:text-[30px] font-bold tracking-[-0.03em] text-ink">
                {roadmap.moduleCount}
              </b>
              <span className="text-[13px] text-[#6B6B76]">modules</span>
            </div>
            <div>
              <b className="block text-[28px] sm:text-[30px] font-bold tracking-[-0.03em] text-ink">
                {roadmap.lessonCount}
              </b>
              <span className="text-[13px] text-[#6B6B76]">lessons</span>
            </div>
            <div>
              <b className="block text-[28px] sm:text-[30px] font-bold tracking-[-0.03em] text-ink">
                {roadmap.stepsPerLesson}
              </b>
              <span className="text-[13px] text-[#6B6B76]">steps per lesson</span>
            </div>
            <div>
              <b className="block text-[28px] sm:text-[30px] font-bold tracking-[-0.03em] text-ink">
                {roadmap.freeLessonsOrProjectsCount}
              </b>
              <span className="text-[13px] text-[#6B6B76]">
                {roadmap.freeLessonsOrProjectsLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button to="/signin" variant="green" size="lg">
              {isSoon ? 'Join the waitlist →' : 'Start free lessons →'}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('curriculum')}
            >
              See the curriculum
            </Button>
          </div>

          {isSoon && (
            <p className="mt-3 text-[13px] text-[#6B6B76]">
              Coming soon. We will email you when it opens.
            </p>
          )}
        </div>

        {/* Your path at a glance */}
        <div className="bg-white border border-[#E7E7E0] rounded-[24px] p-7 shadow-[0_30px_60px_rgba(40,40,60,0.09)]">
          <div className="mono-label text-[#7C7C88] mb-3">
            Your path at a glance
          </div>
          <div className="divide-y divide-transparent">
            {roadmap.modules.map((mod, idx) => (
              <div
                key={mod.number}
                className="relative flex items-center gap-3.5 py-2.5"
              >
                {idx < roadmap.modules.length - 1 && (
                  <span
                    className="absolute left-[16px] top-[44px] h-[18px] w-[2px] bg-[#E3E3DC]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className="relative z-10 w-[34px] h-[34px] rounded-[10px] grid place-items-center font-extrabold text-[13.5px] shrink-0"
                  style={{
                    backgroundColor: mod.badgeTint,
                    color: mod.badgeColor,
                  }}
                >
                  {mod.number}
                </span>
                <span className="text-[15px] font-bold text-ink">
                  {mod.title}
                </span>
                <span className="ml-auto mono-label text-[10px] text-[#8A8A80]">
                  {mod.lessonCount} LESSONS
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section
        id="curriculum"
        className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-10 pb-8"
      >
        <SectionHeader
          title="The curriculum"
          rightText={roadmap.curriculumSubhead}
        />

        {/* Gate banner */}
        <div
          className="rounded-[18px] border border-[#DDD8FA] px-6 py-4 mb-5 flex flex-col sm:flex-row sm:items-center gap-4"
          style={{
            background: 'linear-gradient(135deg, #F3F0FF, #EAF2FF)',
          }}
        >
          <div>
            <b className="text-[16px] font-bold text-ink block">
              {roadmap.gateBannerTitle}
            </b>
            <p className="text-[14px] text-[#4A4A55] mt-0.5">
              {roadmap.gateBannerBody}
            </p>
          </div>
          <div className="sm:ml-auto flex items-center gap-2.5 shrink-0">
            {isSoon ? (
              <Button to="/signin" variant="green" size="md">
                Join the waitlist →
              </Button>
            ) : (
              <>
                <Button to="/signin" variant="green" size="md">
                  Start free
                </Button>
                <Button to="/signin" variant="outline" size="md">
                  Log in
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="flex justify-end mb-3.5">
          <button
            type="button"
            onClick={toggleExpandAll}
            className="h-8 px-4 rounded-full border border-[#E3E3DC] bg-white text-[13px] font-semibold text-ink hover:bg-[#F5F5F0]"
          >
            {allVisibleOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        {visibleModules.map((mod) => (
          <Accordion
            key={mod.number}
            module={mod}
            isOpen={openModules.includes(mod.number)}
            onToggle={() => toggleModule(mod.number)}
            isSoonRoadmap={isSoon}
          />
        ))}

        {lockedModules.length > 0 && (
          <LockZone
            title={roadmap.lockTitle}
            body={roadmap.lockBody}
            isSoonRoadmap={isSoon}
          >
            {lockedModules.map((mod) => (
              <Accordion
                key={mod.number}
                module={mod}
                isOpen={false}
                onToggle={() => undefined}
                isSoonRoadmap={isSoon}
              />
            ))}
          </LockZone>
        )}
      </section>

      {/* What you will be able to do */}
      <section
        id="outcomes"
        className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-12 pb-6"
      >
        <SectionHeader
          title="What you will be able to do"
          rightText="Plain outcomes, not buzzwords."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roadmap.outcomes.map((outcome) => (
            <div
              key={outcome}
              className="bg-white border border-[#E7E7E0] rounded-[16px] px-5 py-5 flex items-start gap-3 text-[15px] font-semibold text-ink leading-snug"
            >
              <span className="text-roadmap-green font-extrabold">✓</span>
              <span>{outcome}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How every lesson works */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-14 pb-6">
        <SectionHeader
          title="How every lesson works"
          rightText="The same three steps, every time."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative h-[250px] sm:h-[270px] rounded-[22px] bg-[#17171A] grid place-items-center text-white">
            <div className="w-16 h-16 rounded-full bg-white text-[#17171A] grid place-items-center shadow-lg">
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </div>
            <div className="absolute left-6 right-6 bottom-5 h-1.5 rounded-full bg-[#3A3A44] overflow-hidden">
              <div className="h-full w-1/3 bg-cta rounded-full" />
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-[12px] bg-violet text-white grid place-items-center font-bold shrink-0">
                1
              </span>
              <div>
                <h3 className="text-[18px] font-semibold text-ink">Watch</h3>
                <p className="text-[14.5px] text-[#5A5A66] mt-0.5">
                  {isSoon
                    ? 'A short video with a written summary.'
                    : 'A short video with a written summary you can revise in minutes.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-[12px] bg-roadmap-green text-white grid place-items-center font-bold shrink-0">
                2
              </span>
              <div>
                <h3 className="text-[18px] font-semibold text-ink">Try</h3>
                <p className="text-[14.5px] text-[#5A5A66] mt-0.5">
                  Practice straight after, while the idea is fresh.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-[12px] bg-roadmap-orange text-white grid place-items-center font-bold shrink-0">
                3
              </span>
              <div>
                <h3 className="text-[18px] font-semibold text-ink">Build</h3>
                <p className="text-[14.5px] text-[#5A5A66] mt-0.5">
                  {isSoon
                    ? 'Apply it in a project on your laptop.'
                    : 'Apply it in a project on your laptop. Milestones show in your updates feed.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects you will build */}
      <section
        id="projects"
        className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-14 pb-6"
      >
        <SectionHeader
          title="Projects you will build"
          rightText={roadmap.projectsNote}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {roadmap.projects.map((proj) => (
            <div
              key={proj.title}
              className="bg-white border border-[#E7E7EE] rounded-[20px] overflow-hidden"
            >
              <div
                className="h-[148px] relative overflow-hidden"
                style={{ background: proj.gradient }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(255,255,255,0.45) 1.5px, transparent 1.6px)',
                    backgroundSize: '18px 18px',
                  }}
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="mono-label text-[10px] px-2.5 py-1 rounded-[6px] bg-violet-tint text-violet">
                    {proj.tag}
                  </span>
                  <span className="mono-label text-[10px] text-[#7C7C88]">
                    {proj.statusLabel}
                  </span>
                </div>
                <h3 className="text-[18px] font-bold tracking-[-0.015em] text-ink mt-3">
                  {proj.title}
                </h3>
                <p className="text-[14px] text-[#5A5A66] mt-1.5 leading-relaxed">
                  {proj.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools you will learn */}
      <section
        id="tools"
        className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-14 pb-6"
      >
        <SectionHeader
          title="Tools you will learn"
          rightText="The main tools on this roadmap. Click any tool to open it. Sample list, final tools follow the curriculum."
        />

        <ToolsMarquee tools={tools} />
      </section>

      {/* Questions */}
      <section
        id="faq"
        className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-14 pb-8"
      >
        <SectionHeader title="Questions" />
        <FAQ items={roadmap.faq} />
      </section>

      {/* Closing banner */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-6 pb-4">
        <ClosingBanner
          title={roadmap.closingTitle}
          body={roadmap.closingBody}
          isSoonRoadmap={isSoon}
        />
      </section>
    </>
  );
}
