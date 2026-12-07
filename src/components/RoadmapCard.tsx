import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Cpu, Network, TrendingUp } from 'lucide-react';
import type { Roadmap } from '../data/roadmaps';

interface RoadmapCardProps {
  roadmap: Roadmap;
}

function RoadmapIcon({ iconName }: { iconName: Roadmap['iconName'] }) {
  const props = { className: 'w-9 h-9 text-ink', strokeWidth: 1.6 };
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

export function RoadmapCard({ roadmap }: RoadmapCardProps) {
  return (
    <Link
      to={`/roadmaps/${roadmap.slug}`}
      className="group rounded-[24px] p-6 sm:p-7 min-h-[370px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
      style={{ backgroundColor: roadmap.cardBg }}
    >
      <div className="flex items-start justify-between">
        <div className="pt-4 pl-1">
          <RoadmapIcon iconName={roadmap.iconName} />
        </div>
        <div className="text-right">
          <div className="text-[28px] font-medium leading-none tracking-[-0.03em] text-ink">
            {roadmap.orderLabel}
          </div>
          <div className="mono-label text-[9.5px] text-ink/75 mt-1">
            {roadmap.status === 'open' ? 'OPEN' : 'SOON'}
          </div>
        </div>
      </div>

      <div className="mt-auto pt-8">
        <h3 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.03em] leading-[1.12] text-ink">
          {roadmap.name}
        </h3>
        <p className="text-[13.5px] text-ink/80 mt-2 leading-snug">
          {roadmap.shortDesc}
        </p>

        <div className="flex items-center justify-between mt-5">
          <span className="mono-label text-[10px] text-ink/85">
            {roadmap.metaSummary}
          </span>
          <span className="w-8 h-8 rounded-full bg-white/80 grid place-items-center text-ink transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
