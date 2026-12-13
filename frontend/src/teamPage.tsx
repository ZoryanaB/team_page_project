
import { useCallback, useEffect, useRef, useState } from 'react';

import { ShieldCheck, Target, HeartHandshake, Sparkles } from 'lucide-react';

import defaultPhoto from './images/default.png';
import zoryxPhoto from './images/zoryx.png';
import sofiaPhoto from './images/sofia.png';
import anastasiaPhoto from './images/anastasia.png';
import antonPhoto from './images/anton.png';
import olgaPhoto from './images/olga.png';
import vasiaPhoto from './images/vasia.png';
import ivanPhoto from './images/ivan.png';
import artemPhoto from './images/artem.png';

import AIAcknowledgment from './components/AIAcknowledgment';
import TeamIdentity, {
  type TeamHighlight,
} from './components/TeamIdentity';
import LanguageSwitcher from './components/LanguageSwitcher';
import ProfileModal from './components/ProfileModal';
import TeamHeader from './components/TeamHeader';
import TeamMembersGallery from './components/TeamMembersGallery';

// ============================================
// 1. TYPES
// ============================================

type Language = 'en' | 'ua';

type LocalizedText = {
  en: string;
  ua: string;
};

type ProfileFieldKey =
  | 'about'
  | 'experience'
  | 'fullstack'
  | 'goals'
  | 'superpower'
  | 'helpful'
  | 'future';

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

type Translations = {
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

// ============================================
// 2. MEMBER CREATOR
// ============================================

const createMember = (
  photo: string,
  name: string,
  about: LocalizedText,
  experience: LocalizedText,
  fullstack: LocalizedText,
  goals: LocalizedText,
  superpower: LocalizedText,
  helpful: LocalizedText,
  future: LocalizedText,
  github: string,
): MemberProfile => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  photo,
  name,
  about,
  experience,
  fullstack,
  goals,
  superpower,
  helpful,
  future,
  github,
});

// ============================================
// 4. TEAM DATA
// ============================================

