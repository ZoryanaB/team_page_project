
import { useState } from 'react';
import { useProfileModal } from './hooks/useProfileModal';

import type { Language } from './types/team';

import { allMembers } from './data/teamMembers';
import { translations } from './data/translations';

import TeamPageContent from './components/TeamPageContent';

const TeamPage = () => {
  const [language, setLanguage] = useState<Language>('en');

  const {
    activeMember,
    setActiveMember,
    totalMembers,
    activeIndex,
    previousFocusRef,
    closeButtonRef,
    navigateProfile,
    closeProfile,
  } = useProfileModal(allMembers);

  const t = translations[language];

  return (
    <TeamPageContent
      language={language}
      onLanguageChange={setLanguage}
      title={t.title}
      members={allMembers}
      galleryLabel={t.galleryLabel}
      viewProfileLabel={t.viewProfile}
      onSelectMember={(selectedMember, button) => {
        previousFocusRef.current = button;
        setActiveMember(selectedMember);
      }}
      teamIdentityTitle={t.teamIdentityTitle}
      teamIdentityDescription={t.teamIdentityDescription}
      valuesLabel={t.valuesLabel}
      highlights={t.highlights}
      activeMember={activeMember}
      activeIndex={activeIndex}
      totalMembers={totalMembers}
      profileFields={t.profileFields}
      previousMember={t.previousMember}
      nextMember={t.nextMember}
      closeProfileLabel={t.closeProfile}
      memberNavigation={t.memberNavigation}
      goToProfile={t.goToProfile}
      exploreTeam={t.exploreTeam}
      closeButtonRef={closeButtonRef}
      onClose={closeProfile}
      onNavigate={navigateProfile}
      onProfileSelect={setActiveMember}
    />
  );
};

export default TeamPage;