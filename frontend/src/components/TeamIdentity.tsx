
import { useState } from 'react';

import type { LucideIcon } from 'lucide-react';

export type TeamHighlight = {
  title: string;
  description: string;
  keywords: string;
  icon: LucideIcon;
};

type TeamIdentityProps = {
  title: string;
  description: string;
  valuesLabel: string;
  highlights: TeamHighlight[];
};

const TeamIdentity = ({
  title,
  description,
  valuesLabel,
  highlights,
}: TeamIdentityProps) => {
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);

  return (
    <section
      className="mx-auto w-full max-w-[1450px] px-3 pb-0 pt-10 sm:px-5 sm:pt-12 lg:px-6"
      aria-labelledby="team-identity-title"
    >
      <div className="mb-8 flex w-full items-center gap-4 sm:mb-10">
        <span className="h-px flex-1 bg-[#d8d1dc]" />

        <h2
          id="team-identity-title"
          className="whitespace-nowrap text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#f1d52b] sm:text-base"
        >
          {title}
        </h2>

        <span className="h-px flex-1 bg-[#d8d1dc]" />
      </div>

      <div className="mx-auto w-full max-w-[1250px] text-center">
        <p className="text-sm leading-relaxed text-[#f5f0f7] sm:text-base md:text-lg">
          {description}
        </p>
      </div>

      <div
        className="mx-auto mb-0 mt-10 grid w-full max-w-[1400px] grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 sm:gap-x-10 sm:gap-y-0 lg:gap-x-12"
        aria-label={valuesLabel}
      >
        {highlights.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeHighlight === index;

          return (
            <button
              key={item.title}
              type="button"
              onMouseEnter={() => setActiveHighlight(index)}
              onMouseLeave={() => setActiveHighlight(null)}
              onFocus={() => setActiveHighlight(index)}
              onBlur={() => setActiveHighlight(null)}
              onClick={() =>
                setActiveHighlight((current) =>
                  current === index ? null : index,
                )
              }
              aria-expanded={isActive}
              aria-controls={`team-value-${index}`}
              className="group flex min-h-[230px] w-full min-w-0 flex-col items-center justify-start rounded-xl px-4 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d52b] sm:px-5 sm:py-5 lg:px-6"
            >
              <span
                className={`
                  mb-4 flex h-14 w-14 shrink-0 items-center justify-center
                  rounded-full transition-all duration-300
                  ${
                    isActive
                      ? 'scale-110 bg-[#f1d52b] text-[#30263d] shadow-[0_0_25px_rgba(241,213,43,0.35)]'
                      : 'bg-white/[0.07] text-[#f1d52b] group-hover:bg-white/10'
                  }
                `}
              >
                <Icon
                  className={`h-7 w-7 transition-transform duration-300 ${isActive ? 'rotate-3 scale-110' : ''}`}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>

              <span className="w-full break-words text-[10px] font-bold leading-relaxed tracking-[0.13em] text-[#f1d52b] sm:text-[11px]">
                {item.title}
              </span>

              <span
                id={`team-value-${index}`}
                className={`
                  mt-3 block w-full max-w-[340px]
                  text-xs leading-[1.7] text-[#f5f0f7]/90
                  transition-all duration-300
                  ${
                    isActive
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-2 opacity-0'
                  }
                `}
                aria-hidden={!isActive}
              >
                {item.description}
              </span>

              <span
                className={`mt-3 w-full max-w-[340px] text-[9px] font-medium leading-relaxed tracking-[0.10em] text-[#d8d1dc] transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden={!isActive}
              >
                {item.keywords}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default TeamIdentity;