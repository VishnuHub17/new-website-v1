import { ROADMAPS } from '../data/roadmaps';
import { PageMeta } from '../components/PageMeta';
import { RoadmapCard } from '../components/RoadmapCard';

export default function RoadmapsPage() {
  return (
    <>
      <PageMeta
        title="Roadmaps | Pathwisse"
        description="One complete roadmap for each AI role. Follow the main path, open a module, and pick up where you left off."
      />

      <section
        className="pt-16 pb-10 sm:pt-20 sm:pb-12 text-center"
        style={{
          background:
            'radial-gradient(800px 320px at 50% 0%, #E9E5FF 0%, rgba(250,250,248,0) 70%)',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="mono-label text-[#7C7C88]">ROADMAPS</div>
          <h1 className="mt-4 text-[42px] sm:text-[56px] font-semibold tracking-[-0.045em] leading-[1.04] text-ink">
            Find your path.
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18.5px] text-[#4A4A55] max-w-[560px] mx-auto leading-relaxed">
            One complete roadmap for each role. Follow the main path, open a
            module, and pick up exactly where you left off.
          </p>
        </div>
      </section>

      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROADMAPS.map((rm) => (
            <RoadmapCard key={rm.id} roadmap={rm} />
          ))}
        </div>

        <p className="text-center text-[14px] text-[#6B6B76] mt-10">
          New roadmaps launch here first. Your account works across all of them.
        </p>
      </section>
    </>
  );
}
