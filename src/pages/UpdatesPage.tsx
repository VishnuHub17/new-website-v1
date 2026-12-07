import { Link } from 'react-router-dom';
import { UPDATES } from '../data/professionals';
import { PageMeta } from '../components/PageMeta';

export default function UpdatesPage() {
  return (
    <>
      <PageMeta
        title="Updates | Pathwisse"
        description="Releases, new lessons and roadmap news from Pathwisse."
      />

      <section
        className="pt-16 pb-10 sm:pt-20 sm:pb-12 text-center"
        style={{
          background:
            'radial-gradient(800px 320px at 50% 0%, #E9E5FF 0%, rgba(250,250,248,0) 70%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="mono-label text-[#7C7C88]">UPDATES</div>
          <h1 className="mt-4 text-[40px] sm:text-[54px] font-semibold tracking-[-0.045em] leading-[1.05] text-ink">
            What is new in Pathwisse
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18.5px] text-[#4A4A55]">
            Releases, new lessons and roadmap news.
          </p>
        </div>
      </section>

      <section className="max-w-[760px] mx-auto px-5 sm:px-8 pb-8">
        <div className="mono-label text-center text-[#8A8A80] mb-6">
          DECEMBER 2026
        </div>

        <div className="space-y-4">
          {UPDATES.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E7E7E0] rounded-[20px] p-6 flex flex-col sm:flex-row sm:items-start gap-5"
            >
              <div
                className="w-full sm:w-[140px] h-[96px] rounded-[14px] shrink-0"
                style={{ background: item.gradient }}
                aria-hidden="true"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h2>
                  <span className="mono-label text-[10px] px-2.5 py-1 rounded-[6px] bg-[#F4F4EF] text-[#8A8A80] shrink-0">
                    {item.monthShort}
                  </span>
                </div>
                <p className="text-[14.5px] text-[#5A5A66] mt-1.5 leading-relaxed">
                  {item.summary}
                </p>
                <Link
                  to={item.href}
                  className="inline-flex items-center mt-3.5 mono-label text-[10px] px-3 py-1 rounded-full bg-violet-tint text-violet hover:bg-violet hover:text-white transition-colors"
                >
                  READ MORE →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mono-label text-[10px] text-center text-[#8A8A96] mt-8">
          Sample copy, edit before launch
        </div>
      </section>
    </>
  );
}
