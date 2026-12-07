import { Link } from 'react-router-dom';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  rightText?: string;
  rightLinkLabel?: string;
  rightLinkTo?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  rightText,
  rightLinkLabel,
  rightLinkTo,
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-7 ${className}`}
    >
      <div>
        {eyebrow && (
          <div className="mono-label text-[#7C7C88] mb-2">{eyebrow}</div>
        )}
        <h2 className="text-[30px] sm:text-[36px] font-semibold tracking-[-0.035em] leading-[1.1] text-ink">
          {title}
        </h2>
      </div>
      {rightText && (
        <p className="text-[14px] text-[#6B6B76] max-w-[380px] sm:text-right">
          {rightText}
        </p>
      )}
      {rightLinkLabel && rightLinkTo && (
        <Link
          to={rightLinkTo}
          className="text-[14px] font-semibold text-violet hover:underline whitespace-nowrap"
        >
          {rightLinkLabel}
        </Link>
      )}
    </div>
  );
}
