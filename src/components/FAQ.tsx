import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FaqItem[];
  defaultOpenIndex?: number;
}

export function FAQ({ items, defaultOpenIndex = -1 }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number>(defaultOpenIndex);

  return (
    <div className="divide-y divide-[#E7E7EE] border-t border-b border-[#E7E7EE]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left"
            >
              <span className="text-[16px] sm:text-[17px] font-semibold text-ink">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#6B6B76] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="pb-5 text-[14.5px] text-[#5A5A66] leading-relaxed max-w-[600px]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
