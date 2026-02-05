// src/pages/CreateRequest.jsx
import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LangContext } from "../contexts/LangContext";

const CreateRequest = () => {
  const { lang } = useContext(LangContext);
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: "",
    specificService: "",
    detailedDescription: "",
    urgency: "",
    address: "",
    date: "",
    time: "",
    phone: "",
    photos: []
  });

  // أنواع الخدمات
  const serviceTypes = [
    { id: 1, name: lang === "ar" ? "سباكة" : "Plomberie", icon: "🚰", color: "from-blue-500 to-blue-700" },
    { id: 2, name: lang === "ar" ? "كهرباء" : "Électricité", icon: "⚡", color: "from-yellow-500 to-yellow-700" },
    { id: 3, name: lang === "ar" ? "تسخين" : "Chauffage", icon: "🔥", color: "from-red-500 to-red-700" },
    { id: 4, name: lang === "ar" ? "صيانة" : "Maintenance", icon: "🔧", color: "from-gray-600 to-gray-800" },
    { id: 5, name: lang === "ar" ? "تنظيف" : "Nettoyage", icon: "🧹", color: "from-green-500 to-green-700" },
    { id: 6, name: lang === "ar" ? "دهان" : "Peinture", icon: "🎨", color: "from-purple-500 to-purple-700" },
  ];

  // الخدمات المتخصصة حسب النوع
  const specificServices = {
    "Plomberie": [
      "Réparation de fuite d'eau",
      "Débouchage de canalisation",
      "Installation de robinet",
      "Problème de chauffe-eau",
      "Autre"
    ],
    "Électricité": [
      "Panne de courant",
      "Installation de prise électrique",
      "Problème d'éclairage",
      "Tableau électrique",
      "Autre"
    ],
    "Chauffage": [
      "Chaudière en panne",
      "Radiateur froid",
      "Thermostat défectueux",
      "Entretien chaudière",
      "Autre"
    ],
    "Maintenance": [
      "Montage de meuble",
      "Réparation de porte",
      "Problème de fenêtre",
      "Petites réparations",
      "Autre"
    ],
    "Nettoyage": [
      "Nettoyage complet",
      "Nettoyage de tapis",
      "Nettoyage de vitres",
      "Nettoyage après travaux",
      "Autre"
    ],
    "Peinture": [
      "Peinture murale",
      "Peinture plafond",
      "Rénovation peinture",
      "Peinture extérieure",
      "Autre"
    ]
  };

  const urgencyLevels = [
    { id: 1, level: lang === "ar" ? "عاجل (اليوم)" : "Urgent (Aujourd'hui)", color: "bg-red-500" },
    { id: 2, level: lang === "ar" ? "قريب (هذا الأسبوع)" : "Proche (Cette semaine)", color: "bg-orange-500" },
    { id: 3, level: lang === "ar" ? "غير عاجل (متى كان ذلك مناسبًا)" : "Non urgent (Quand cela convient)", color: "bg-green-500" }
  ];

  const timeSlots = [
    "08:00 - 10:00",
    "10:00 - 12:00",
    "14:00 - 16:00",
    "16:00 - 18:00",
    "18:00 - 20:00"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleServiceSelect = (service) => {
    setFormData({ ...formData, serviceType: service });
  };

  const handleUrgencySelect = (level) => {
    setFormData({ ...formData, urgency: level });
  };

  const handleTimeSelect = (time) => {
    setFormData({ ...formData, time });
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Submit form
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    // Here you would typically send data to backend
    console.log("Form submitted:", formData);
    navigate("/my-requests");
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, photos: [...formData.photos, ...files] });
  };

  const removePhoto = (index) => {
    const newPhotos = formData.photos.filter((_, i) => i !== index);
    setFormData({ ...formData, photos: newPhotos });
  };

  // Progress steps
  const steps = [
    { number: 1, title: lang === "ar" ? "نوع الخدمة" : "Type de service" },
    { number: 2, title: lang === "ar" ? "التفاصيل" : "Détails" },
    { number: 3, title: lang === "ar" ? "الجدولة" : "Planning" },
    { number: 4, title: lang === "ar" ? "التأكيد" : "Confirmation" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {lang === "ar" ? "إنشاء طلب جديد" : "Créer une demande"}
          </h1>
          <p className="text-gray-600">
            {lang === "ar" 
              ? "املأ النموذج التالي لطلب خدمة منزلية"
              : "Remplissez le formulaire ci-dessous pour demander un service à domicile"
            }
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between relative">
            {/* Line */}
            <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 z-0"></div>
            
            {steps.map((s, index) => (
              <div key={s.number} className="flex flex-col items-center relative z-10">
                {/* Circle */}
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  ${step >= s.number 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white' 
                    : 'bg-white border-2 border-gray-300 text-gray-400'
                  } font-bold text-lg mb-2 transition-all duration-300
                `}>
                  {s.number}
                </div>
                
                {/* Label */}
                <span className={`text-sm font-medium ${step >= s.number ? 'text-blue-600' : 'text-gray-500'}`}>
                  {s.title}
                </span>
                
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className={`
                    absolute top-4 left-10 -right-10 h-1 z-0
                    ${step > s.number ? 'bg-gradient-to-r from-blue-600 to-blue-800' : 'bg-gray-200'}
                  `}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          
          {/* Step 1: Type de service */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {lang === "ar" ? "اختر نوع الخدمة" : "Quel type de service recherchez-vous ?"}
              </h2>
              <p className="text-gray-600 mb-8">
                {lang === "ar" 
                  ? "حدد الفئة الرئيسية للخدمة التي تحتاجها"
                  : "Sélectionnez la catégorie principale du service dont vous avez besoin"
                }
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {serviceTypes.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.name)}
                    className={`
                      flex flex-col items-center justify-center p-6 rounded-xl border-2
                      transition-all duration-300 hover:shadow-lg hover:-translate-y-1
                      ${formData.serviceType === service.name 
                        ? `border-blue-500 bg-gradient-to-br ${service.color} text-white` 
                        : 'border-gray-200 hover:border-blue-300'
                      }
                    `}
                  >
                    <div className="text-4xl mb-3">{service.icon}</div>
                    <div className="font-medium text-center">{service.name}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Détails */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {lang === "ar" ? "وصف الطلب" : "Décrivez votre besoin"}
              </h2>
              <p className="text-gray-600 mb-8">
                {lang === "ar" 
                  ? "أدخل التفاصيل الكاملة للمشكلة"
                  : "Entrez les détails complets de votre problème"
                }
              </p>
              
              <div className="space-y-8">
                {/* Service spécifique */}
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    {lang === "ar" ? "خدمة محددة" : "Service spécifique"}
                  </label>
                  <select
                    name="specificService"
                    value={formData.specificService}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                  >
                    <option value="">{lang === "ar" ? "اختر خدمة محددة" : "Sélectionnez un service spécifique"}</option>
                    {formData.serviceType && specificServices[formData.serviceType]?.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                  <p className="text-gray-500 text-sm mt-2">
                    {lang === "ar" ? "مثال: إصلاح تسرب المياه" : "Ex: Réparation de fuite d'eau"}
                  </p>
                </div>

                {/* Description détaillée */}
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    {lang === "ar" ? "وصف مفصل" : "Description détaillée"}
                  </label>
                  <textarea
                    name="detailedDescription"
                    value={formData.detailedDescription}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder={lang === "ar" ? "صف المشكلة بالتفصيل..." : "Décrivez le problème en détail..."}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none resize-none"
                  />
                </div>

                {/* Adresse */}
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    {lang === "ar" ? "العنوان" : "Adresse"}
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder={lang === "ar" ? "عنوان التدخل" : "Adresse d'intervention"}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                  />
                </div>

                {/* Photos */}
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    {lang === "ar" ? "إضافة صور (اختياري)" : "Ajouter des photos (optionnel)"}
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                    <label htmlFor="photo-upload" className="cursor-pointer block">
                      <div className="text-4xl mb-4">📷</div>
                      <p className="text-gray-600 mb-2">
                        {lang === "ar" ? "انقر لرفع الصور" : "Cliquez pour télécharger des photos"}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {lang === "ar" ? "JPEG, PNG, أو GIF (الحد الأقصى 5 صور)" : "JPEG, PNG, ou GIF (max 5 photos)"}
                      </p>
                    </label>
                  </div>
                  
                  {/* Preview des photos */}
                  {formData.photos.length > 0 && (
                    <div className="mt-4 grid grid-cols-5 gap-2">
                      {formData.photos.map((photo, index) => (
                        <div key={index} className="relative">
                          <img 
                            src={URL.createObjectURL(photo)} 
                            alt={`Photo ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Urgence */}
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    {lang === "ar" ? "مستوى العجلة" : "Niveau d'urgence"}
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {urgencyLevels.map((urg) => (
                      <button
                        key={urg.id}
                        type="button"
                        onClick={() => handleUrgencySelect(urg.level)}
                        className={`
                          p-4 rounded-xl border-2 text-left transition
                          ${formData.urgency === urg.level 
                            ? `${urg.color} text-white border-transparent` 
                            : 'border-gray-200 hover:border-gray-300'
                          }
                        `}
                      >
                        <div className="font-medium">{urg.level}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Planning */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {lang === "ar" ? "جدولة الموعد" : "Planifier l'intervention"}
              </h2>
              <p className="text-gray-600 mb-8">
                {lang === "ar" 
                  ? "اختر التاريخ والوقت المناسبين"
                  : "Sélectionnez la date et l'heure qui vous conviennent"
                }
              </p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Date et heure */}
                <div>
                  <div className="mb-6">
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      {lang === "ar" ? "التاريخ" : "Date"}
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      {lang === "ar" ? "الوقت" : "Créneau horaire"}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((slot, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleTimeSelect(slot)}
                          className={`
                            p-4 rounded-xl border-2 transition text-center
                            ${formData.time === slot 
                              ? 'bg-blue-600 text-white border-blue-600' 
                              : 'border-gray-200 hover:border-blue-400'
                            }
                          `}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Numéro de téléphone */}
                  <div className="mt-6">
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      {lang === "ar" ? "رقم الهاتف للتواصل" : "Numéro de téléphone"}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder={lang === "ar" ? "رقم الهاتف" : "Votre numéro de téléphone"}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                    />
                  </div>
                </div>

                {/* Résumé */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">
                    {lang === "ar" ? "ملخص الطلب" : "Résumé de la demande"}
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">{lang === "ar" ? "نوع الخدمة" : "Type de service"}:</span>
                      <span className="font-semibold">{formData.serviceType}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">{lang === "ar" ? "الخدمة المحددة" : "Service spécifique"}:</span>
                      <span className="font-semibold">{formData.specificService || "-"}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">{lang === "ar" ? "العنوان" : "Adresse"}:</span>
                      <span className="font-semibold">{formData.address || "-"}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">{lang === "ar" ? "العجلة" : "Urgence"}:</span>
                      <span className="font-semibold">{formData.urgency || "-"}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">{lang === "ar" ? "التاريخ" : "Date"}:</span>
                      <span className="font-semibold">{formData.date || "-"}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">{lang === "ar" ? "الوقت" : "Horaire"}:</span>
                      <span className="font-semibold">{formData.time || "-"}</span>
                    </div>
                    
                    <div className="pt-6 border-t border-gray-200">
                      <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition">
                        {lang === "ar" ? "تأكيد الموعد" : "Confirmer le rendez-vous"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 mb-8">
                <div className="flex items-center">
                  <div className="text-green-600 text-4xl mr-4">✅</div>
                  <div>
                    <h3 className="text-2xl font-bold text-green-800 mb-2">
                      {lang === "ar" ? "تم إنشاء الطلب بنجاح!" : "Demande créée avec succès !"}
                    </h3>
                    <p className="text-green-600">
                      {lang === "ar" 
                        ? "رقم الطلب: #HSH-2024-001" 
                        : "Numéro de demande: #HSH-2024-001"
                      }
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Détails de la demande */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">
                    {lang === "ar" ? "تفاصيل الطلب" : "Détails de la demande"}
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="border-b border-gray-200 pb-4">
                      <h4 className="text-lg font-bold text-gray-800 mb-2">
                        {formData.specificService || formData.serviceType}
                      </h4>
                      <p className="text-gray-600">
                        {formData.detailedDescription || lang === "ar" ? "لا يوجد وصف مفصل" : "Aucune description détaillée"}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-gray-600 text-sm">{lang === "ar" ? "العنوان" : "Adresse"}</div>
                        <div className="font-semibold">{formData.address}</div>
                      </div>
                      
                      <div>
                        <div className="text-gray-600 text-sm">{lang === "ar" ? "العجلة" : "Urgence"}</div>
                        <div className="font-semibold">{formData.urgency}</div>
                      </div>
                      
                      <div>
                        <div className="text-gray-600 text-sm">{lang === "ar" ? "التاريخ" : "Date"}</div>
                        <div className="font-semibold">{formData.date}</div>
                      </div>
                      
                      <div>
                        <div className="text-gray-600 text-sm">{lang === "ar" ? "الوقت" : "Horaire"}</div>
                        <div className="font-semibold">{formData.time}</div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <div className="text-gray-600 text-sm">{lang === "ar" ? "رقم الهاتف" : "Téléphone"}</div>
                      <div className="font-semibold">{formData.phone}</div>
                    </div>
                  </div>
                </div>
                
                {/* Prochaines étapes */}
                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-blue-800 mb-4">
                      {lang === "ar" ? "ماذا يحدث بعد ذلك؟" : "Prochaines étapes"}
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-center">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3">1</div>
                        <span>{lang === "ar" ? "مراجعة الطلب من قبل فريقنا" : "Revue de la demande par notre équipe"}</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3">2</div>
                        <span>{lang === "ar" ? "مطابقة مع فني مؤهل" : "Mise en relation avec un technicien qualifié"}</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3">3</div>
                        <span>{lang === "ar" ? "تأكيد الموعد النهائي" : "Confirmation du rendez-vous final"}</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-purple-800 mb-4">✨ AI Assistant</h4>
                    <p className="text-purple-700 mb-4">
                      {lang === "ar" 
                        ? "مساعدنا الذكي يمكنه تحسين طلبك للحصول على أفضل خدمة"
                        : "Notre assistant IA peut améliorer votre demande pour un meilleur service"
                      }
                    </p>
                    <button className="text-purple-600 hover:text-purple-800 font-medium">
                      {lang === "ar" ? "تحسين مع الذكاء الاصطناعي" : "Améliorer avec l'IA"}
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/my-requests"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-4 rounded-xl font-bold"
                >
                  {lang === "ar" ? "مشاهدة طلباتي" : "Voir mes demandes"}
                </Link>
                <Link
                  to="/"
                  className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 text-center py-4 rounded-xl font-bold"
                >
                  {lang === "ar" ? "العودة للرئيسية" : "Retour à l'accueil"}
                </Link>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          {step < 4 && (
            <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
              {step > 1 && (
                <button
                  onClick={handlePrev}
                  className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition"
                >
                  ← {lang === "ar" ? "السابق" : "Précédent"}
                </button>
              )}
              
              <div className="ml-auto">
                <button
                  onClick={handleNext}
                  disabled={
                    (step === 1 && !formData.serviceType) ||
                    (step === 2 && (!formData.detailedDescription || !formData.address))
                  }
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-900 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {step === 3 
                    ? (lang === "ar" ? "إنشاء الطلب" : "Créer la demande") 
                    : (lang === "ar" ? "التالي" : "Suivant")} →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Aide et support */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>
            {lang === "ar" 
              ? "بحاجة للمساعدة؟ اتصل بنا على 1234 567 70 أو "
              : "Besoin d'aide ? Appelez-nous au 70 567 1234 ou "
            }
            <Link to="/contact" className="text-blue-600 hover:text-blue-800">
              {lang === "ar" ? "اتصل بنا" : "contactez-nous"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreateRequest;