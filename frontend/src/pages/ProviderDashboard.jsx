import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { LangContext } from '../contexts/LangContext';
import translations from '../utils/translations';

const ProviderDashboard = () => {
  const { lang } = useContext(LangContext);
  const t = translations[lang];
  
  const [activeTab, setActiveTab] = useState('missions');
  
  const stats = [
    { label: t.activeMissions || 'Missions actives', value: '2' },
    { label: t.completedMissions || 'Missions terminées', value: '45' },
    { label: t.averageRating || 'Note moyenne', value: '4.8' },
    { label: t.monthlyEarnings || 'Gains ce mois', value: '1250 DT' },
  ];
  
  const missions = [
    {
      id: 1,
      title: t.plumbingRepair || 'Réparation plomberie',
      status: 'in_progress',
      priority: 'urgent',
      client: 'J. Moreau',
      city: 'Paris',
      date: '15 fév 2024',
      time: '14:00',
    },
    {
      id: 2,
      title: t.electricalInstallation || 'Installation électrique',
      status: 'scheduled',
      priority: 'normal',
      client: 'S. Lefèvre',
      city: 'Lyon',
      date: '20 fév 2024',
      time: '09:00',
    },
  ];
  
  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="flex">
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">HomeServe Hub</h1>
            <nav className="space-y-4">
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={`w-full text-left px-4 py-3 rounded-lg ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                {t.dashboard || 'Tableau de bord'}
              </button>
              <button 
                onClick={() => setActiveTab('missions')}
                className={`w-full text-left px-4 py-3 rounded-lg ${activeTab === 'missions' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                {t.missions || 'Missions'}
              </button>
              <button 
                onClick={() => setActiveTab('availability')}
                className={`w-full text-left px-4 py-3 rounded-lg ${activeTab === 'availability' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                {t.availability || 'Disponibilité'}
              </button>
              <Link 
                to="/settings"
                className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                {t.settings || 'Paramètres'}
              </Link>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {t.providerDashboard || 'Tableau de bord Prestataire'}
            </h2>
            <p className="text-gray-600">
              {t.welcomeBack || 'Bienvenue dans votre espace prestataire'}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Missions */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">{t.myMissions || 'Mes missions'}</h3>
                  <Link to="/missions" className="text-blue-600 hover:text-blue-800">
                    {t.viewAll || 'Voir tout'}
                  </Link>
                </div>

                <div className="space-y-6">
                  {missions.map(mission => (
                    <div key={mission.id} className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-lg font-bold text-gray-800 mb-2">{mission.title}</h4>
                          <div className="flex items-center space-x-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${mission.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                              {mission.status === 'in_progress' ? t.inProgress || 'En cours' : t.scheduled || 'Programmé'}
                            </span>
                            {mission.priority === 'urgent' && (
                              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-bold">
                                {t.urgent || 'Urgent'}
                              </span>
                            )}
                          </div>
                        </div>
                        <Link to={`/mission/${mission.id}`} className="text-blue-600 hover:text-blue-800">
                          {t.details || 'Détails'}
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                          <div className="text-gray-500 text-sm">{t.client || 'Client'}</div>
                          <div className="font-bold">{mission.client}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-sm">{t.city || 'Ville'}</div>
                          <div className="font-bold">{mission.city}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-sm">{t.date || 'Date'}</div>
                          <div className="font-bold">{mission.date}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-sm">{t.time || 'Heure'}</div>
                          <div className="font-bold">{mission.time}</div>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
                          {t.details || 'Détails'}
                        </button>
                        <button className="flex-1 border border-green-600 text-green-600 hover:bg-green-50 py-2 rounded-lg">
                          {t.complete || 'Terminer'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  {t.availability || 'Disponibilité'}
                </h3>
                
                <div className="space-y-6">
                  {days.map(day => (
                    <div key={day} className="flex justify-between items-center">
                      <div className="font-medium text-gray-700">{day}</div>
                      <div className="flex items-center space-x-3">
                        <label className="text-sm text-gray-600">{t.available || 'Disponible'}</label>
                        <div className="relative">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-12 h-6 bg-gray-200 rounded-full peer-checked:bg-green-500 transition"></div>
                          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-6"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-4">{t.workingHours || 'Heures de travail'}</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>{t.morning || 'Matin'}</span>
                      <span className="font-bold">08:00 - 12:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.afternoon || 'Après-midi'}</span>
                      <span className="font-bold">14:00 - 18:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;