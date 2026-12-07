import type { ToolItem } from '../data/tools';

interface ToolsMarqueeProps {
  tools: ToolItem[];
}

function buildRow(tools: ToolItem[], count: number, offset: number): ToolItem[] {
  if (tools.length === 0) return [];
  return Array.from({ length: count }, (_, idx) => tools[(idx + offset) % tools.length]);
}

function ToolTile({ tool }: { tool: ToolItem }) {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group w-[96px] sm:w-[104px] mr-5 sm:mr-6 shrink-0 text-center block text-inherit no-underline"
    >
      <div
        className="relative w-[96px] h-[96px] sm:w-[104px] sm:h-[104px] rounded-[26px] grid place-items-center transition-transform duration-200 group-hover:-translate-y-1"
        style={{
          backgroundColor: tool.iconPath ? tool.tint : '#F1F1EC',
          color: tool.iconPath ? tool.color : '#4A4A55',
        }}
      >
        {tool.iconPath ? (
          <svg
            viewBox="0 0 24 24"
            className="w-9 h-9 transition-transform duration-200 group-hover:-translate-y-1.5"
            fill="currentColor"
            role="img"
            aria-label={tool.iconTitle ?? tool.name}
          >
            <path d={tool.iconPath} />
          </svg>
        ) : (
          <span className="text-[20px] font-bold tracking-tight transition-transform duration-200 group-hover:-translate-y-1.5">
            {tool.initials}
          </span>
        )}
        <span className="mono-label text-[9.5px] absolute inset-x-0 bottom-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          OPEN
        </span>
      </div>
      <span className="block mt-2.5 text-[13.5px] font-semibold tracking-[-0.01em] text-ink truncate">
        {tool.name}
      </span>
    </a>
  );
}

export function ToolsMarquee({ tools }: ToolsMarqueeProps) {
  const rowConfigs = [
    { count: 8, offset: 0, reverse: false, maxWidth: 'max-w-[1060px]' },
    { count: 6, offset: 3, reverse: true, maxWidth: 'max-w-[820px]' },
    { count: 8, offset: 5, reverse: false, maxWidth: 'max-w-[1060px]' },
    { count: 6, offset: 7, reverse: true, maxWidth: 'max-w-[820px]' },
  ];

  return (
    <div className="flex flex-col items-center gap-6 py-3 overflow-hidden">
      {rowConfigs.map((cfg, rowIdx) => {
        const rowTools = buildRow(tools, cfg.count, cfg.offset);
        return (
          <div
            key={rowIdx}
            className={`marquee-row w-full ${cfg.maxWidth} overflow-hidden`}
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)',
              maskImage:
                'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)',
            }}
          >
            <div
              className={`marquee-track flex w-max ${
                cfg.reverse ? 'animate-marquee-right' : 'animate-marquee-left'
              }`}
            >
              {rowTools.map((tool, i) => (
                <ToolTile key={`${rowIdx}-a-${i}-${tool.id}`} tool={tool} />
              ))}
              {rowTools.map((tool, i) => (
                <ToolTile key={`${rowIdx}-b-${i}-${tool.id}`} tool={tool} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
