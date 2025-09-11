import { createContext, useContext, useState, ReactNode } from "react";

type LanguageCode = "en" | "as" | "mn" | "kha" | "ng";

type Dictionary = Record<string, Record<LanguageCode, string>>;

const strings: Dictionary = {
  community_title: {
    en: "Community Dashboard",
    as: "সামগ্ৰীক ডেশ্ব’ব'ৰ্ড",
    mn: "কমিউনিটি ড্যাশবোর্ড",
    kha: "Ka Dashbor Komyuniti",
    ng: "Community Dashboard",
  },
  emergency: { en: "Emergency", as: "জৰুৰী", mn: "জরুরি", kha: "Ka Jingjia- jingïarap", ng: "Emergency" },
};

type LanguageContextValue = {
  lang: LanguageCode;
  setLang: (l: LanguageCode) => void;
  t: (key: keyof typeof strings) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>("en");
  const t = (key: keyof typeof strings) => strings[key]?.[lang] || strings[key]?.en || String(key);
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

export const useI18n = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
};

export const supportedLanguages: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "as", label: "Assamese" },
  { code: "mn", label: "Manipuri" },
  { code: "kha", label: "Khasi" },
  { code: "ng", label: "Nagamese" },
];


