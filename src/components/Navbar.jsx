import React from "react";
import { LanguageContext } from "../i18n/LanguageContext.jsx";

export default function Navbar() {
  const { lang, setLang } = React.useContext(LanguageContext);

  return (
    <nav className="p-4 flex gap-3 items-center">
      {/* ... lyen yo ... */}
      <select
        value={lang}
        onChange={(e)=>setLang(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="en">EN</option>
        <option value="es">ES</option>
        <option value="fr">FR</option>
        <option value="pt">PT</option>
      </select>
    </nav>
  );
}
