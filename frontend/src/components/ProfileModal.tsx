
import type { RefObject } from 'react';

import ProfileField from './ProfileField';
import GithubIcon from './GithubIcon';

type Language = 'en' | 'ua';

type ProfileFieldKey =
  | 'about'
  | 'experience'
  | 'fullstack'
  | 'goals'
  | 'superpower'
  | 'helpful'
  | 'future';

type LocalizedText = {
  en: string;
  ua: string;
};

type MemberProfile = {
  id: string;
  photo: string;
  name: string;
  about: LocalizedText;
  experience: LocalizedText;
  fullstack: LocalizedText;
  goals: LocalizedText;
  superpower: LocalizedText;
  helpful: LocalizedText;
  future: LocalizedText;
  github: string;
};

type ProfileModalProps = {
  member: MemberProfile;
  members: MemberProfile[];
  language: Language;
  activeIndex: number;
  totalMembers: number;
  profileFields: Record<ProfileFieldKey, string>;
  previousMember: string;
  nextMember: string;
  closeProfileLabel: string;
  memberNavigation: string;
  goToProfile: string;
  exploreTeam: string;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: (direction: 'previous' | 'next') => void;
  onSelectMember: (member: MemberProfile) => void;
};

// ============================================
// INCOMPLETE PROFILE DETECTION
// ============================================

const isProfileIncomplete = (member: MemberProfile): boolean => {
  const placeholderMessages = [
    'The superpower is still a mystery, but the intrigue is already there!',
    'Суперсила ще не розкрита, але інтрига вже працює!',
  ];

  const fields = [
    member.about,
    member.experience,
    member.fullstack,
    member.goals,
    member.superpower,
    member.helpful,
    member.future,
  ];

  const hasInformation = fields.some((field) =>
    [field.en, field.ua].some((text) => {
      const trimmedText = text.trim();

      return (
        trimmedText !== '' &&
        !placeholderMessages.includes(trimmedText)
      );
    }),
  );

  return !hasInformation;
};

// ============================================
// GITHUB LINK VALIDATION
// ============================================

const hasGithubLink = (github: string): boolean => {
  const trimmedGithub = github.trim();

  return (
    trimmedGithub !== '' &&
    trimmedGithub !== 'https://github.com/' &&
    trimmedGithub !== 'http://github.com/'
  );
};

// ============================================
// PROFILE MODAL
// ============================================

const ProfileModal = ({
  member,
  members,
  language,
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
  onSelectMember,
}: ProfileModalProps) => {
  const showTopSecret = isProfileIncomplete(member);
  const showGithubIcon = hasGithubLink(member.github);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-black/60 px-3 pb-3 pt-[clamp(24px,5vh,56px)] backdrop-blur-[3px] sm:px-6 sm:pb-6 sm:pt-[clamp(32px,6vh,72px)]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-modal-title"
        className="relative my-0 max-h-[calc(100dvh-48px)] w-full max-w-[1080px] overflow-y-auto overscroll-contain rounded-2xl border border-gray-200 bg-white p-5 text-left text-[#211a2a] shadow-[0_25px_80px_rgba(0,0,0,0.30)] animate-[modalEnter_0.22s_ease-out] sm:max-h-[calc(100dvh-80px)] sm:p-7 md:p-8"
      >
        {/* TOP BAR */}

        <div className="mb-7 flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('previous')}
              aria-label={previousMember}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-500 transition hover:bg-gray-200 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#58228e]"
            >
              <span aria-hidden="true">&lt;</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label={nextMember}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-500 transition hover:bg-gray-200 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#58228e]"
            >
              <span aria-hidden="true">&gt;</span>
            </button>
          </div>

          <span
            className="ml-auto mr-4 text-[10px] font-medium tracking-wider text-gray-400 tabular-nums"
            aria-live="polite"
          >
            {String(activeIndex + 1).padStart(2, '0')}
            {' / '}
            {String(totalMembers).padStart(2, '0')}
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeProfileLabel}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-500 transition hover:bg-gray-200 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#58228e]"
          >
            ×
          </button>
        </div>

        {/* PROFILE CONTENT */}

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-[240px_minmax(0,1fr)] sm:gap-8 md:gap-10">
          {/* MEMBER IDENTITY */}

          <div className="flex min-w-0 flex-col items-center sm:items-start">
            <img
              src={member.photo}
              alt={member.name}
              className="h-40 w-40 rounded-2xl object-cover"
            />

            <h2
              id="member-modal-title"
              className="mt-5 text-center text-2xl font-semibold sm:text-left"
            >
              {member.name}
            </h2>

            {/* SOCIAL LINKS */}

            {showGithubIcon && (
              <div className="mt-5 flex items-center gap-5">
                <a
                  href={member.github.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-gray-400 transition-colors hover:text-[#211a2a]"
                >
                  <GithubIcon />
                </a>
              </div>
            )}
          </div>

          {/* PROFILE INFORMATION */}

          <div className="relative isolate min-w-0">
            {/* TOP SECRET STAMP */}

            {showTopSecret && (
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-1/2
                  z-20
                  -translate-x-1/2
                  -translate-y-1/2
                  -rotate-[25deg]
                  whitespace-nowrap
                  border-[3px]
                  border-red-600
                  px-5
                  py-2
                  text-2xl
                  font-black
                  tracking-[0.2em]
                  text-red-600
                  opacity-90
                  sm:text-3xl
                  md:text-4xl
                "
              >
                TOP SECRET
              </div>
            )}

            {/* PROFILE FIELDS */}

            <div className="grid min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-8">
              {(
                [
                  ['about', 'experience', 'fullstack', 'goals'],
                  ['superpower', 'helpful', 'future'],
                ] as ProfileFieldKey[][]
              ).map((column) => (
                <div
                  key={column[0]}
                  className="flex min-w-0 flex-col gap-6"
                >
                  {column.map((key) => (
                    <ProfileField
                      key={key}
                      label={profileFields[key]}
                      value={member[key][language]}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PROFILE PAGINATION */}

        <div className="mt-8 flex flex-col items-center border-t border-gray-100 pt-5">
          <div
            className="flex max-w-full flex-wrap items-center justify-center gap-2"
            aria-label={memberNavigation}
          >
            {members.map((teamMember, index) => (
              <button
                key={teamMember.id}
                type="button"
                onClick={() => onSelectMember(teamMember)}
                aria-label={goToProfile.replace(
                  '{name}',
                  teamMember.name,
                )}
                aria-current={
                  activeIndex === index ? 'step' : undefined
                }
                title={teamMember.name}
                className={`
                  h-2 rounded-full transition-all duration-300
                  focus:outline-none focus-visible:ring-2
                  focus-visible:ring-[#000000] focus-visible:ring-offset-2
                  ${
                    activeIndex === index
                      ? 'w-6 bg-[#000000]'
                      : 'w-2 bg-gray-300 hover:bg-[#424242]'
                  }
                `}
              />
            ))}
          </div>

          <p className="mt-3 text-[10px] text-gray-400">
            {exploreTeam}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
