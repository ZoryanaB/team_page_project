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
import kirillPhoto from "../images/kirill.png";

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
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "The superpower is still a mystery, but the intrigue is already there!",
      ua: "Суперсила ще не розкрита, але інтрига вже працює!",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    "",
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
    },
    "https://github.com/artemlsn",
  ),

  createMember(
    sofiaPhoto,
    "Sofiia Kryvoruchko",
    {
      en: "I have completed courses in UI/UX and graphic design and am currently building a portfolio (using Figma, with basic skills in layout implementation). I have experience working with design mockups and visual quality standards, and I am now systematically exploring front-end development and Git. My goal is not just to complete the lessons, but to genuinely learn how to build functional products—and to persist even when facing challenges.",
      ua: "Закінчила курси з UI/UX та графічного дизайну, збираю портфоліо (Figma, базові навички верстки/роботи з макетами). Маю досвід роботи з дизайн-макетами та вимоги до візуальної якості, зараз системно освоюю фронтенд-розробку та Git. Для мене важливо не просто прослухати уроки, а реально навчитися робити робочі речі й не кидати на складнощах",
    },
    {
      en: "No experience.",
      ua: "Немає досвіду.",
    },
    {
      en: "I want to learn how to program and, perhaps in the future, become a freelancer. I aspire to create websites and bring them to life on my own.",
      ua: "Хочу навчитися програмувати, а в майбутньому, можливо, стати фрилансером. Прагну створювати вебсайти та самостійно втілювати їх у життя.",
    },
    {
      en: "I want to master programming, learn to independently find solutions in complex situations, and write code correctly—so that the products I create not only look good but also function properly.",
      ua: "Хочу опанувати програмування, навчитися самостійно знаходити рішення у складних ситуаціях і правильно писати код, щоб створені продукти не лише мали гарний вигляд, а й коректно працювали.",
    },
    {
      en: "Goal-oriented, focused on results, and capable of quickly learning new things. Able to independently tackle complex tasks and see them through to a successful conclusion.",
      ua: "Цілеспрямованість, орієнтація на результат та вміння швидко вчитися нового. Готовий самостійно розбиратися зі складними завданнями до переможного кінця.",
    },
    {
      en: "I am ready to help handle any situation. I am also available to assist fellow students with the UI/UX design of their projects—including selecting color palettes and typography—and to conduct regular interface reviews on specific days (for example, on weekends or in the evenings after regular classes).",
      ua: "Готова допомогти справитися з будь-якою ситуацією. Готова допомагати одногрупникам із UI/UX-оформленням проєктів, підбором кольорів/типографіки та регулярним ревью інтерфейсів у визначені дні (наприклад, у вихідні чи вечори після основних занять)",
    },
    {
      en: "I work as a Junior Frontend Developer or UI/UX Specialist (with front-end implementation skills), both within teams and as a freelancer. I create user-friendly web interfaces, write clean, understandable code, and am actively developing my English skills to work with international clients. I combine design and development in both my own and commercial web projects—transforming mockups into functional websites—while building my portfolio and steadily progressing toward a role within an IT team.",
      ua: "Працюю junior frontend-розробницею або UI/UX-спеціалісткою з навичками верстки в команді чи на фрилансі: створюю зручні вебінтерфейси, пишу зрозумілий код і розвиваю англійську для роботи з міжнародними замовниками. Поєдную дизайн і розробку у власних та комерційних вебпроєктах: перетворюю макети на робочі сайти, поповнюю портфоліо та впевнено рухаюся до позиції в IT-команд",
    },
    "https://github.com/sofiiakr23-ux",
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
  ),

  createMember(
    defaultPhoto,
    "roman.senyk.2005",
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "The superpower is still a mystery, but the intrigue is already there!",
      ua: "Суперсила ще не розкрита, але інтрига вже працює!",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    "",
  ),

  createMember(
    antonPhoto,
    "Anton Fedorets",
    {
      en: "I am a psychotherapist with a PhD in Psychology. I have been practicing since 2011 and am a Gestalt therapist, an EAGT supervisor, and a psychotherapy lecturer. I am also a co-founder of TreatField.com. My interests include tennis, traveling, winter sports, and motorcycles.",
      ua: "Я психотерапевт, маю ступінь PhD з психології. Практикую з 2011 року, є гештальт-терапевтом і супервізором EAGT, викладаю психотерапію. Також є співзасновником платформи TreatField.com. Захоплююся тенісом, подорожами, зимовими видами спорту та мотоциклами.",
    },
    {
      en: "Psychotherapy, supervision, and teaching. Co-founder of TreatField.com, an online psychotherapy platform. Although I do not yet have professional programming experience, I work with a development team, use AI tools, and want to gain a deeper understanding of how technology works.",
      ua: "Психотерапія, супервізія та викладання. Співзасновник онлайн-платформи психотерапії TreatField.com. Поки не маю комерційного досвіду в програмуванні, проте співпрацюю з командою розробників, використовую AI-інструменти та прагну самостійно розуміти принципи роботи технологій.",
    },
    {
      en: "I am developing my own IT product, TreatField, and want to be able to communicate effectively with developers, understand the product architecture independently, and handle some development tasks myself — from building the user interface to developing the backend.",
      ua: "Я розвиваю власний IT-продукт TreatField і хочу вільно спілкуватися з розробниками однією мовою, самостійно розуміти архітектуру продукту та виконувати частину завдань власноруч — від створення інтерфейсу до розробки бекенду.",
    },
    {
      en: "Master the full stack of technologies (HTML/CSS, JavaScript, React, Node.js, and databases), build several portfolio projects, and apply the knowledge gained to real-world tasks within the TreatField project during the course.",
      ua: "Під час навчання опанувати повний стек технологій (HTML/CSS, JavaScript, React, Node.js і бази даних), створити кілька проєктів для портфоліо та застосувати отримані знання під час роботи над реальними завданнями TreatField.",
    },
    {
      en: "The ability to listen, understand people, and support a team throughout the work process. Strong systems thinking and experience launching and developing projects of my own.",
      ua: "Уміння слухати, розуміти людей і підтримувати команду в робочому процесі. Системне мислення та досвід запуску й розвитку власних проєктів.",
    },
    {
      en: "I can help improve team communication, resolve conflicts, maintain motivation, and navigate challenging situations. I can also share my experience in product development from both user experience and business perspectives.",
      ua: "Можу допомогти налагодити командну комунікацію, розв'язувати конфлікти, підтримувати мотивацію та знаходити вихід зі складних ситуацій. Також можу поділитися досвідом розвитку продукту з погляду користувацького досвіду та бізнесу.",
    },
    {
      en: "I combine my background in psychotherapy with an interest in software development. I am developing TreatField and aim to deepen my knowledge of software architecture and programming so that, in the future, I can independently build and improve IT products.",
      ua: "Поєдную досвід у психотерапії з інтересом до розробки: розвиваю TreatField, прагну поглиблювати знання архітектури та програмування й у перспективі самостійно створювати та вдосконалювати IT-продукти.",
    },
    "",
  ),

  createMember(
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
      en: "I have a medical background as a paramedic. I like things to be clear and straightforward, books, nature, and cats. I also have a lot of experience in other fields, which may come in handy.",
      ua: "За освітою фельдшер. Люблю конкретику, книжки, природу та котів. Маю багатий досвід в інших сферах, тож, можливо, він стане у пригоді.",
    },
    {
      en: "Healthcare, customer service, and tourism.",
      ua: "Медицина, сфера обслуговування та туризм.",
    },
    {
      en: "I have always wanted to try myself in software development. I am attracted by the opportunity to create my own projects from scratch. Fullstack development also offers opportunities for remote work and collaboration with international companies.",
      ua: "Завжди хотіла спробувати себе у сфері розробки. Мене приваблює можливість створювати власні проєкти з нуля. Також fullstack-розробка відкриває перспективи віддаленої роботи та співпраці з міжнародними компаніями.",
    },
    {
      en: "I want to learn new things and find my place in the IT industry. I want to create projects independently and achieve good results as a developer.",
      ua: "Навчитися новому та знайти себе у сфері IT. Створювати проєкти самостійно. Вийти на гарний результат як розробник.",
    },
    {
      en: "I strictly follow agreements, rules, and deadlines. I am result-oriented. I have my own way of seeing the structure of a task and organizing it step by step until completion.",
      ua: "Чітке дотримання домовленостей, регламентів і дедлайнів. Орієнтація на результат. Своє бачення схеми задачі та упорядкування її до фінішної прямої.",
    },
    {
      en: "I can help turn a large and complicated task into a clear and structured action plan.",
      ua: "Можу допомогти перетворити велику й заплутану задачу на зрозумілий та послідовний план дій.",
    },
    {
      en: "I want to work as a developer for an international IT company and not be tied to just one country.",
      ua: "Хочу працювати розробником у міжнародній IT-компанії та не бути прив’язаною до однієї країни.",
    },
    "https://github.com/anastasiametis92-star",
  ),

  createMember(
    ivanPhoto,
    "Ivan Rudyk",
    {
      en: "I have a bachelor's degree in Computer Science, but my technical knowledge is currently limited to basic HTML and CSS skills. I have been working as a general laborer for over two years. I know I am capable of more, which is why I decided to enroll in a Full-Stack Development course.",
      ua: "Маю ступінь бакалавра за спеціальністю «Комп'ютерні науки», проте мої технічні знання наразі обмежуються базовими навичками роботи з HTML та CSS. Понад два роки працюю різноробочим. Розумію, що здатний на більше, тому й вирішив пройти курс із Full-Stack розробки.",
    },
    {
      en: "Service industry.",
      ua: "Сфера обслуговування.",
    },
    {
      en: "I want to reach my full potential and achieve great things in life. Of all the software development paths, Full-Stack Development appeals to me the most.",
      ua: "Хочу повністю реалізувати свій потенціал і досягти значних успіхів у житті. Серед усіх напрямів розробки Full-Stack розробка приваблює мене найбільше.",
    },
    {
      en: "Master Full-Stack Development and secure my first job in software development during or shortly after completing the course.",
      ua: "Опанувати Full-Stack розробку та знайти першу роботу у сфері розробки під час навчання або невдовзі після його завершення.",
    },
    {
      en: "I am a quick learner, especially through hands-on experience.",
      ua: "Швидко опановую нові знання та навички на практиці.",
    },
    {
      en: "I am ready to take responsibility for specific technical tasks within a team and deliver my assigned part of the development work on time.",
      ua: "Готовий брати на себе відповідальність за виконання окремих технічних завдань у команді та своєчасно реалізовувати доручену мені частину роботи.",
    },
    {
      en: "Initially, I aim to work as a Junior Full-Stack Developer at a Ukrainian company while improving my English skills, with the long-term goal of working for international companies.",
      ua: "Спочатку планую працювати Junior Full-Stack Developer в українській компанії, паралельно вдосконалюючи знання англійської мови, щоб у майбутньому працевлаштуватися в міжнародній компанії.",
    },
    "https://github.com/VanyaRudyk",
  ),

  createMember(
    defaultPhoto,
    "@deolikan",
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "The superpower is still a mystery, but the intrigue is already there!",
      ua: "Суперсила ще не розкрита, але інтрига вже працює!",
    },
    {
      en: "",
      ua: "",
    },
    {
      en: "",
      ua: "",
    },
    "",
  ),
];