const allMembers: MemberProfile[] = [

  createMember(
    defaultPhoto,
    'Levi',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    zoryxPhoto,
    'Zoryana Bolgarina',
    {
      en: 'I am a lone wolf who enjoys spending time with my Border Collie.',
      ua: 'Я — одинак за характером, який любить проводити час зі своїм бордер-коллі.',
    },
    {
      en: 'Medicine, research, and publications. I am working on developing my product.',
      ua: 'Медицина, наукові дослідження та публікації. Працюю над розробкою власного продукту.',
    },
    {
      en: 'I want to learn coding so I can bring my ideas to life. I have some previous experience in web development, which sparked my interest and motivated me to explore it further. I am also attracted by the flexibility of remote work, which could allow me to work from anywhere without being physically based in a country.',
      ua: 'Хочу навчитися програмувати, щоб втілювати власні ідеї в життя. Маю попередній досвід у веброзробці, який зацікавив мене та мотивував розвиватися в цьому напрямі. Також мене приваблює гнучкість віддаленої роботи, адже вона дає змогу працювати з будь-якої точки світу, не прив’язуючись до конкретної країни.',
    },
    {
      en: 'To secure a job in full-stack development during the training or shortly after completing it, gain practical experience, and eventually relocate to Canada or the UK.',
      ua: 'Знайти роботу у сфері Fullstack-розробки під час навчання або невдовзі після його завершення, здобути практичний досвід і в перспективі переїхати до Канади або Великої Британії.',
    },
    {
      en: 'Ability to quickly learn new information and apply knowledge in practice. English proficiency at B2 level or above.',
      ua: 'Здатність швидко засвоювати нову інформацію та застосовувати знання на практиці. Рівень володіння англійською мовою — B2 або вище.',
    },
    {
      en: 'I am learning manual and automated testing, so I can contribute to testing shared projects, checking functionality, verifying locator stability, and providing recommendations for improving code quality.',
      ua: 'Вивчаю мануальне й автоматизоване тестування, тому можу долучатися до тестування спільних проєктів, перевіряти функціональність, стабільність локаторів і надавати рекомендації щодо покращення якості коду.',
    },
    {
      en: 'Living in England or Canada, pursuing my dreams, continuing to grow professionally, and travelling with my Border Collie.',
      ua: 'Живу в Англії або Канаді, реалізовую власні мрії, продовжую професійно розвиватися та подорожую зі своїм бордер-коллі.',
    },
    'https://github.com/ZoryanaB',
  ),

  createMember(
    artemPhoto,
    'Artem Lisnytskyi',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    sofiaPhoto,
    'Sofiia Kryvoruchko',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    olgaPhoto,
    'Olga Demydovych',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    defaultPhoto,
    'roman.senyk.2005',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    antonPhoto,
    'Anton Fedorets',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    defaultPhoto,
    'Kirill Parhatskiy',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    vasiaPhoto,
    'Vasia Kondruk',
    {
      en: 'I have a background in finance. I love everything related to math. I love traveling and having a good time. My hobbies are volleyball and football.',
      ua: 'Маю фінансову освіту. Люблю все, що пов’язане з математикою. Подобається подорожувати та добре проводити час. Серед моїх захоплень — волейбол і футбол.',
    },
    {
      en: 'I have a degree in finance and credit, previously worked at a bank, and currently work as an international long-haul truck driver.',
      ua: 'Маю диплом за спеціальністю «Фінанси і кредит», раніше працював у банку, а зараз працюю міжнародним далекобійником.',
    },
    {
      en: 'I want to switch to a career where I can keep growing continuously, work on interesting tasks, and have stable long-term prospects. Fullstack appeals to me because I will be able to build a product on my own from idea to finished result and see both the interface and what happens "under the hood."',
      ua: 'Хочу перейти у сферу, де зможу постійно розвиватися, працювати над цікавими завданнями та мати стабільні довгострокові перспективи. Fullstack приваблює мене можливістю самостійно створювати продукт від ідеї до готового результату, розуміючи як роботу інтерфейсу, так і те, що відбувається «під капотом».',
    },
    {
      en: 'To master the full development cycle, build several personal projects for my portfolio before graduating, and prepare for my first job in IT.',
      ua: 'Опановувати повний цикл розробки, створити кілька власних проєктів для портфоліо ще до завершення навчання та підготуватися до першої роботи в IT.',
    },
    {
      en: 'Perseverance and discipline. Working as a long-haul truck driver has trained me to stay focused, meet deadlines, and not give up when things get tough.',
      ua: 'Наполегливість і дисципліна. Робота далекобійником навчила мене зберігати концентрацію, дотримуватися термінів і не здаватися, коли виникають труднощі.',
    },
    {
      en: 'I am always happy to help with anything I have already gone through myself, to the best of my ability.',
      ua: 'Завжди радий допомогти з усім, із чим уже мав справу сам, у межах своїх можливостей.',
    },
    {
      en: 'I want to work as a developer at a great company with a strong team and room to grow.',
      ua: 'Хочу працювати розробником у чудовій компанії з сильною командою та можливостями для професійного розвитку.',
    },
    'https://github.com/V-Kondruk/',
  ),

  createMember(
    anastasiaPhoto,
    'Anastasia Karakushan',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    ivanPhoto,
    'Ivan Rudyk',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),

  createMember(
    defaultPhoto,
    '@deolikan',
    {
      en: 'A short story about me...',
      ua: 'Коротка історія про себе...',
    },
    {
      en: 'Professional experience or field of activity...',
      ua: 'Професійний досвід або сфера діяльності...',
    },
    {
      en: 'Why I decided to become a Fullstack Developer...',
      ua: 'Чому я вирішив стати Fullstack-розробником...',
    },
    {
      en: 'My learning goals...',
      ua: 'Мої цілі під час навчання...',
    },
    {
      en: 'My superpower or greatest strength...',
      ua: 'Моя суперсила або найсильніша сторона...',
    },
    {
      en: 'How I can help other students...',
      ua: 'Чим можу бути корисним іншим студентам...',
    },
    {
      en: 'Where I see myself after graduation...',
      ua: 'Де бачу себе після завершення навчання...',
    },
    'https://github.com/',
  ),
];

// ============================================
// 5. TRANSLATIONS
// ============================================

