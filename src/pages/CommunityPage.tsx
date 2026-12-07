import { Link } from 'react-router-dom';
import { COMMUNITY_QUESTIONS, PROFESSIONALS } from '../data/professionals';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

const COMMUNITY_FEATURES = [
  {
    num: 1,
    bg: '#CFE0FF',
    color: '#2F6BFF',
    title: 'Meet professionals',
    body: 'Connect with people already working in the roles you want.',
  },
  {
    num: 2,
    bg: '#FFDDC4',
    color: '#F97316',
    title: 'Take guidance',
    body: 'Ask about careers, projects and what to learn next.',
  },
  {
    num: 3,
    bg: '#CDEFD9',
    color: '#16A34A',
    title: 'Chat directly',
    body: 'Message people one to one after a request is accepted.',
  },
  {
    num: 4,
    bg: '#E6DCFA',
    color: '#5B4BF0',
    title: 'Learn with peers',
    body: 'Follow the feed and see what others on your roadmap are building.',
  },
];

const SAFETY_RULES = [
  'Chat only after a request is accepted',
  'Groups are made only by the Pathwisse team',
  'The directory is scoped to your roadmap',
  '18 and over',
];

export default function CommunityPage() {
  return (
    <>
      <PageMeta
        title="Community | Pathwisse"
        description="Meet working professionals, ask them for guidance and chat with them directly."
      />

      <section
        className="pt-16 pb-10 sm:pt-20 sm:pb-12 text-center"
        style={{
          background:
            'radial-gradient(800px 320px at 50% 0%, #E9E5FF 0%, rgba(250,250,248,0) 70%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="mono-label text-[#7C7C88]">COMMUNITY</div>
          <h1 className="mt-4 text-[40px] sm:text-[54px] font-semibold tracking-[-0.045em] leading-[1.05] text-ink max-w-[780px] mx-auto">
            Learn with people who already work in the field.
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18.5px] text-[#4A4A55] max-w-[600px] mx-auto leading-relaxed">
            Meet working professionals, ask them for guidance and chat with them
            directly. Get direction from your community, not just from videos.
          </p>
        </div>
      </section>

      {/* 3-card preview */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Meet professionals */}
          <div className="bg-white border border-[#E7E7E0] rounded-[24px] p-6 shadow-[0_20px_40px_rgba(40,40,60,0.06)]">
            <div className="mono-label text-[#7C7C88]">MEET PROFESSIONALS</div>
            <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-ink mt-2">
              Find people in your field
            </h2>
            <p className="text-[14px] text-[#5A5A66] mt-1.5 leading-relaxed">
              Browse working professionals on your roadmap and send a request to
              connect.
            </p>

            <div className="mt-5 divide-y divide-[#F0F0EA]">
              {PROFESSIONALS.map((prof) => (
                <div key={prof.id} className="flex items-center gap-3 py-3">
                  <span
                    className="w-9 h-9 rounded-full text-white grid place-items-center font-bold text-[13px] shrink-0"
                    style={{ backgroundColor: prof.avatarColor }}
                  >
                    {prof.initial}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-ink">
                      {prof.role}
                    </div>
                    <div className="text-[12px] text-[#6B6B76]">
                      {prof.status}
                    </div>
                  </div>
                  <Link
                    to="/signin"
                    className="ml-auto mono-label text-[10px] px-3 py-1.5 rounded-full border border-[#DDD8FA] bg-[#F6F5FF] text-violet hover:bg-violet hover:text-white transition-colors"
                  >
                    CONNECT
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Get direction */}
          <div className="bg-white border border-[#E7E7E0] rounded-[24px] p-6 shadow-[0_20px_40px_rgba(40,40,60,0.06)]">
            <div className="mono-label text-[#7C7C88]">GET DIRECTION</div>
            <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-ink mt-2">
              Ask and learn from answers
            </h2>
            <p className="text-[14px] text-[#5A5A66] mt-1.5 leading-relaxed">
              Post a question in the feed. People further along your path reply.
            </p>

            <div className="mt-5 divide-y divide-[#F0F0EA]">
              {COMMUNITY_QUESTIONS.map((item) => (
                <div key={item.id} className="py-3.5">
                  <div className="text-[14.5px] font-semibold text-ink">
                    {item.question}
                  </div>
                  <div className="text-[12.5px] text-[#6B6B76] mt-1">
                    {item.repliesCount} replies . {item.roadmapLabel}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat directly */}
          <div className="bg-white border border-[#E7E7E0] rounded-[24px] p-6 shadow-[0_20px_40px_rgba(40,40,60,0.06)] flex flex-col">
            <div className="mono-label text-[#7C7C88]">CHAT DIRECTLY</div>
            <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-ink mt-2">
              Talk one to one
            </h2>
            <p className="text-[14px] text-[#5A5A66] mt-1.5 leading-relaxed">
              Once a request is accepted, you can message each other.
            </p>

            <div className="mt-5 space-y-3 flex-1 flex flex-col justify-end">
              <div className="self-end max-w-[85%] rounded-[14px] bg-violet text-white px-4 py-2.5 text-[13px] leading-snug">
                Hi, I am working on my first project. Can I ask you something?
              </div>
              <div className="self-start max-w-[85%] rounded-[14px] bg-[#F2F2EC] text-ink px-4 py-2.5 text-[13px] leading-snug">
                Of course. What are you stuck on?
              </div>
              <div className="mt-2 h-10 rounded-xl border border-[#E3E3DC] px-3.5 flex items-center text-[13px] text-[#9A9A90]">
                Write a message
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What you can do in the community */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-12">
        <SectionHeader
          title="What you can do in the community"
          rightText="SAMPLE CONTENT"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMMUNITY_FEATURES.map((feat) => (
            <div
              key={feat.num}
              className="bg-white border border-[#E7E7E0] rounded-[22px] p-6"
            >
              <span
                className="w-10 h-10 rounded-[11px] grid place-items-center font-bold text-[15px]"
                style={{ backgroundColor: feat.bg, color: feat.color }}
              >
                {feat.num}
              </span>
              <h3 className="text-[18px] font-semibold text-ink mt-5">
                {feat.title}
              </h3>
              <p className="text-[14px] text-[#5A5A66] mt-1.5 leading-relaxed">
                {feat.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Built to be safe */}
      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-4 pb-6">
        <SectionHeader title="Built to be safe" />
        <div className="bg-white border border-[#E7E7E0] rounded-[22px] divide-y divide-[#EEEEE8]">
          {SAFETY_RULES.map((rule) => (
            <div
              key={rule}
              className="px-6 py-4 text-[15px] font-semibold text-ink"
            >
              {rule}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
