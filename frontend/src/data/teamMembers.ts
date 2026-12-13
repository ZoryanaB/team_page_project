import type { LocalizedText, MemberProfile } from "../types/team";

import defaultPhoto from "../images/default.png";
import zoryxPhoto from "../images/zoryx.png";
import sofiaPhoto from "../images/sofia.png";
import anastasiaPhoto from "../images/anastasia.png";
import antonPhoto from "../images/anton.png";
import olgaPhoto from "../images/olga.png";
import vasiaPhoto from "../images/vasia.png";
import ivanPhoto from "../images/ivan.png";
import artemPhoto from "../images/artem.png";
 HEAD

import kirillPhoto from "../images/kirill.png";
 origin/main

// ============================================
// MEMBER CREATOR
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
  id: name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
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
// TEAM MEMBERS
// ============================================

export const allMembers: MemberProfile[] = [
  createMember(
    defaultPhoto,
    "Levi",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
  ),

  createMember(
    zoryxPhoto,
    "Zoryana Bolgarina",
    {
      en: "I am a lone wolf who enjoys spending time with my Border Collie.",
      ua: "Я — одинак за характером, який любить проводити час зі своїм бордер-коллі.",
    },
    {
      en: "Medicine, research, and publications. I am working on developing my product.",
      ua: "Медицина, наукові дослідження та публікації. Працюю над розробкою власного продукту.",
    },
    {
      en: "I want to learn coding so I can bring my ideas to life. I have some previous experience in web development, which sparked my interest and motivated me to explore it further. I am also attracted by the flexibility of remote work, which could allow me to work from anywhere without being physically based in a country.",
      ua: "Хочу навчитися програмувати, щоб втілювати власні ідеї в життя. Маю попередній досвід у веброзробці, який зацікавив мене та мотивував розвиватися в цьому напрямі. Також мене приваблює гнучкість віддаленої роботи, адже вона дає змогу працювати з будь-якої точки світу, не прив’язуючись до конкретної країни.",
    },
    {
      en: "To secure a job in full-stack development during the training or shortly after completing it, gain practical experience, and eventually relocate to Canada or the UK.",
      ua: "Знайти роботу у сфері Fullstack-розробки під час навчання або невдовзі після його завершення, здобути практичний досвід і в перспективі переїхати до Канади або Великої Британії.",
    },
    {
      en: "Ability to quickly learn new information and apply knowledge in practice. English proficiency at B2 level or above.",
      ua: "Здатність швидко засвоювати нову інформацію та застосовувати знання на практиці. Рівень володіння англійською мовою — B2 або вище.",
    },
    {
      en: "I am learning manual and automated testing, so I can contribute to testing shared projects, checking functionality, verifying locator stability, and providing recommendations for improving code quality.",
      ua: "Вивчаю мануальне й автоматизоване тестування, тому можу долучатися до тестування спільних проєктів, перевіряти функціональність, стабільність локаторів і надавати рекомендації щодо покращення якості коду.",
    },
    {
      en: "Living in England or Canada, pursuing my dreams, continuing to grow professionally, and travelling with my Border Collie.",
      ua: "Живу в Англії або Канаді, реалізовую власні мрії, продовжую професійно розвиватися та подорожую зі своїм бордер-коллі.",
    },
    "https://github.com/ZoryanaB",
  ),

  createMember(
    artemPhoto,
    "Artem Lisnytskyi",
    {
 HEAD
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",

      en: "I currently live in Germany. At school, I particularly enjoyed mathematics and solving problems of different levels of difficulty. In my free time, I used to play volleyball.",
      ua: "Живу зараз в Німеччині. В школі подобалась математика та виконання задач різних рівнів складності. Раніше у вільний час грав у волейбол.",
    },
    {
      en: "I don't have any experience in programming yet. I am going to start learning everything from scratch. I am motivated and ready to gain new knowledge and develop my skills.",
      ua: "Поки що я не маю досвіду в програмуванні. Я планую почати вивчати все з нуля. Я мотивований здобувати нові знання та розвивати свої навички.",
    },
    {
      en: "I want to create websites and understand how everything works behind the scenes. In the future, I would like to work remotely and have the freedom to work from anywhere without being tied to one location.",
      ua: "Я хочу створювати вебсайти та розуміти, як усе працює зсередини. У майбутньому я хотів би працювати віддалено та мати свободу працювати з будь-якого місця, не будучи прив'язаним до однієї локації.",
    },
    {
      en: "I want to master Fullstack Development, learn how to create projects both independently and as part of a team, build an impressive portfolio and successfully complete the course.",
      ua: "Хочу опанувату Fullstack-розробку. Навчитися створювати проєкти як самостійні так і спільні. Зробити класне портфоліо та успішно завершити курс.",
    },
    {
      en: "I can stay calm in stressful situations, work well in a team and find solutions together with others. I am also willing to compromise and listen to different opinions.",
      ua: "Я вмію залишатися спокійним у стресових ситуаціях, добре працювати в команді та знаходити спільні рішення. Також я готовий іти на компроміси та прислухатися до різних думок.",
    },
    {
      en: "I can help other students by completing my tasks on time, being reliable and not letting others down. I am also always ready to help other learners whenever I can.",
      ua: "Я можу допомагати іншим учням, вчасно виконуючи свої завдання, бути надійним і не підводити інших. Також я завжди готовий допомогти іншим у міру своїх можливостей.",
    },
    {
      en: "I would like to continue Developern my skills in this field. If possible, I would like to pursue my career in Germany.",
      ua: "Я хотів би й надалі розвиватися в цій сфері. Якщо буде можливість, хотів би побудувати свою кар'єру в Німеччині.",
>>>>>>> origin/main
    },
    "https://github.com/",
  ),

  createMember(
    sofiaPhoto,
    "Sofiia Kryvoruchko",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
  ),

  createMember(
    olgaPhoto,
    "Olga Demydovych",
    {

      en: "By education, I am an engineer, and I currently work at a medical institution. My journey into software development began with a GoIT marathon, after which I decided to pursue a career as a developer.",
      ua: "За освітою — інженер, працюю в медичному закладі. Знайомство з розробкою почала з марафону GoIT, після чого вирішила опанувати професію розробника.",
    },
    {
      en: "I work as an engineer at a medical institution. I don't have professional programming experience yet — my journey into coding began with a GoIT marathon and pre-course.",
      ua: "Працюю інженером в медичному закладі. Досвіду в коді поки що немає — моє знайомство почалося з марафону та прекурсу.",
    },
    {
      en: "I want to learn how to build websites and web applications from scratch — understanding both the visual side and the logic behind how everything works. I am looking for a career that offers continuous growth, interesting technical challenges, and the opportunity to work in a more flexible and modern environment.",
      ua: "Хочу навчитися створювати сайти та вебзастосунки з нуля — бачити і візуальну частину, і логіку роботи «під капотом». Шукаю справу, у якій є постійний розвиток, цікаві технічні задачі та можливість працювати у більш вільному, сучасному форматі.",
    },
    {
      en: "During these 10 months of study, I aim to master the full stack of technologies, improve my English, create several projects for my portfolio, and prepare for my first steps in IT.",
      ua: "За 10 місяців навчання освоїти повний стек технологій, паралельно підтягнути англійську мову, створити кілька проєктів у портфоліо та підготуватися до старту в IT.",
    },
    {
      en: "My greatest strengths are attention to detail and the ability to see things through to completion.",
      ua: "Уважність до деталей, уміння доводити розпочате до кінця.",
    },
    {
      en: "I enjoy staying organized and working in a team. I am always ready to support, encourage others, and learn together with my fellow students from scratch.",
      ua: "Люблю порядок та командну роботу: завжди готова підтримати, підбадьорити та вчитися всьому разом із нуля.",
    },
    {
      en: "I see myself as a developer in a friendly IT team, combining technical precision with a creative approach to user interfaces and working on exciting international or Ukrainian projects.",
      ua: "Розробниця в дружній IT-команді, яка поєднує технічну точність із творчим підходом до інтерфейсів і працює над цікавими міжнародними або українськими проєктами.",
    },
    "https://github.com/olgademydovych/",

      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
 origin/main
  ),

  createMember(
    defaultPhoto,
    "roman.senyk.2005",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
  ),

  createMember(
    antonPhoto,
    "Anton Fedorets",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
  ),

  createMember(
 
    defaultPhoto,
    "Kirill Parhatskiy",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",

    kirillPhoto,
    "Kirill Parhatskiy",
    {
      en: "Hi! I am from Kyiv, combining my studies with an active start in IT. I am passionate about technology and video games. I decided not to put my career on hold and start mastering the Fullstack + Mobile stack right now to write code and build real products.",
      ua: "Привіт! Я з Києва, поєдную навчання з активним стартом в IT. Захоплююся технологіями та комп’ютерними іграми. Вирішив не відкладати кар’єру на потім, а вже зараз опанувати стек Fullstack + Mobile, щоб писати код і створювати реальні продукти.",
    },
    {
      en: "Currently focused on studies and self-development. No commercial development experience yet, starting from scratch.",
      ua: "Зараз фокусуюся на навчанні та саморозвитку. Досвіду в комерційній розробці поки що немає, починаю з нуля.",
    },
    {
      en: "I want to build cool products and write clean code. I am attracted by the freedom of remote work, a flexible schedule, and the prospect of entering the international market.",
      ua: "Хочу створювати круті продукти та писати якісний код. Мене приваблює свобода віддаленої роботи, гнучкий графік та перспектива виходу на міжнародний ринок.",
    },
    {
      en: "Confidently master the Fullstack + Mobile stack during the course, build a strong portfolio of team and pet projects, and land my first developer role or contract after graduation.",
      ua: "За час курсу впевнено опанувати стек Fullstack + Mobile, зібрати сильне портфоліо з командних та пет-проєктів і знайти першу роботу або контракт у розробці після випуску.",
    },
    {
      en: "Problem-solving, analytical thinking, and fast information search. I am used to figuring out complex tasks independently until I find a working solution.",
      ua: "Вирішення проблем, аналітика та швидкий пошук інформації. Я звик розбиратися в складних задачах самостійно, поки не знайду робоче рішення.",
    },
    {
      en: "I have enough free time during the day and evening to quickly pick up technical tasks, testing, or bug fixes, helping the team stay ahead of deadlines.",
      ua: "Маю достатньо вільного часу вдень та ввечері, щоб оперативно підхоплювати технічні задачі, тестування чи правки, допомагаючи команді вкладатися в дедлайни.",
    },
    {
      en: "Working remotely as a Fullstack or Mobile developer on international projects, continuously leveling up my skills toward the Senior level.",
      ua: "Працюю віддалено Fullstack або Mobile-розробником на закордонних проєктах, постійно прокачую скіли та рухаюся до рівня Senior.",
    },
    "https://github.com/DontuKilo",
 origin/main
  ),

  createMember(
    vasiaPhoto,
    "Vasia Kondruk",
    {
      en: "I have a background in finance. I love everything related to math. I love traveling and having a good time. My hobbies are volleyball and football.",
      ua: "Маю фінансову освіту. Люблю все, що пов’язане з математикою. Подобається подорожувати та добре проводити час. Серед моїх захоплень — волейбол і футбол.",
    },
    {
      en: "I have a degree in finance and credit, previously worked at a bank, and currently work as an international long-haul truck driver.",
      ua: "Маю диплом за спеціальністю «Фінанси і кредит», раніше працював у банку, а зараз працюю міжнародним далекобійником.",
    },
    {
      en: 'I want to switch to a career where I can keep growing continuously, work on interesting tasks, and have stable long-term prospects. Fullstack appeals to me because I will be able to build a product on my own from idea to finished result and see both the interface and what happens "under the hood."',
      ua: "Хочу перейти у сферу, де зможу постійно розвиватися, працювати над цікавими завданнями та мати стабільні довгострокові перспективи. Fullstack приваблює мене можливістю самостійно створювати продукт від ідеї до готового результату, розуміючи як роботу інтерфейсу, так і те, що відбувається «під капотом».",
    },
    {
      en: "To master the full development cycle, build several personal projects for my portfolio before graduating, and prepare for my first job in IT.",
      ua: "Опановувати повний цикл розробки, створити кілька власних проєктів для портфоліо ще до завершення навчання та підготуватися до першої роботи в IT.",
    },
    {
      en: "Perseverance and discipline. Working as a long-haul truck driver has trained me to stay focused, meet deadlines, and not give up when things get tough.",
      ua: "Наполегливість і дисципліна. Робота далекобійником навчила мене зберігати концентрацію, дотримуватися термінів і не здаватися, коли виникають труднощі.",
    },
    {
      en: "I am always happy to help with anything I have already gone through myself, to the best of my ability.",
      ua: "Завжди радий допомогти з усім, із чим уже мав справу сам, у межах своїх можливостей.",
    },
    {
      en: "I want to work as a developer at a great company with a strong team and room to grow.",
      ua: "Хочу працювати розробником у чудовій компанії з сильною командою та можливостями для професійного розвитку.",
    },
    "https://github.com/V-Kondruk/",
  ),

  createMember(
    anastasiaPhoto,
    "Anastasia Karakushan",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
  ),

  createMember(
    ivanPhoto,
    "Ivan Rudyk",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
  ),

  createMember(
    defaultPhoto,
    "@deolikan",
    {
      en: "A short story about me...",
      ua: "Коротка історія про себе...",
    },
    {
      en: "Professional experience or field of activity...",
      ua: "Професійний досвід або сфера діяльності...",
    },
    {
      en: "Why I decided to become a Fullstack Developer...",
      ua: "Чому я вирішив стати Fullstack-розробником...",
    },
    {
      en: "My learning goals...",
      ua: "Мої цілі під час навчання...",
    },
    {
      en: "My superpower or greatest strength...",
      ua: "Моя суперсила або найсильніша сторона...",
    },
    {
      en: "How I can help other students...",
      ua: "Чим можу бути корисним іншим студентам...",
    },
    {
      en: "Where I see myself after graduation...",
      ua: "Де бачу себе після завершення навчання...",
    },
    "https://github.com/",
  ),
];