const translations: Record<Language, Translations> = {
  en: {
    title: 'Our Team',
    teamIdentityTitle: 'THE SUM OF OUR PARTS',
    teamIdentityDescription:
      'We have doctors who know how to diagnose problems; engineers who look for practical solutions; finance specialists who are good with numbers; designers who see beauty in the details; QA enthusiasts who hunt for bugs; entrepreneurs who think in terms of products; and a psychotherapist who will help the team stay sane when nothing compiles.',
    galleryLabel: 'Team members gallery',
    valuesLabel: 'Our team values',

    profileFields: {
      about: 'A STORY IN PROGRESS',
      experience: 'EXPERIENCE & TECH TOOLKIT',
      fullstack: 'FROM CURIOSITY TO FULLSTACK CODE',
      goals: 'MILESTONES IN THE MAKING',
      superpower: 'THE X-FACTOR',
      helpful: 'THE VALUE I BRING',
      future: 'BEYOND THE FINISH LINE',
    },

    previousMember: 'Previous team member',
    nextMember: 'Next team member',
    closeProfile: 'Close profile',
    memberNavigation: 'Team member navigation',
    goToProfile: "Go to {name}'s profile",
    exploreTeam: 'Explore our team',
    viewProfile: 'View {name} profile',

    highlights: [
      {
        icon: ShieldCheck,
        title: 'STRENGTH IN DIVERSITY',
        description:
          'From healthcare and technology to business and creative fields, we bring different perspectives but share the same commitment: doing things right.',
        keywords: 'ACCOUNTABILITY · ADAPTABILITY · PROBLEM-SOLVING',
      },
      {
        icon: Target,
        title: 'UNITED BY PURPOSE',
        description:
          'Different starting points, one direction: mastering new technologies, exploring unfamiliar challenges, building real products, and turning ambitious ideas into reality.',
        keywords: 'LEARNING · AMBITION · PROGRESS',
      },
      {
        icon: HeartHandshake,
        title: 'BETTER THROUGH COLLABORATION',
        description:
          'We share knowledge, ask questions, exchange feedback, learn from mistakes, and help each other overcome challenges. We believe progress comes from staying curious, being open to new ideas, and growing together.',
        keywords: 'OPENNESS · FEEDBACK · MUTUAL SUPPORT',
      },
      {
        icon: Sparkles,
        title: 'UNCOMMON BY NATURE',
        description:
          "Doctors, engineers, designers, finance specialists, entrepreneurs, creatives, and problem-solvers — people with different careers, experiences, and ways of thinking, brought together by a shared interest in technology. We don't all think alike, and that's exactly what makes us stand out.",
        keywords: 'DIVERSITY · PERSPECTIVES · INNOVATION',
      },
    ],
  },

  ua: {
    title: 'Наша команда',
    teamIdentityTitle: 'СИЛА НАШОЇ ЄДНОСТІ',
    teamIdentityDescription:
      'У нашій команді є медики, які вміють діагностувати проблеми; інженери, які шукають практичні рішення; фінансисти, які дружать із цифрами; дизайнери, які помічають красу в деталях; QA-ентузіасти, які полюють на баги; підприємці, які мислять продуктами; та психотерапевт, який допоможе команді не зійти з розуму, коли нічого не компілюється.',
    galleryLabel: 'Галерея учасників команди',
    valuesLabel: 'Наші командні цінності',

    profileFields: {
      about: 'ІСТОРІЯ, ЯКА ТРИВАЄ',
      experience: 'ДОСВІД ТА ТЕХНОЛОГІЇ',
      fullstack: 'ВІД ЦІКАВОСТІ ДО FULLSTACK-КОДУ',
      goals: 'ЦІЛІ ТА НАСТУПНІ КРОКИ',
      superpower: 'МОЯ СУПЕРСИЛА',
      helpful: 'ЧИМ Я МОЖУ БУТИ КОРИСНИМ(-ОЮ)',
      future: 'ЩО ЧЕКАЄ ПОПЕРЕДУ',
    },

    previousMember: 'Попередній учасник команди',
    nextMember: 'Наступний учасник команди',
    closeProfile: 'Закрити профіль',
    memberNavigation: 'Навігація між учасниками команди',
    goToProfile: 'Перейти до профілю {name}',
    exploreTeam: 'Познайомитися з командою',
    viewProfile: 'Переглянути профіль {name}',

    highlights: [
      {
        icon: ShieldCheck,
        title: 'СИЛА РІЗНОМАНІТТЯ',
        description:
          "Від медицини й технологій до бізнесу та творчих професій — ми маємо різний досвід і погляди, але нас об'єднує спільний принцип: робити свою справу якісно.",
        keywords: 'ВІДПОВІДАЛЬНІСТЬ · ГНУЧКІСТЬ · РІШЕННЯ',
      },
      {
        icon: Target,
        title: 'СПІЛЬНА МЕТА',
        description:
          'У кожного своя точка старту, але напрям один: опановувати нові технології, досліджувати незнайомі виклики, створювати справжні продукти та втілювати амбітні ідеї в життя.',
        keywords: 'НАВЧАННЯ · АМБІЦІЇ · РОЗВИТОК',
      },
      {
        icon: HeartHandshake,
        title: 'СИЛА СПІВПРАЦІ',
        description:
          "Ми ділимося знаннями, ставимо запитання, обмінюємося відгуками, вчимося на помилках і допомагаємо долати труднощі. Віримо, що справжній прогрес починається з допитливості, відкритості до нового та спільного розвитку.",
        keywords: "ВІДКРИТІСТЬ · ЗВОРОТНИЙ ЗВ'ЯЗОК · ПІДТРИМКА",
      },
      {
        icon: Sparkles,
        title: 'НЕЗВИЧАЙНІ ЗА ПРИРОДОЮ',
        description:
          'Медики, інженери, дизайнери, фінансисти, підприємці, творчі особистості та люди, які вміють знаходити рішення, — з різними професіями, досвідом і поглядами на світ, але зі спільним інтересом до технологій. Ми не мислимо однаково — і саме це робить нас особливими.',
        keywords: 'РІЗНОМАНІТТЯ · ПОГЛЯДИ · ІННОВАЦІЇ',
      },
    ],
  },
};

