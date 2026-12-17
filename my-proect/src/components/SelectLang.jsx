import { useTranslation } from "react-i18next";

const languages = [
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "tj", label: "Тоҷикӣ", flag: "🇹🇯" },
];

export default function LanguageSelect() {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || i18n.language;
  const activeLanguage = languages.find(
    (lang) => lang.code === currentLanguage
  );

  const changeLanguage = async (language) => {
    await i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  };

  return (
    <div className="relative inline-flex items-center">
      <span className="pointer-events-none absolute left-3 text-lg">
        {activeLanguage?.flag || "🌐"}
      </span>

      <select
        value={activeLanguage?.code || "ru"}
        onChange={(e) => changeLanguage(e.target.value)}
        aria-label="Select language"
        className="
          cursor-pointer
          appearance-none
          rounded-xl
          border border-white/10
          bg-neutral-900
          py-2.5 pl-10 pr-9
          text-sm font-medium text-white
          outline-none
          transition-all duration-200
          hover:border-yellow-400/50
          focus:border-yellow-400
        "
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>

      <svg
        className="pointer-events-none absolute right-3 h-4 w-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
