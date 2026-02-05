import { useContext } from "react";
import { LangContext } from "../contexts/LangContext";
import translations from "../utils/translations";
import { Link } from "react-router-dom";

const RequestDetails = () => {
  const { lang } = useContext(LangContext);
  const t = translations[lang];

  const request = {
    id: "HSH-2024-001",
    title: t.repairWaterLeak || "Réparation de fuite d'eau",
    provider: "K. Mendes",
    address: "123 Rue de la République, Paris",
    date: "15 fév 2024",
    time: "14:00 - 16:00",
    category: t.plomberie || "Plomberie",
    description: t.waterLeakDescription || "Fuite d'eau importante sous l'évier de la cuisine. Nécessite intervention rapide.",
  };

  const timeline = [
    { status: t.requestCreated || "Demande créée", date: "12 fév 2024 à 10:30", completed: true },
    { status: t.providerAssigned || "Prestataire assigné", date: "12 fév 2024 à 11:15", completed: true },
    { status: t.interventionInProgress || "Intervention en cours", date: "15 fév 2024 à 14:00", current: true },
    { status: t.interventionCompleted || "Intervention terminée", date: "", pending: true },
    { status: t.invoiceSent || "Facture envoyée", date: "", pending: true },
  ];

  const invoice = [
    { item: t.plumbingIntervention || "Intervention plomberie", qty: "2 h", price: "50 DT", total: "100 DT" },
    { item: t.replacementParts || "Pièces de rechange", qty: "1", price: "20 DT", total: "20 DT" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {t.requestDetails || "Détails de la demande"}
          </h1>
          <div className="flex items-center text-gray-600">
            <span className="mr-2">📋</span>
            {t.requestNumber || "Demande"} #{request.id}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Request Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Request Info Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {request.title}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    {t.provider || "Prestataire"}
                  </h3>
                  <p className="text-gray-800">{request.provider}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    {t.address || "Adresse"}
                  </h3>
                  <p className="text-gray-800">{request.address}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    {t.dateTime || "Date & Heure"}
                  </h3>
                  <p className="text-gray-800">{request.date} - {request.time}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    {t.category || "Catégorie"}
                  </h3>
                  <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-bold">
                    {request.category}
                  </span>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-700 mb-2">
                  {t.description || "Description"}
                </h3>
                <p className="text-gray-600">{request.description}</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                {t.requestTracking || "Suivi de la demande"}
              </h2>
              
              <div className="space-y-6">
                {timeline.map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${step.completed ? 'bg-green-500 text-white' : step.current ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                      {step.completed ? '✓' : index + 1}
                    </div>
                    <div className="flex-grow">
                      <div className="font-medium text-gray-800">{step.status}</div>
                      {step.date && (
                        <div className="text-sm text-gray-500">{step.date}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Invoice */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                {t.estimatedInvoice || "Facture estimée"}
              </h2>
              
              <div className="space-y-4 mb-6">
                {invoice.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-gray-800">{item.item}</div>
                      <div className="text-sm text-gray-500">
                        {item.qty} × {item.price}
                      </div>
                    </div>
                    <div className="font-bold text-gray-800">{item.total}</div>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center mb-6">
                  <div className="font-bold text-gray-800">{t.total || "Total"}</div>
                  <div className="text-2xl font-bold text-blue-600">120 DT</div>
                </div>
                
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold mb-3">
                  📌 {t.downloadInvoice || "Télécharger la facture"}
                </button>
                
                <Link
                  to="/messages"
                  className="w-full border border-blue-600 text-blue-600 hover:bg-blue-50 text-center py-3 rounded-lg font-semibold block"
                >
                  {t.contactProvider || "Contacter le prestataire"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetails;