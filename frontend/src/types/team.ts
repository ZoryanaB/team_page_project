import type { TeamHighlight } from '../components/TeamHighlights';

export type Language = 'en' | 'ua';

export type LocalizedText = {
  en: string;
  ua: string;
};

export type ProfileFieldKey =
  | 'about'
  | 'experience'
  | 'fullstack'
  | 'goals'
  | 'superpower'
  | 'helpful'
  | 'future';

export type MemberProfile = {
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

export type Translations = {
  title: string;
  teamIdentityTitle: string;
  teamIdentityDescription: string;
  galleryLabel: string;
  valuesLabel: string;
  profileFields: Record<ProfileFieldKey, string>;
  previousMember: string;
  nextMember: string;
  closeProfile: string;
  memberNavigation: string;
  goToProfile: string;
  exploreTeam: string;
  viewProfile: string;
  highlights: TeamHighlight[];
};