import React from "react";

export const LanguageContext = React.createContext({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = React.useState(localStorage.getItem("lang") || "en");
  React.useEffect(() => { localStorage.setItem("lang", lang); }, [lang]);
  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
