
import LanguageSwitcher from './LanguageSwitcher';
import TeamHeader from './TeamHeader';
import TeamMembersGallery from './TeamMembersGallery';
import TeamIdentity from './TeamIdentity';

import type { TeamHighlight } from './TeamHighlights';

type Language = 'en' | 'ua';

type MemberProfile = {
  id: string;
  photo: string;
  name: string;
  about: { en: string; ua: string };
  experience: { en: string; ua: string };
  fullstack: { en: string; ua: string };
  goals: { en: string; ua: string };
  superpower: { en: string; ua: string };
  helpful: { en: string; ua: string };
  future: { en: string; ua: string };
  github: string;
};

type TeamSectionProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  title: string;
  members: MemberProfile[];
  galleryLabel: string;
  viewProfileLabel: string;
  onSelectMember: (
    selectedMember: MemberProfile,
    button: HTMLButtonElement,
  ) => void;
  teamIdentityTitle: string;
  teamIdentityDescription: string;
  valuesLabel: string;
  highlights: TeamHighlight[];
};

const TeamSection = ({
  language,
  onLanguageChange,
  title,
  members,
  galleryLabel,
  viewProfileLabel,
  onSelectMember,
  teamIdentityTitle,
  teamIdentityDescription,
  valuesLabel,
  highlights,
}: TeamSectionProps) => {
  return (
    <section
      className="relative isolate w-full overflow-hidden rounded-xl bg-[#30263d] px-4 pb-0 pt-12 shadow-[0_12px_32px_rgba(20,14,25,0.28)] sm:px-8 sm:pt-14 lg:px-10 lg:pt-16"
      aria-labelledby="team-title"
    >
      <LanguageSwitcher
        language={language}
        onChange={onLanguageChange}
      />

      <TeamHeader title={title} />

      <TeamMembersGallery
        members={members}
        ariaLabel={galleryLabel}
        viewProfileLabel={viewProfileLabel}
        onSelect={onSelectMember}
      />

      <TeamIdentity
        title={teamIdentityTitle}
        description={teamIdentityDescription}
        valuesLabel={valuesLabel}
        highlights={highlights}
      />
    </section>
  );
};

export default TeamSection;