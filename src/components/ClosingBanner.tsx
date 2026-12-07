import { ArrowRight } from 'lucide-react';
import { Button } from './Button';

interface ClosingBannerProps {
  title: string;
  body: string;
  isSoonRoadmap: boolean;
}

export function ClosingBanner({
  title,
  body,
  isSoonRoadmap,
}: ClosingBannerProps) {
  return (
    <div
      className="rounded-[26px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-white"
      style={
        isSoonRoadmap
          ? { backgroundColor: '#222226' }
          : { background: 'linear-gradient(135deg, #5B4BF0, #8A7DFF)' }
      }
    >
      <div>
        <h2 className="text-[30px] sm:text-[38px] font-semibold tracking-[-0.04em] leading-[1.08] max-w-[540px]">
          {title}
        </h2>
        <p className="text-[15px] text-white/85 mt-2.5">{body}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        {isSoonRoadmap ? (
          <>
            <Button to="/signin" variant="green" size="md">
              Join waitlist
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              to="/roadmaps/ai-engineer"
              variant="ghost"
              size="md"
              className="bg-white/10 hover:bg-white/20"
            >
              Start AI Engineer free
            </Button>
          </>
        ) : (
          <>
            <Button to="/signin" variant="green" size="md">
              Start free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/pricing" variant="ghost" size="md">
              See pricing
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
