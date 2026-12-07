import { ChevronDown, Lock } from 'lucide-react';
import type { RoadmapModule } from '../data/roadmaps';

interface AccordionProps {
  module: RoadmapModule;
  isOpen: boolean;
  onToggle: () => void;
  isSoonRoadmap: boolean;
}

export function Accordion({
  module,
  isOpen,
  onToggle,
  isSoonRoadmap,
}: AccordionProps) {
  const panelId = `module-panel-${module.number}`;
  const headerId = `module-header-${module.number}`;

  return (
    <div className="bg-white border border-[#E7E7E0] rounded-[24px] mb-4 overflow-hidden">
      <button
        id={headerId}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-5 px-5 sm:px-7 py-5 sm:py-6 text-left hover:bg-[#FBFBFF] transition-colors"
      >
        <span
          className="w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-[16px] grid place-items-center text-[24px] sm:text-[28px] font-semibold tracking-[-0.04em] shrink-0"
          style={{
            backgroundColor: module.badgeTint,
            color: module.badgeColor,
          }}
        >
          {module.number}
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.03em] text-ink">
            {module.title}
          </h3>
          <p className="text-[14px] text-[#5A5A66] mt-0.5">{module.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 ml-auto shrink-0">
          <span className="mono-label text-[10.5px] bg-[#F4F4EF] text-[#4A4A55] px-2.5 py-1.5 rounded-[7px]">
            {module.lessonCount} LESSONS
          </span>
          {!isSoonRoadmap && module.freeCount > 0 && (
            <span className="mono-label text-[10.5px] bg-[#F4F4EF] text-[#4A4A55] px-2.5 py-1.5 rounded-[7px]">
              {module.freeCount} FREE
            </span>
          )}
          <span className="w-8 h-8 rounded-lg border border-[#ECECE6] bg-white grid place-items-center text-[#5A5A66]">
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </span>
        </div>
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className="border-t border-[#EEEEE8] grid grid-cols-1 lg:grid-cols-[0.8fr_1.4fr]"
        >
          <div className="p-6 sm:px-7 bg-[#FBFBF8] border-b lg:border-b-0 lg:border-r border-[#EEEEE8]">
            {module.youWillLearn ? (
              <>
                <div className="mono-label text-[#7C7C88] mb-3">
                  You will learn
                </div>
                <ul className="space-y-2.5">
                  {module.youWillLearn.map((item) => (
                    <li
                      key={item}
                      className="text-[14.5px] font-semibold text-[#2E2E36] flex items-start gap-2"
                    >
                      <span className="text-ink">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {module.youWillBuild && (
                  <div className="mt-6 pt-4 border-t border-dashed border-[#DADAD2]">
                    <div className="mono-label text-[#7C7C88]">
                      You will build
                    </div>
                    <div className="text-[15.5px] font-bold text-ink mt-1.5">
                      {module.youWillBuild}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="mono-label text-[#7C7C88] mb-2">
                  What this covers
                </div>
                <p className="text-[14.5px] text-[#3A3A44] leading-relaxed">
                  {module.whatThisCovers}
                </p>
              </>
            )}
          </div>

          <div className="divide-y divide-[#F3F3EE]">
            {module.lessons.map((lesson) => {
              const isLocked = lesson.status === 'annual';
              return (
                <div
                  key={lesson.number}
                  className={`flex items-center gap-3.5 px-6 py-3.5 text-[14.5px] ${
                    isLocked ? 'text-[#8A8A92]' : 'text-ink'
                  }`}
                >
                  <span className="w-6 h-6 rounded-[8px] bg-[#F4F4EF] grid place-items-center text-[11.5px] font-semibold text-[#6B6B76] shrink-0">
                    {lesson.number}
                  </span>
                  <span className="font-medium truncate">{lesson.title}</span>
                  <span
                    className={`hidden sm:inline ml-auto text-[11px] tracking-[4px] ${
                      isLocked ? 'text-[#C8C8BE]' : 'text-[#B0B0A6]'
                    }`}
                    aria-hidden="true"
                  >
                    ▶ ✎ ⚒
                  </span>
                  <span className="ml-auto sm:ml-2 shrink-0">
                    {lesson.status === 'free' && (
                      <span className="mono-label text-[10px] px-2.5 py-1 rounded-[6px] bg-violet-tint text-violet">
                        Free . log in
                      </span>
                    )}
                    {lesson.status === 'annual' && (
                      <span className="mono-label text-[10px] inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#F4F4EF] text-[#8A8A80]">
                        <Lock className="w-2.5 h-2.5" />
                        Annual
                      </span>
                    )}
                    {lesson.status === 'planned' && (
                      <span className="mono-label text-[10px] px-2.5 py-1 rounded-[6px] bg-[#F4F4EF] text-[#8A8A80]">
                        Planned
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
