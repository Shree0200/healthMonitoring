import { useI18n, supportedLanguages } from "@/i18n";

const LanguageSwitcher = () => {
  const { lang, setLang } = useI18n();
  return (
    <div className="fixed top-3 right-3 z-50">
      <select
        className="px-2 py-1 text-sm border border-input rounded-md bg-background"
        value={lang}
        onChange={(e) => setLang(e.target.value as any)}
      >
        {supportedLanguages.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSwitcher;


