import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, FileText, Map, Play, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { ROADMAPS } from '../data/roadmaps';
import { PLANS } from '../data/plans';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';
import { SectionHeader } from '../components/SectionHeader';
import { RoadmapCard } from '../components/RoadmapCard';
import { FAQ } from '../components/FAQ';
import { RotatingRole } from '../components/RotatingRole';

const HOME_FAQ = [
  {
    question: 'Where should I start?',
    answer:
      'Start free with AI Engineer. Preview lessons in every module, then pick the path you want.',
  },
  {
    question: 'Do I need to know AI already?',
    answer:
      'No. The AI Engineer roadmap starts with Python fundamentals and guides you step by step into RAG systems and agents.',
  },
  {
    question: 'Can I use it before paying?',
    answer:
      'Yes. You can create a free account to open the free lessons in every module and explore the community before upgrading.',
  },
  {
    question: 'Do I need a laptop?',
    answer:
      'You can watch lessons on any device, and you will want a laptop for building and running the hands-on projects.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Annual access is a single yearly plan. Payment integration will connect directly from the pricing and sign-in flow.',
  },
];

const CAMPUS_BADGES = [
  'COLLEGE LOGO',
  'COLLEGE LOGO',
  'COLLEGE LOGO',
  'PARTNER LOGO',
  'COLLEGE LOGO',
  'PARTNER LOGO',
  'COLLEGE LOGO',
];

