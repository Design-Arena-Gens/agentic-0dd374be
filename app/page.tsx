'use client';

import { useState } from 'react';
import { Mail, MessageCircle, Settings, CheckCircle, Play, Pause } from 'lucide-react';

interface Automation {
  id: string;
  name: string;
  gmailFilter: string;
  whatsappNumber: string;
  messageTemplate: string;
  isActive: boolean;
}

export default function Home() {
  const [automations, setAutomations] = useState<Automation[]>([
    {
      id: '1',
      name: 'Support Urgent',
      gmailFilter: 'subject:urgent',
      whatsappNumber: '+33612345678',
      messageTemplate: 'Email urgent reçu: {subject}',
      isActive: true,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    gmailFilter: '',
    whatsappNumber: '',
    messageTemplate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAutomation: Automation = {
      id: Date.now().toString(),
      ...formData,
      isActive: false,
    };
    setAutomations([...automations, newAutomation]);
    setFormData({ name: '', gmailFilter: '', whatsappNumber: '', messageTemplate: '' });
    setShowForm(false);
  };

  const toggleAutomation = (id: string) => {
    setAutomations(automations.map(auto =>
      auto.id === id ? { ...auto, isActive: !auto.isActive } : auto
    ));
  };

  const deleteAutomation = (id: string) => {
    setAutomations(automations.filter(auto => auto.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-lg">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Gmail → WhatsApp Automation
                </h1>
                <p className="text-gray-600 mt-1">
                  Envoyez automatiquement des messages WhatsApp depuis vos emails Gmail
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
            >
              <Settings className="w-5 h-5" />
              Nouvelle Automation
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Automations</p>
                <p className="text-3xl font-bold text-gray-800">{automations.length}</p>
              </div>
              <Settings className="w-12 h-12 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Actives</p>
                <p className="text-3xl font-bold text-green-600">
                  {automations.filter(a => a.isActive).length}
                </p>
              </div>
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Messages Envoyés</p>
                <p className="text-3xl font-bold text-indigo-600">47</p>
              </div>
              <MessageCircle className="w-12 h-12 text-indigo-500" />
            </div>
          </div>
        </div>

        {/* New Automation Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Créer une nouvelle automation
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de l'automation
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Ex: Notifications urgentes"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filtre Gmail (recherche)
                </label>
                <input
                  type="text"
                  value={formData.gmailFilter}
                  onChange={(e) => setFormData({ ...formData, gmailFilter: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Ex: from:client@exemple.com subject:urgent"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Utilisez les mêmes filtres que dans Gmail (from:, subject:, has:attachment, etc.)
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Numéro WhatsApp
                </label>
                <input
                  type="tel"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="+33612345678"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Template du message
                </label>
                <textarea
                  value={formData.messageTemplate}
                  onChange={(e) => setFormData({ ...formData, messageTemplate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={3}
                  placeholder="Email reçu: {subject} de {from}"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Variables disponibles: {'{subject}'}, {'{from}'}, {'{body}'}, {'{date}'}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Créer l'automation
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Automations List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Vos Automations
          </h2>

          {automations.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Aucune automation configurée</p>
              <p className="text-gray-400 text-sm mt-2">
                Cliquez sur "Nouvelle Automation" pour commencer
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {automations.map((automation) => (
                <div
                  key={automation.id}
                  className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-800">
                          {automation.name}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            automation.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {automation.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          <span className="font-medium">Filtre:</span>
                          <code className="bg-gray-100 px-2 py-1 rounded">
                            {automation.gmailFilter}
                          </code>
                        </div>
                        <div className="flex items-center gap-2">
                          <MessageCircle className="w-4 h-4" />
                          <span className="font-medium">WhatsApp:</span>
                          <span>{automation.whatsappNumber}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Settings className="w-4 h-4 mt-0.5" />
                          <span className="font-medium">Message:</span>
                          <span className="text-gray-700">{automation.messageTemplate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => toggleAutomation(automation.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          automation.isActive
                            ? 'bg-orange-100 hover:bg-orange-200 text-orange-600'
                            : 'bg-green-100 hover:bg-green-200 text-green-600'
                        }`}
                        title={automation.isActive ? 'Désactiver' : 'Activer'}
                      >
                        {automation.isActive ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5" />
                        )}
                      </button>
                      <button
                        onClick={() => deleteAutomation(automation.id)}
                        className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Setup Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
          <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Configuration requise
          </h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p className="flex items-start gap-2">
              <span className="font-bold">1.</span>
              <span>Connectez votre compte Gmail via OAuth 2.0 (API Gmail)</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="font-bold">2.</span>
              <span>Configurez l'API WhatsApp Business (Twilio ou WhatsApp Cloud API)</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="font-bold">3.</span>
              <span>Activez les webhooks pour surveiller les nouveaux emails en temps réel</span>
            </p>
          </div>
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Cette application nécessite des clés API et une configuration backend pour fonctionner.
              Les automations affichées sont des exemples de démonstration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
