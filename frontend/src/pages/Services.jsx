// src/pages/Services.jsx
import { useContext } from "react";
import { Link } from "react-router-dom";
import { LangContext } from "../contexts/LangContext";

import plomb from "../assets/services/plombier.jpeg";
import elec from "../assets/services/electrique.jpg";
import chauff from "../assets/services/chauffage.jpg";
import nettoyage from "../assets/services/Nettoyage.jpg";
import maintenance from "../assets/services/Maintenance.jpg";

const Services = () => {
  const { lang } = useContext(LangContext);

  const allServices = [
    {
      id: 1,
      title: lang === "ar" ? "سباكة" : "Plomberie",
      description: lang === "ar" ? "تصليح تسرب المياه، تركيب الأنابيب، إصلاح الحنفيات" : "Réparation fuite, installation sanitaire, réparation robinets",
      price: "50 DT",
      rating: "4.5",
      image: plomb,
    },
    {
      id: 2,
      title: lang === "ar" ? "كهرباء" : "Électricité",
      description: lang === "ar" ? "تركيب كهربائي، إصلاح الأعطال، تركيب الإنارة" : "Installation électrique, dépannage, installation éclairage",
      price: "60 DT",
      rating: "4.6",
      image: elec,
    },
    {
      id: 3,
      title: lang === "ar" ? "تسخين" : "Chauffage",
      description: lang === "ar" ? "صيانة نظام التدفئة، إصلاح السخانات، تركيب الرادياتير" : "Maintenance chauffage, réparation chauffe-eau, installation radiateurs",
      price: "70 DT",
      rating: "4.7",
      image: chauff,
    },
    {
      id: 4,
      title: lang === "ar" ? "تنظيف" : "Nettoyage",
      description: lang === "ar" ? "تنظيف شامل للمنزل، تنظيف السجاد، تنظيف النوافذ" : "Nettoyage complet, nettoyage tapis, nettoyage vitres",
      price: "40 DT",
      rating: "4.4",
      image: nettoyage,
    },
    {
      id: 5,
      title: lang === "ar" ? "صيانة" : "Maintenance",
      description: lang === "ar" ? "صيانة عامة، إصلاحات صغيرة، تركيب الأثاث" : "Maintenance générale, petites réparations, montage meubles",
      price: "55 DT",
      rating: "4.8",
      image: maintenance,
    },
    {
      id: 6,
      title: lang === "ar" ? "دهان" : "Peinture",
      description: lang === "ar" ? "دهان الجدران، تجديد المنزل، أعمال الدهان الداخلي والخارجي" : "Peinture murs, rénovation, peinture intérieure et extérieure",
      price: "45 DT",
      rating: "4.3",
      image: "https://via.placeholder.com/400x250/FFD700/FFFFFF?text=Peinture",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {lang === "ar" ? "جميع الخدمات" : "Tous les services"}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {lang === "ar" 
              ? "استعرض جميع خدماتنا المنزلية المتاحة واختر ما يناسب احتياجاتك"
              : "Parcourez tous nos services à domicile disponibles et choisissez celui qui correspond à vos besoins"
            }
          </p>
        </div>

        {/* Search Filter */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder={lang === "ar" ? "ابحث عن خدمة..." : "Rechercher un service..."}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              {lang === "ar" ? "بحث" : "Rechercher"}
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="h-56 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm">
                    ⭐ {service.rating}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-green-600">{service.price}</span>
                    <span className="text-gray-500 text-sm">
                      {lang === "ar" ? " / للساعة" : " / heure"}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Link
                      to={`/service/${service.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      {lang === "ar" ? "التفاصيل" : "Détails"}
                    </Link>
                    <Link
                      to={`/create-request?service=${service.title}`}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                      {lang === "ar" ? "اطلب" : "Demander"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800"
          >
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>{lang === "ar" ? "العودة إلى الرئيسية" : "Retour à l'accueil"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;