const EVERYTHING_ELSE = [
  {
    num: '01',
    label: 'BUILD',
    title: 'Projects',
    subtitle: 'Real, on your laptop',
    bg: '#F49A3E',
    to: '/projects',
    icon: Code2,
  },
  {
    num: '02',
    label: 'PEOPLE',
    title: 'Community',
    subtitle: 'Learn from professionals',
    bg: '#FFFFFF',
    border: '#E5E5DF',
    to: '/community',
    icon: Users,
  },
  {
    num: '03',
    label: 'PATHS',
    title: 'Roadmaps',
    subtitle: 'Learn in order',
    bg: '#6CC995',
    to: '/roadmaps',
    icon: Map,
  },
  {
    num: '04',
    label: 'READ',
    title: 'Learning blogs',
    subtitle: 'Short guides to learn from',
    bg: '#C8AEF7',
    to: '/blogs',
    icon: FileText,
  },
];

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <PageMeta
        title="Pathwisse | Become an AI engineer one step at a time"
        description="Roadmaps, video lessons, practice and real projects, with a community on the same path."
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24"
        style={{
          background:
            'radial-gradient(600px 340px at 15% 75%, rgba(207, 224, 255, 0.55), transparent 70%), radial-gradient(600px 340px at 85% 75%, rgba(207, 224, 255, 0.5), transparent 70%), radial-gradient(700px 360px at 50% 10%, rgba(232, 228, 255, 0.55), #FAFAF8 75%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 relative text-center">
          {/* Floating cards on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="hidden lg:block absolute left-2 top-24 bg-white border border-[#E7E7E0] rounded-[14px] px-4 py-3 text-left shadow-[0_18px_40px_rgba(40,40,60,0.08)]"
          >
            <div className="text-[12.5px] font-semibold text-ink">
              Lesson 5 . Functions and scope
            </div>
            <div className="mono-label text-[9.5px] text-[#8A8A96] mt-1">
              WATCH . TRY . BUILD
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="hidden lg:block absolute right-6 top-16 bg-white border border-[#E7E7E0] rounded-[14px] px-4 py-3 text-left shadow-[0_18px_40px_rgba(40,40,60,0.08)]"
          >
            <div className="mono-label text-[9.5px] text-[#8A8A96]">
              PROJECT
            </div>
            <div className="text-[12.5px] font-semibold text-ink mt-0.5">
              Milestone 2 reached ✓
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="hidden lg:block absolute right-14 bottom-2 bg-white border border-[#E7E7E0] rounded-[14px] px-4 py-3 text-left shadow-[0_18px_40px_rgba(40,40,60,0.08)]"
          >
            <div className="mono-label text-[9.5px] text-[#8A8A96]">
              COMMUNITY
            </div>
            <div className="text-[12.5px] font-semibold text-ink mt-0.5">
              Request accepted
            </div>
          </motion.div>

          <Link
            to="/roadmaps/ai-engineer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E3F8] text-[12.5px] font-semibold text-[#3A3A44] shadow-sm hover:border-violet/40 transition-colors"
          >
            <span className="mono-label text-[10px] bg-roadmap-red text-white px-2 py-0.5 rounded-[5px]">
              LIVE
            </span>
            <span>AI Engineer is open</span>
            <span className="text-violet">Start the course →</span>
          </Link>

          <h1 className="mt-7 text-[44px] sm:text-[62px] lg:text-[72px] font-semibold tracking-[-0.045em] leading-[1.02] text-ink max-w-[920px] mx-auto">
            <RotatingRole />
            <br />
            <span aria-hidden="true">one step at a time.</span>
          </h1>

          <p className="mt-5 text-[17px] sm:text-[18.5px] text-[#4A4A55] max-w-[540px] mx-auto leading-relaxed">
            Roadmaps, video lessons, practice and real projects, with a community
            on the same path.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/signin" variant="primary" size="lg">
              Start learning free →
            </Button>
            <Button href="#how-it-works" variant="outline" size="lg">
              <Play className="w-3.5 h-3.5" />
              See how it works
            </Button>
          </div>
        </div>
      </section>

      {/* Choose where to start */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-10 pb-8">
        <SectionHeader
          eyebrow="PICK YOUR PATH"
          title="Choose where to start"
          rightText="CLICK A ROADMAP TO SEE WHAT IS INSIDE"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROADMAPS.map((rm) => (
            <RoadmapCard key={rm.id} roadmap={rm} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="mono-label text-[10.5px] text-[#8A8A96] mb-4">
            SHARED AROUND CAMPUSES
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CAMPUS_BADGES.map((label, i) => (
              <span
                key={`${label}-${i}`}
                className="mono-label text-[10px] text-[#9A9A90] h-9 px-4 rounded-xl border border-dashed border-[#D2D2C8] inline-flex items-center"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How every lesson works */}
      <section
        id="how-it-works"
        className="max-w-[1180px] mx-auto px-5 sm:px-8 py-14"
      >
        <SectionHeader
          title="How every lesson works"
          rightText="WATCH . TRY . BUILD"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E7E7E0] rounded-[22px] p-7">
            <span className="w-10 h-10 rounded-[11px] bg-violet text-white grid place-items-center font-bold text-[16px]">
              1
            </span>
            <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink mt-5">
              Watch
            </h3>
            <p className="text-[14.5px] text-[#5A5A66] mt-1.5">
              Short video with a written summary.
            </p>
          </div>

          <div className="bg-white border border-[#E7E7E0] rounded-[22px] p-7">
            <span className="w-10 h-10 rounded-[11px] bg-roadmap-green text-white grid place-items-center font-bold text-[16px]">
              2
            </span>
            <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink mt-5">
              Try
            </h3>
            <p className="text-[14.5px] text-[#5A5A66] mt-1.5">
              Practice while the idea is fresh.
            </p>
          </div>

          <div className="bg-white border border-[#E7E7E0] rounded-[22px] p-7">
            <span className="w-10 h-10 rounded-[11px] bg-roadmap-orange text-white grid place-items-center font-bold text-[16px]">
              3
            </span>
            <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink mt-5">
              Build
            </h3>
            <p className="text-[14.5px] text-[#5A5A66] mt-1.5">
              Apply it in a project, on your laptop.
            </p>
          </div>
        </div>
      </section>

      {/* Manifesto + Corkboard */}
      <section
        className="py-16"
        style={{
          background:
            'linear-gradient(180deg, #FAFAF8 0%, #F4EBDD 50%, #FAFAF8 100%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[32px] sm:text-[38px] font-semibold tracking-[-0.035em] leading-[1.12] text-ink">
              Pathwisse is not just courses.
              <br />
              It is a path to being hired.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#3A3A44] mt-5">
              It brings lessons, real projects and a community into one place, so
              you always know the next step.
            </p>
            <p className="text-[16px] leading-[1.65] text-[#3A3A44] mt-4">
              You can start with free lessons and move at your own speed. The
              point is to build real skill and show it.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-[14px] font-semibold">
              <Link to="/roadmaps" className="underline text-ink hover:text-violet">
                Explore roadmaps
              </Link>
              <Link to="/pricing" className="underline text-ink hover:text-violet">
                See pricing
              </Link>
            </div>
          </div>

          <div
            className="relative h-[340px] sm:h-[380px] rounded-[20px] bg-[#B98350] border-[10px] border-[#D9A671] shadow-[0_30px_60px_rgba(90,60,20,0.28)] overflow-hidden"
            aria-label="Pathwisse pillars: Lessons, Projects, Community"
          >
            <div className="absolute left-8 top-8 sm:left-12 sm:top-10 w-[160px] rounded-[8px] bg-[#F7E78B] p-4 shadow-md -rotate-3">
              <div className="text-[13px] font-bold text-ink">01 Lessons</div>
              <div className="mono-label text-[9.5px] text-[#555] mt-1">
                watch . try . build
              </div>
            </div>

            <div className="absolute right-8 top-12 sm:right-14 sm:top-12 w-[160px] rounded-[8px] bg-white p-4 shadow-md rotate-3">
              <div className="text-[13px] font-bold text-ink">02 Projects</div>
              <div className="mono-label text-[9.5px] text-[#555] mt-1">
                Milestones
              </div>
            </div>

            <div className="absolute left-12 bottom-10 sm:left-16 sm:bottom-12 w-[170px] rounded-[8px] bg-[#CBE3FF] p-4 shadow-md -rotate-2">
              <div className="text-[13px] font-bold text-ink">03 Community</div>
              <div className="mono-label text-[9.5px] text-[#555] mt-1">
                talk to professionals
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Everything else on Pathwisse */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-12">
        <SectionHeader title="Everything else on Pathwisse" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EVERYTHING_ELSE.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-[22px] p-6 min-h-[280px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                style={{
                  backgroundColor: item.bg,
                  border: item.border ? `1px solid ${item.border}` : undefined,
                }}
              >
                <div className="flex items-start justify-between">
                  <Icon className="w-7 h-7 text-ink" strokeWidth={1.6} />
                  <div className="text-right">
                    <div className="text-[26px] font-medium leading-none tracking-[-0.03em] text-ink">
                      {item.num}
                    </div>
                    <div className="mono-label text-[9.5px] text-ink/70 mt-1">
                      {item.label}
                    </div>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2 pt-8">
                  <div>
                    <h3 className="text-[24px] font-semibold tracking-[-0.03em] text-ink">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-ink/75 mt-1">{item.subtitle}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/80 border border-black/5 grid place-items-center text-ink shrink-0 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Simple pricing */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-12">
        <SectionHeader
          title="Simple pricing"
          rightLinkLabel="Full pricing →"
          rightLinkTo="/pricing"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-[24px] p-8 flex flex-col justify-between ${
                plan.highlighted
                  ? 'border-2 border-violet'
                  : 'border border-[#E7E7E0]'
              }`}
            >
              <div>
                <div className="mono-label text-[#7C7C88]">{plan.id.toUpperCase()}</div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-[42px] font-bold tracking-[-0.03em] text-ink">
                    {plan.priceDisplay}
                  </span>
                  {plan.periodLabel && (
                    <span className="text-[15px] text-[#6B6B76]">
                      {plan.periodLabel}
                    </span>
                  )}
                </div>

                <ul className="mt-6 space-y-2.5">
                  {plan.homeFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-[15px] text-[#3A3A44]"
                    >
                      <span className="text-violet font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  to="/signin"
                  variant={plan.highlighted ? 'green' : 'outline'}
                  size="md"
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12">
        <div>
          <div className="mono-label text-[#7C7C88] mb-2">FAQ</div>
          <h2 className="text-[32px] sm:text-[36px] font-semibold tracking-[-0.035em] leading-[1.1] text-ink">
            Questions people ask before joining.
          </h2>
        </div>

        <FAQ items={HOME_FAQ} defaultOpenIndex={0} />
      </section>

      {/* Newsletter */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-6 pb-4">
        <div className="border-t border-[#E3E3DC] pt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[14.5px] font-medium text-ink">
            One short email a week. New lessons and roadmap news.
          </p>

          {subscribed ? (
            <div className="text-[14px] font-semibold text-roadmap-green">
              Subscribed (UI preview only). Thanks for joining.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="h-11 w-full sm:w-[270px] rounded-[11px] border border-[#D9D9D0] bg-white px-4 text-[14px] text-ink placeholder:text-[#9A9A90]"
              />
              <Button type="submit" variant="primary" size="md">
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
