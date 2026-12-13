
import AIAcknowledgment from './AIAcknowledgment';
import ProfileModal from './ProfileModal';
import TeamSection from './TeamSection';

import type {
  Language,
  MemberProfile,
  ProfileFieldKey,
} from '../types/team';

import type { TeamHighlight } from './TeamHighlights';

type TeamPageContentProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  title: string;
  members: MemberProfile[];
  galleryLabel: string;
  viewProfileLabel: string;
  onSelectMember: (
    member: MemberProfile,
    button: HTMLButtonElement,
  ) => void;
  teamIdentityTitle: string;
  teamIdentityDescription: string;
  valuesLabel: string;
  highlights: TeamHighlight[];

  activeMember: MemberProfile | null;
  activeIndex: number;
  totalMembers: number;
  profileFields: Record<ProfileFieldKey, string>;
  previousMember: string;
  nextMember: string;
  closeProfileLabel: string;
  memberNavigation: string;
  goToProfile: string;
  exploreTeam: string;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: (direction: 'previous' | 'next') => void;
  onProfileSelect: (member: MemberProfile) => void;
};

const TeamPageContent = ({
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
  activeMember,
  activeIndex,
  totalMembers,
  profileFields,
  previousMember,
  nextMember,
  closeProfileLabel,
  memberNavigation,
  goToProfile,
  exploreTeam,
  closeButtonRef,
  onClose,
  onNavigate,
  onProfileSelect,
}: TeamPageContentProps) => {
  return (
    <main className="min-h-screen w-full bg-white p-3 font-sans sm:p-4 lg:p-5">
      <TeamSection
        language={language}
        onLanguageChange={onLanguageChange}
        title={title}
        members={members}
        galleryLabel={galleryLabel}
        viewProfileLabel={viewProfileLabel}
        onSelectMember={onSelectMember}
        teamIdentityTitle={teamIdentityTitle}
        teamIdentityDescription={teamIdentityDescription}
        valuesLabel={valuesLabel}
        highlights={highlights}
      />

      <AIAcknowledgment language={language} />

      {activeMember && (
        <ProfileModal
          member={activeMember}
          members={members}
          language={language}
          activeIndex={activeIndex}
          totalMembers={totalMembers}
          profileFields={profileFields}
          previousMember={previousMember}
          nextMember={nextMember}
          closeProfileLabel={closeProfileLabel}
          memberNavigation={memberNavigation}
          goToProfile={goToProfile}
          exploreTeam={exploreTeam}
          closeButtonRef={closeButtonRef}
          onClose={onClose}
          onNavigate={onNavigate}
          onSelectMember={onProfileSelect}
        />
      )}
    </main>
  );
};

export default TeamPageContent;