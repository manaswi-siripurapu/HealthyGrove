import { useState } from 'react';
import { Shield, Users, Settings, BarChart3 } from 'lucide-react';
import AdminDashboard from '@/react-app/components/AdminDashboard';
import WhatsAppBot from '@/react-app/components/WhatsAppBot';
import ModelManagement from '@/react-app/components/ModelManagement';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'whatsapp', name: 'WhatsApp Bot', icon: Users },
    { id: 'models', name: 'AI Models', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-purple-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-700 to-purple-700 bg-clip-text text-transparent">
                  HealthyGrove Admin
                </h1>
                <p className="text-sm text-purple-600">Platform Management & Analytics</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-purple-700">
              <div className="flex items-center space-x-2 bg-purple-100 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>System Healthy</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 border border-purple-200/50 shadow-lg inline-flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span className="font-medium">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'dashboard' && <AdminDashboard />}
          
          {activeTab === 'whatsapp' && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-purple-200/50 shadow-xl">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">WhatsApp Bot Administration</h2>
                <p className="text-gray-600 mb-6">
                  Monitor and manage WhatsApp bot interactions, send test messages, and configure bot behavior.
                </p>
              </div>
              <WhatsAppBot isAdmin={true} />
            </div>
          )}
          
          {activeTab === 'models' && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-purple-200/50 shadow-xl">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">AI Model Administration</h2>
                <p className="text-gray-600 mb-6">
                  Manage AI model versions, activate new models, and monitor model performance across the platform.
                </p>
              </div>
              <ModelManagement isAdmin={true} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
