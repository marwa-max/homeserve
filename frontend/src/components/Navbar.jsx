import { useContext } from "react";
import { LangContext } from "../contexts/LangContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { lang, setLang } = useContext(LangContext);

  const translations = {
    fr: {
      home: "Accueil",
      services: "Services",
      becomeProvider: "Devenir Prestataire",
      login: "Connexion",
    },
    ar: {
      home: "الرئيسية",
      services: "الخدمات",
      becomeProvider: "كن مقدم خدمة",
      login: "تسجيل الدخول",
    },
    en: {
      home: "Home",
      services: "Services",
      becomeProvider: "Become a Provider",
      login: "Login",
    },
  };

  const t = translations[lang];

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-blue-700">
            <Link to="/">HomeServe Hub</Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-blue-700">
              {t.home}
            </Link>
            <Link to="/services" className="text-gray-700 hover:text-blue-700">
              {t.services}
            </Link>
            <Link to="/become-provider" className="text-gray-700 hover:text-blue-700">
              {t.becomeProvider}
            </Link>
            <Link to="/login" className="text-gray-700 hover:text-blue-700">
              {t.login}
            </Link>
            <div className="flex space-x-2">
              <button
                onClick={() => setLang("fr")}
                className={`px-3 py-1 rounded ${
                  lang === "fr" ? "bg-blue-700 text-white" : "bg-gray-200"
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLang("ar")}
                className={`px-3 py-1 rounded ${
                  lang === "ar" ? "bg-blue-700 text-white" : "bg-gray-200"
                }`}
              >
                AR
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded ${
                  lang === "en" ? "bg-blue-700 text-white" : "bg-gray-200"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;