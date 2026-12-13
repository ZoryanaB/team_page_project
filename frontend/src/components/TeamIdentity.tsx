
import TeamHighlights from './TeamHighlights';

import type { TeamHighlight } from './TeamHighlights';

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

      <TeamHighlights
        highlights={highlights}
        valuesLabel={valuesLabel}
      />
    </section>
  );
};

export default TeamIdentity;
