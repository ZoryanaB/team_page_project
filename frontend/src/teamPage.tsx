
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

type TeamHighlight = {
  title: string;
  description: string;
  keywords: string;
  icon: typeof ShieldCheck;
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
// 6. SOCIAL ICON
// ============================================

const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.31-3.75-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .73 2.62.52 3.26.4.1-.7.4-1.18.71-1.45-2.47-.28-5.07-1.24-5.07-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.97 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.97.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.24-5.09 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
  </svg>
);

// ============================================
// 7. PROFILE FIELD
// ============================================

const ProfileField = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => {
  const hasContent = value.trim() !== '' && value.trim() !== '...';

  return (
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">
        {label}
      </p>

      {hasContent && (
        <p className="mt-2 break-words text-sm font-medium leading-relaxed text-[#29232f]">
          {value}
        </p>
      )}
    </div>
  );
};

// ============================================
// 8. LANGUAGE SWITCHER
// ============================================

const LanguageSwitcher = ({
  language,
  onChange,
}: {
  language: Language;
  onChange: (language: Language) => void;
}) => (
  <div
    className="absolute right-4 top-4 z-50 sm:right-6 sm:top-6"
    aria-label="Language selection"
  >
    <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1 shadow-lg backdrop-blur-md">
      {(['en', 'ua'] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => onChange(lang)}
          aria-pressed={language === lang}
          aria-label={
            lang === 'en' ? 'Switch to English' : 'Переключити українською'
          }
          className={`
            min-w-[38px] rounded-full px-3 py-1.5
            text-[11px] font-bold uppercase tracking-wider
            transition-all duration-200
            focus:outline-none focus-visible:ring-2
            focus-visible:ring-[#f1d52b]
            ${
              language === lang
                ? 'bg-[#f1d52b] text-[#30263d] shadow-sm'
                : 'text-white/75 hover:bg-white/10 hover:text-white'
            }
          `}
        >
          {lang}
        </button>
      ))}
    </div>
  </div>
);

// ============================================
// 9. TEAM IDENTITY SECTION
// ============================================

const TeamIdentity = ({ language }: { language: Language }) => {
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);

  const t = translations[language];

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
          {t.teamIdentityTitle}
        </h2>

        <span className="h-px flex-1 bg-[#d8d1dc]" />
      </div>

      <div className="mx-auto w-full max-w-[1250px] text-center">
        <p className="text-sm leading-relaxed text-[#f5f0f7] sm:text-base md:text-lg">
          {t.teamIdentityDescription}
        </p>
      </div>

      <div
        className="mx-auto mb-0 mt-10 grid w-full max-w-[1400px] grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 sm:gap-x-10 sm:gap-y-0 lg:gap-x-12"
        aria-label={t.valuesLabel}
      >
        {t.highlights.map((item, index) => {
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

        <h1
          id="team-title"
          className="m-0 text-center text-2xl font-normal tracking-wide text-[#f5f0f7] sm:text-3xl lg:text-4xl"
        >
          {t.title}
        </h1>

        <div
          className="mx-auto mb-16 mt-4 h-[5px] w-[120px] rounded-full bg-[#f1d52b] sm:mb-20"
          aria-hidden="true"
        />

        {/* TEAM MEMBERS GALLERY */}

        <div
          className="mx-auto w-full max-w-[1600px] px-1 py-5"
          aria-label={t.galleryLabel}
        >
          <div className="grid grid-cols-3 justify-items-center gap-x-3 gap-y-8 sm:grid-cols-6 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-12 lg:gap-x-3 lg:gap-y-8">
            {allMembers.map((member, index) => (
              <button
                key={member.id}
                type="button"
                aria-label={t.viewProfile.replace('{name}', member.name)}
                onClick={(event) => {
                  previousFocusRef.current = event.currentTarget;
                  setActiveMember(member);
                }}
                style={{
                  transform: `translateY(${index % 2 === 0 ? '-8px' : '8px'})`,
                }}
                className="group relative z-0 w-full max-w-[90px] cursor-pointer rounded-full border-0 bg-transparent p-0 transition-all duration-300 hover:z-20 hover:scale-105 focus:z-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d52b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#211a2a]"
              >
                <span className="block aspect-[3/5] w-full overflow-hidden rounded-full bg-[#39313f] shadow-[0_8px_25px_rgba(0,0,0,0.25)]">
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* TEAM IDENTITY */}

        <TeamIdentity language={language} />
      </section>

      {/* AI ACKNOWLEDGMENT */}

      <AIAcknowledgment language={language} />

      {/* PROFILE MODAL */}

      {activeMember && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-black/60 px-3 pb-3 pt-[clamp(24px,5vh,56px)] backdrop-blur-[3px] sm:px-6 sm:pb-6 sm:pt-[clamp(32px,6vh,72px)]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeProfile();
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
                  onClick={() => navigateProfile('previous')}
                  aria-label={t.previousMember}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-500 transition hover:bg-gray-200 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#58228e]"
                >
                  <span aria-hidden="true">&lt;</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateProfile('next')}
                  aria-label={t.nextMember}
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
                onClick={closeProfile}
                aria-label={t.closeProfile}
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
                  src={activeMember.photo}
                  alt={activeMember.name}
                  className="h-40 w-40 rounded-2xl object-cover"
                />

                <h2
                  id="member-modal-title"
                  className="mt-5 text-center text-2xl font-semibold sm:text-left"
                >
                  {activeMember.name}
                </h2>

                {/* SOCIAL LINKS */}

                <div className="mt-5 flex items-center gap-5">
                  <a
                    href={activeMember.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="text-gray-400 transition-colors hover:text-[#211a2a]"
                  >
                    <GithubIcon />
                  </a>
                </div>
              </div>

              {/* PROFILE INFORMATION */}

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
                        label={t.profileFields[key]}
                        value={activeMember[key][language]}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* PROFILE PAGINATION */}

            <div className="mt-8 flex flex-col items-center border-t border-gray-100 pt-5">
              <div
                className="flex max-w-full flex-wrap items-center justify-center gap-2"
                aria-label={t.memberNavigation}
              >
                {allMembers.map((member, index) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setActiveMember(member)}
                    aria-label={t.goToProfile.replace('{name}', member.name)}
                    aria-current={activeIndex === index ? 'step' : undefined}
                    title={member.name}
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
                {t.exploreTeam}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default TeamPage;