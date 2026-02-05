import { useState, useContext } from "react";
import { LangContext } from "../contexts/LangContext";
import translations from "../utils/translations";

const Providers = () => {
  const { lang } = useContext(LangContext);
  const t = translations[lang];

  const [filters, setFilters] = useState({
    specialty: "Toutes",
    minRating: "Toutes",
    city: "",
  });

  const providers = [
    {
      id: 1,
      name: "S. Lefèvre",
      city: "Paris",
      specialty: "Électricité",
      rating: 4.8,
      hourlyRate: "€45/h",
      reviews: 124,
      available: true,
    },
    {
      id: 2,
      name: "K. Mendes",
      city: "Lyon",
      specialty: "Plomberie",
      rating: 4.7,
      hourlyRate: "€50/h",
      reviews: 98,
      available: true,
    },
    {
      id: 3,
      name: "T. Diallo",
      city: "Marseille",
      specialty: "Nettoyage",
      rating: 4.6,
      hourlyRate: "€35/h",
      reviews: 76,
      available: false,
    },
  ];

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Répertoire des prestataires</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Filtres</h2>
              <div className="mb-6">
                <label className="block mb-2">Spécialité</label>
                <select
                  className="w-full p-3 border-2 border-gray-300 rounded-xl"
                  name="specialty"
                  value={filters.specialty}
                  onChange={handleFilterChange}
                >
                  <option>Toutes</option>
                  <option>Plomberie</option>
                  <option>Électricité</option>
                  <option>Nettoyage</option>
                  <option>Chauffage</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block mb-2">Note min</label>
                <select
                  className="w-full p-3 border-2 border-gray-300 rounded-xl"
                  name="minRating"
                  value={filters.minRating}
                  onChange={handleFilterChange}
                >
                  <option>Toutes</option>
                  <option>4.0</option>
                  <option>4.5</option>
                  <option>4.8</option>
                </select>
              </div>
              <div>
                <label className="block mb-2">Ville</label>
                <input
                  type="text"
                  className="w-full p-3 border-2 border-gray-300 rounded-xl"
                  placeholder="Ex: Paris"
                  name="city"
                  value={filters.city}
                  onChange={handleFilterChange}
                />
              </div>
            </div>
          </div>
          {/* Providers List */}
          <div className="lg:w-3/4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map((provider) => (
                <div
                  key={provider.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold">{provider.name}</h3>
                        <p className="text-gray-600">{provider.city}</p>
                      </div>
                      <div className="text-yellow-500 text-2xl">★ {provider.rating}</div>
                    </div>
                    <div className="mt-4">
                      <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                        {provider.specialty}
                      </span>
                    </div>
                    <div className="mt-6 flex justify-between items-center">
                      <div>
                        <div className="text-2xl font-bold">{provider.hourlyRate}</div>
                        <div className="text-gray-600">{provider.reviews} avis</div>
                      </div>
                      <button
                        className={`px-6 py-2 rounded-full ${
                          provider.available
                            ? "bg-blue-500 text-white hover:bg-blue-600"
                            : "bg-gray-300 text-gray-600 cursor-not-allowed"
                        }`}
                        disabled={!provider.available}
                      >
                        {provider.available ? "Contacter" : "Indisponible"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Providers;