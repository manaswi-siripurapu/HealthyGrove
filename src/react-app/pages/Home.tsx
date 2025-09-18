import { useState } from 'react';
import { Camera, Leaf, MapPin, Clock, AlertTriangle, Globe, MessageCircle, Cpu } from 'lucide-react';
import ImageUpload from '@/react-app/components/ImageUpload';
import DiagnosisResult from '@/react-app/components/DiagnosisResult';
import RecentDiagnoses from '@/react-app/components/RecentDiagnoses';
import OutbreakMap from '@/react-app/components/OutbreakMap';
import MultilingualGuidance from '@/react-app/components/MultilingualGuidance';
import WhatsAppBot from '@/react-app/components/WhatsAppBot';
import ModelManagement from '@/react-app/components/ModelManagement';
import { DiagnosisResponse } from '@/shared/types';

export default function Home() {
  const [currentDiagnosis, setCurrentDiagnosis] = useState<DiagnosisResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('diagnosis');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | undefined>();

  const handleDiagnosisComplete = (diagnosis: DiagnosisResponse) => {
    setCurrentDiagnosis(diagnosis);
    setIsAnalyzing(false);
  };

  const handleNewDiagnosis = () => {
    setCurrentDiagnosis(null);
    setIsAnalyzing(false);
    setActiveSection('diagnosis');
  };

  // Get user location for outbreak mapping
  useState(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.log('Location access denied:', error)
      );
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-green-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
                  HealthyGrove
                </h1>
                <p className="text-sm text-green-600">AI Early Crop Disease Detection & IPM</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-green-700">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Real-time Analysis</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span>Location-aware</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!currentDiagnosis ? (
          <div className="space-y-8">
            {/* Navigation Tabs */}
            <div className="flex justify-center">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 border border-green-200/50 shadow-lg">
                <div className="flex space-x-2">
                  {[
                    { id: 'diagnosis', name: 'Diagnose', icon: Camera },
                    { id: 'outbreaks', name: 'Outbreaks', icon: AlertTriangle },
                    { id: 'guidance', name: 'Guidance', icon: Globe },
                    { id: 'whatsapp', name: 'WhatsApp', icon: MessageCircle },
                    { id: 'models', name: 'Models', icon: Cpu }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveSection(tab.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                        activeSection === tab.id
                          ? 'bg-green-500 text-white shadow-lg'
                          : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Section Content */}
            {activeSection === 'diagnosis' && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="text-center space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Early Detection Saves Crops</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                    Protect Your Crops with
                    <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      AI-Powered Detection
                    </span>
                  </h2>
                  
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Upload a photo of your plant and get instant, accurate disease diagnosis 
                    with personalized treatment recommendations powered by advanced AI.
                  </p>
                </div>

                {/* Upload Section */}
                <div className="max-w-4xl mx-auto">
                  <ImageUpload 
                    onDiagnosisComplete={handleDiagnosisComplete}
                    onAnalyzing={setIsAnalyzing}
                    isAnalyzing={isAnalyzing}
                  />
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-4 gap-6 mt-16">
                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl w-fit mb-4 shadow-lg">
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Analysis</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Get immediate disease identification results powered by advanced computer vision.
                    </p>
                  </div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl w-fit mb-4 shadow-lg">
                      <Leaf className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Guidance</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Receive detailed treatment plans with step-by-step instructions and dosages.
                    </p>
                  </div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl w-fit mb-4 shadow-lg">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Multilingual</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Access guidance in multiple languages with audio instructions for farmers.
                    </p>
                  </div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl w-fit mb-4 shadow-lg">
                      <AlertTriangle className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Outbreak Alerts</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Get real-time alerts about disease outbreaks in your region.
                    </p>
                  </div>
                </div>

                {/* Recent Activity */}
                <RecentDiagnoses />
              </div>
            )}

            {activeSection === 'outbreaks' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Disease Outbreak Monitoring</h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Real-time tracking of plant disease outbreaks in your region with community-driven alerts.
                  </p>
                </div>
                <OutbreakMap userLocation={userLocation} />
              </div>
            )}

            {activeSection === 'guidance' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Multilingual Treatment Guidance</h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Comprehensive treatment guides available in multiple languages with audio support.
                  </p>
                </div>
                <MultilingualGuidance diseaseName="Tomato_early_blight" />
              </div>
            )}

            {activeSection === 'whatsapp' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">WhatsApp Plant Doctor</h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Get instant plant disease diagnosis and treatment guidance directly through WhatsApp.
                  </p>
                </div>
                <WhatsAppBot />
              </div>
            )}

            {activeSection === 'models' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">AI Model Management</h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Download and manage AI models for offline plant disease detection.
                  </p>
                </div>
                <ModelManagement />
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <DiagnosisResult 
              diagnosis={currentDiagnosis} 
              onNewDiagnosis={handleNewDiagnosis}
            />
            
            {/* Enhanced guidance for diagnosed disease */}
            <MultilingualGuidance diseaseName={currentDiagnosis.predicted_disease} />
          </div>
        )}
      </main>
    </div>
  );
}