// ============================================
// 10. TEAM PAGE
// ============================================

const TeamPage = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [activeMember, setActiveMember] = useState<MemberProfile | null>(null);

  const previousFocusRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasModalOpenRef = useRef(false);

  const t = translations[language];

  const totalMembers = allMembers.length;
  const isModalOpen = activeMember !== null;

  const activeIndex = activeMember
  ? allMembers.indexOf(activeMember)
  : -1;

  // ============================================
  // PROFILE NAVIGATION
  // ============================================

  const navigateProfile = useCallback(
    (direction: 'previous' | 'next') => {
      setActiveMember((current) => {
        if (!current) return null;

        const index = allMembers.indexOf(current);

        const nextIndex =
          direction === 'next'
            ? (index + 1) % totalMembers
            : (index - 1 + totalMembers) % totalMembers;

        return allMembers[nextIndex];
      });
    },
    [totalMembers],
  );

  const closeProfile = useCallback(() => {
    setActiveMember(null);
  }, []);

  // ============================================
  // MODAL BEHAVIOR AND KEYBOARD NAVIGATION
  // ============================================

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProfile();
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateProfile('next');
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateProfile('previous');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, closeProfile, navigateProfile]);

  // ============================================
  // RESTORE FOCUS AFTER CLOSING MODAL
  // ============================================

  useEffect(() => {
    if (isModalOpen) {
      wasModalOpenRef.current = true;
      return;
    }

    if (wasModalOpenRef.current) {
      previousFocusRef.current?.focus();
      wasModalOpenRef.current = false;
    }
  }, [isModalOpen]);

  // ============================================
  // RENDER
  // ============================================

  return (
    <main className="min-h-screen w-full bg-white p-3 font-sans sm:p-4 lg:p-5">
      {/* TEAM SECTION */}

      <section
        className="relative isolate w-full overflow-hidden rounded-xl bg-[#30263d] px-4 pb-0 pt-12 shadow-[0_12px_32px_rgba(20,14,25,0.28)] sm:px-8 sm:pt-14 lg:px-10 lg:pt-16"
        aria-labelledby="team-title"
      >
        <LanguageSwitcher language={language} onChange={setLanguage} />

        {/* PAGE TITLE */}

        <TeamHeader title={t.title} />

        {/* TEAM MEMBERS GALLERY */}

        <TeamMembersGallery
          members={allMembers}
          ariaLabel={t.galleryLabel}
          viewProfileLabel={t.viewProfile}
          onSelect={(selectedMember, button) => {
            previousFocusRef.current = button;
            setActiveMember(selectedMember);
          }}
        />

        {/* TEAM IDENTITY */}

        <TeamIdentity
          title={t.teamIdentityTitle}
          description={t.teamIdentityDescription}
          valuesLabel={t.valuesLabel}
          highlights={t.highlights}
        />
      </section>

      {/* AI ACKNOWLEDGMENT */}

      <AIAcknowledgment language={language} />
      
      {/* PROFILE MODAL */}

      {activeMember && (
        <ProfileModal
          member={activeMember}
          members={allMembers}
          language={language}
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
          onSelectMember={setActiveMember}
        />
      )}
    </main>
  );
};

export default TeamPage;