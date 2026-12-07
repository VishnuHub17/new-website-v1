import type { ReactNode } from 'react';
import { Button } from './Button';

interface LockZoneProps {
  title: string;
  body: string;
  isSoonRoadmap: boolean;
  children: ReactNode;
}

export function LockZone({
  title,
  body,
  isSoonRoadmap,
  children,
}: LockZoneProps) {
  return (
    <div className="relative mt-1">
      <div
        className="blur-[5px] opacity-55 pointer-events-none select-none max-h-[380px] overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(#000 55%, transparent)',
          maskImage: 'linear-gradient(#000 55%, transparent)',
        }}
        aria-hidden="true"
      >
        {children}
      </div>

      <div className="absolute left-1/2 top-14 -translate-x-1/2 w-[92%] max-w-[500px] bg-white border border-[#E1E1DA] rounded-[22px] p-7 text-center shadow-[0_30px_70px_rgba(30,30,60,0.16)]">
        <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-ink">
          {title}
        </h3>
        <p className="text-[14.5px] text-[#5A5A66] mt-2 mb-5 leading-relaxed">
          {body}
        </p>
        <div className="flex items-center justify-center gap-2.5">
          {isSoonRoadmap ? (
            <Button to="/signin" variant="green" size="md">
              Join the waitlist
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
    </div>
  );
}
