
import {
  ShieldCheck,
  Target,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';

import type { Language, Translations } from '../types/team';

export const translations: Record<Language, Translations> = {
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