import type { Language } from "../types/team.ts";

type Language = "en" | "ua";

type AIAcknowledgmentProps = {
  language: Language;
};

const AIAcknowledgment = ({
  language,
}: AIAcknowledgmentProps) => {
  const content = {
    en: {
      heading: "HUMAN IDEAS · AI ASSISTANCE",
      description: (
        <>
          This page was developed with assistance from{" "}
          <strong className="font-semibold text-[#30263d]">
            ChatGPT
          </strong>{" "}
          in copywriting, content refinement, and React/TypeScript
          development guidance. Creative direction, decisions & final
          approval: the team.
        </>
      ),
    },
    ua: {
      heading: "ЛЮДСЬКІ ІДЕЇ · ЗА ПІДТРИМКИ ШІ",
      description: (
        <>
          Цю сторінку створено за допомогою{" "}
          <strong className="font-semibold text-[#30263d]">
            ChatGPT
          </strong>{" "}
          під час написання текстів, удосконалення контенту та отримання
          рекомендацій із розробки на React/TypeScript. Креативний напрям,
          рішення та остаточне затвердження — за командою.
        </>
      ),
    },
  };

  const text = content[language];

  return (
    <footer
      className="
        mx-auto flex w-full max-w-[850px]
        flex-col items-center
        px-5 py-10
        text-center
      "
    >
      <div className="flex items-center gap-2">
        <span
          className="
            text-[10px] font-bold
            uppercase tracking-[0.18em]
            text-[#8c7410]
          "
        >
          {text.heading}
        </span>
      </div>

      <p
        className="
          mt-4 w-full max-w-[760px]
          text-xs sm:text-sm
          font-medium leading-relaxed
          text-[#30263d]
        "
      >
        {text.description}
      </p>
    </footer>
  );
};

export default AIAcknowledgment;
