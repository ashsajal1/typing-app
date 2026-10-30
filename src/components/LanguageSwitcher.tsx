import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'ja', name: '日本語' },
  { code: 'zh', name: '中文' },
  { code: 'ko', name: '한국어' },
  { code: 'ru', name: 'Русский' },
  { code: 'ar', name: 'العربية' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'bn', name: 'বাংলা' }
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
  };

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  return (
    <div className="dropdown dropdown-end relative" tabIndex={0} role="menu">
      <button tabIndex={0} className="btn btn-ghost btn-sm gap-2" aria-haspopup="true" aria-expanded="false">
        <Globe size={16} strokeWidth={1.5} />
        <span className="hidden sm:inline">{currentLanguage.name}</span>
      </button>
      <ul className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-box w-52 max-h-96 overflow-y-auto z-50 mt-1 min-w-[12rem]">
        {languages.map((lang) => (
          <li key={lang.code} role="none">
            <button
              onClick={() => changeLanguage(lang.code)}
              role="menuitem"
              className={`flex items-center justify-between w-full px-3 py-2 rounded-lg ${
                i18n.language === lang.code ? 'bg-primary/10 text-primary' : 'hover:bg-base-200'
              }`}
            >
              <span className="truncate">{lang.name}</span>
              {i18n.language === lang.code && (
                <span className="text-primary ms-2">✓</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LanguageSwitcher; 