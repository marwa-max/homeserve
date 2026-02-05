import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { LangContext } from '../contexts/LangContext';
import translations from '../utils/translations';

const Messages = () => {
  const { lang } = useContext(LangContext);
  const t = translations[lang];
  
  const [message, setMessage] = useState('');
  
  const conversations = [
    {
      id: 1,
      provider: 'K. Mendes',
      service: t.plumbingRepair || 'Réparation plomberie',
      lastMessage: t.confirmIntervention || 'Je serai là à 14h comme prévu',
      time: 'Il y a 10 min',
      unread: false,
    },
    {
      id: 2,
      provider: 'S. Lefèvre',
      service: t.electricalInstallation || 'Installation électrique',
      lastMessage: t.thanksConfirmation || 'Merci pour la confirmation',
      time: 'Hier',
      unread: true,
    },
  ];
  
  const messages = [
    { sender: 'provider', text: t.helloConfirm || 'Bonjour, je confirme mon intervention pour aujourd\'hui à 14h.', time: '13:50' },
    { sender: 'provider', text: t.willBeThere || 'Je serai là à 14h comme prévu', time: '13:55' },
    { sender: 'user', text: t.perfectThanks || 'Parfait, merci!', time: '14:00' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white shadow-sm px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-800">
            {t.messages || 'Messages'}
          </h1>
        </div>

        <div className="flex">
          {/* Conversations List */}
          <div className="w-1/3 bg-white border-r border-gray-200">
            {conversations.map(conversation => (
              <div 
                key={conversation.id}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer p-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-800">{conversation.provider}</h3>
                  {conversation.unread && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-1">{conversation.service}</p>
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 text-sm truncate">{conversation.lastMessage}</p>
                  <span className="text-gray-400 text-xs">{conversation.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-gray-800">K. Mendes</h2>
                  <p className="text-gray-600 text-sm">{t.plumbingRepair || 'Réparation plomberie'}</p>
                </div>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold">
                  {t.confirmAppointment || 'Confirmer le rendez-vous'}
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md rounded-xl p-4 ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
                    <p>{msg.text}</p>
                    <div className={`text-xs mt-2 ${msg.sender === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-6">
              <div className="flex items-center">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.typeMessage || 'Tapez votre message...'}
                  className="flex-grow px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-r-lg font-semibold">
                  {t.send || 'Envoyer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;