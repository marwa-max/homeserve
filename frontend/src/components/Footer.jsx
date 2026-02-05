import { useContext } from "react";
import { LangContext } from "../contexts/LangContext";

const Footer = () => {
  const { lang } = useContext(LangContext);

  const translations = {
    fr: {
      rights: "© 2026 HomeServe Hub. Tous droits réservés.",
    },
    ar: {
      rights: "© 2026 HomeServe Hub. جميع الحقوق محفوظة.",
    },
    en: {
      rights: "© 2026 HomeServe Hub. All rights reserved.",
    },
  };

  const t = translations[lang];

  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p>{t.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;