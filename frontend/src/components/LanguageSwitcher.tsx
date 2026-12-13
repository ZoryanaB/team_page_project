
type Language = 'en' | 'ua';

type LanguageSwitcherProps = {
  language: Language;
  onChange: (language: Language) => void;
};

const LanguageSwitcher = ({
  language,
  onChange,
}: LanguageSwitcherProps) => (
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

export default LanguageSwitcher;