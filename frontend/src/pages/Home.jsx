import { useContext } from "react";
import { Link } from "react-router-dom";
import { LangContext } from "../contexts/LangContext";
import t from "../utils/translations";

import hero from "../assets/page1.webp";
import plomb from "../assets/services/plombier.jpeg";
import elec from "../assets/services/electrique.jpg";
import chauff from "../assets/services/chauffage.jpg";
import nettoyage from "../assets/services/Nettoyage.jpg"; // تأكد من وجود الصورة
import maintenance from "../assets/services/Maintenance.jpg"; // تأكد من وجود الصورة

const Home = () => {
  const { lang } = useContext(LangContext);

  const services = [
    {
      id: 1,
      title: lang === "ar" ? "سباكة" : "Plomberie",
      description: lang === "ar" ? "تصليح تسرب المياه" : "Réparation fuite eau",
      price: "50 DT",
      rating: "4.5",
      image: plomb,
      icon: "🚰"
    },
    {
      id: 2,
      title: lang === "ar" ? "كهرباء" : "Électricité",
      description: lang === "ar" ? "تركيب كهربائي" : "Installation électrique",
      price: "60 DT",
      rating: "4.6",
      image: elec,
      icon: "⚡"
    },
    {
      id: 3,
      title: lang === "ar" ? "تسخين" : "Chauffage",
      description: lang === "ar" ? "صيانة نظام التدفئة" : "Maintenance chauffage",
      price: "70 DT",
      rating: "4.7",
      image: chauff,
      icon: "🔥"
    },
    {
      id: 4,
      title: lang === "ar" ? "تنظيف" : "Nettoyage",
      description: lang === "ar" ? "تنظيف شامل للمنزل" : "Nettoyage complet",
      price: "40 DT",
      rating: "4.4",
      image: nettoyage,
      icon: "🧹"
    },
    {
      id: 5,
      title: lang === "ar" ? "صيانة" : "Maintenance",
      description: lang === "ar" ? "صيانة عامة وإصلاحات" : "Maintenance générale",
      price: "55 DT",
      rating: "4.8",
      image: maintenance,
      icon: "🔧"
    },
  ];

  const stats = [
    { number: "50k+", label: lang === "ar" ? "خدمات منجزة" : "services délivrés", icon: "✅" },
    { number: "98%", label: lang === "ar" ? "رضا العملاء" : "satisfaction client", icon: "⭐" },
    { number: "30+", label: lang === "ar" ? "سنة خبرة" : "ans d'expérience", icon: "🕒" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <span className="text-sm font-semibold">
                {lang === "ar" ? "خدمات موثوقة" : "Services vérifiés"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {lang === "ar" 
                ? "خدمات منزلية موثوقة في 60 ثانية" 
                : "Des services à domicile fiables, en 60 secondes"
              }
            </h1>

            {/* Subtitle */}
            <p className="text-xl mb-10 opacity-90">
              {lang === "ar" 
                ? "سباكة، كهرباء، تنظيف، صيانة... محترفون موثوقون، بمساعدة الذكاء الاصطناعي" 
                : "Plomberie, électricité, nettoyage, maintenance... des pros vérifiés, assistés par l'IA"
              }
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-2xl p-2 shadow-2xl max-w-2xl">
              <div className="flex">
                <input
                  type="text"
                  placeholder={lang === "ar" ? "ابحث عن خدمة... (مثال: تسرب مياه)" : "Rechercher un service... (ex: fuite d'eau)"}
                  className="flex-1 px-4 py-3 text-gray-800 rounded-lg outline-none"
                />
                <button className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition">
                  {lang === "ar" ? "بحث" : "Rechercher"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              {lang === "ar" ? "خدماتنا" : "Nos Services"}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {lang === "ar" 
                ? "اختر من بين خدماتنا المتعددة والمتنوعة" 
                : "Choisissez parmi nos services multiples et variés"
              }
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {services.map((service) => (
              <div 
                key={service.id}
                className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition"
              >
                {/* Image */}
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{service.icon}</span>
                        <h3 className="text-lg font-bold text-gray-800">{service.title}</h3>
                      </div>
                      <div className="text-yellow-500 text-sm flex items-center">
                        <span>★</span>
                        <span className="ml-1 font-bold">{service.rating}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <div className="text-xl font-bold text-green-600">{service.price}</div>
                      <div className="text-gray-500 text-xs">
                        {lang === "ar" ? "/ للساعة" : "/ par heure"}
                      </div>
                    </div>
                    <Link
                      to={`/create-request?service=${service.title}`}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                    >
                      {lang === "ar" ? "اطلب الخدمة" : "Demander le service"}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center bg-green-500 text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-green-600 transition"
            >
              <span>
                {lang === "ar" ? "عرض جميع الخدمات" : "Voir tous les services"}
              </span>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== AI ASSISTANT SECTION ===== */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
                <span className="text-sm font-semibold">✨ AI Assistant</span>
              </div>
              
              <h2 className="text-3xl font-bold mb-6">
                {lang === "ar" 
                  ? "مساعد الذكاء الاصطناعي للطلبات الدقيقة" 
                  : "Assistance IA pour des demandes précises"
                }
              </h2>
              
              <p className="text-lg mb-8 opacity-90">
                {lang === "ar"
                  ? "يساعدك وصف احتياجك بدقة، مما يضمن وصول الفني لجميع المعلومات"
                  : "Notre assistant intelligent vous aide à décrire votre besoin en détail"
                }
              </p>
              
              <Link
                to="/create-request?ai=true"
                className="inline-flex items-center bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
              >
                <span>
                  {lang === "ar" ? "ابدأ مع الذكاء الاصطناعي" : "Créer une demande assistée"}
                </span>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {/* Right Chat Mockup */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="space-y-4">
                {/* AI Message */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white text-sm">AI</span>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-4 max-w-[80%]">
                    <p>
                      {lang === "ar"
                        ? "أهلاً! يمكنني مساعدتك في وصف المشكلة بدقة للحصول على أفضل خدمة"
                        : "Bonjour ! Je peux vous aider à décrire votre problème précisément"
                      }
                    </p>
                  </div>
                </div>

                {/* User Message */}
                <div className="flex justify-end">
                  <div className="bg-blue-500 rounded-2xl p-4 max-w-[80%]">
                    <p>
                      {lang === "ar"
                        ? "لدي تسرب مياه في المطبخ"
                        : "J'ai une fuite d'eau dans la cuisine"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;