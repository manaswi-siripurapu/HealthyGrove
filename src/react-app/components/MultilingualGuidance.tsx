import { useState, useEffect } from 'react';
import { Globe, Play, Pause, Volume2, Download, Clock, Shield, Droplets } from 'lucide-react';

interface GuidanceStep {
  id: number;
  step_order: number;
  step_text: string;
  image_url?: string;
  audio_url?: string;
  materials_needed?: string;
  dosage_instructions?: string;
  timing_info?: string;
  safety_notes?: string;
  pre_harvest_interval?: string;
}

interface GuidanceCard {
  id: number;
  disease_name: string;
  locale: string;
  title: string;
  description?: string;
  steps: GuidanceStep[];
}

interface MultilingualGuidanceProps {
  diseaseName: string;
  onLanguageChange?: (locale: string) => void;
}

const supportedLanguages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' }
];

export default function MultilingualGuidance({ diseaseName, onLanguageChange }: MultilingualGuidanceProps) {
  const [currentLocale, setCurrentLocale] = useState('en');
  const [guidance, setGuidance] = useState<GuidanceCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [playingAudio, setPlayingAudio] = useState<number | null>(null);
  const [downloadedLocales, setDownloadedLocales] = useState<string[]>(['en']);

  useEffect(() => {
    fetchGuidance(currentLocale);
  }, [diseaseName, currentLocale]);

  const fetchGuidance = async (locale: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/guidance/${diseaseName}?locale=${locale}`);
      if (response.ok) {
        const data = await response.json();
        setGuidance(data);
        if (!downloadedLocales.includes(locale)) {
          setDownloadedLocales([...downloadedLocales, locale]);
        }
      }
    } catch (error) {
      console.error('Failed to fetch guidance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (locale: string) => {
    setCurrentLocale(locale);
    onLanguageChange?.(locale);
  };

  const downloadForOffline = async (locale: string) => {
    try {
      // In a real implementation, this would download and cache the guidance bundle
      await fetchGuidance(locale);
    } catch (error) {
      console.error('Failed to download guidance for offline use:', error);
    }
  };

  const playAudio = (stepId: number, audioUrl?: string) => {
    if (!audioUrl) return;
    
    if (playingAudio === stepId) {
      setPlayingAudio(null);
      // In a real implementation, pause the audio
    } else {
      setPlayingAudio(stepId);
      // In a real implementation, play the audio
      setTimeout(() => setPlayingAudio(null), 3000); // Mock audio duration
    }
  };

  const getPriorityIcon = (step: GuidanceStep) => {
    if (step.safety_notes) return <Shield className="h-4 w-4 text-red-500" />;
    if (step.timing_info) return <Clock className="h-4 w-4 text-blue-500" />;
    if (step.dosage_instructions) return <Droplets className="h-4 w-4 text-green-500" />;
    return null;
  };

  if (loading) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-200/50">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/2"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!guidance) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-200/50 text-center">
        <Globe className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Guidance Available</h3>
        <p className="text-gray-600">
          Treatment guidance for this disease is not available in the selected language.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-blue-200/50 overflow-hidden">
      {/* Header with Language Selection */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
              <Globe className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{guidance.title}</h3>
              {guidance.description && (
                <p className="text-sm text-gray-600">{guidance.description}</p>
              )}
            </div>
          </div>
          <div className="text-right text-xs text-gray-500">
            {guidance.steps.length} steps
          </div>
        </div>

        {/* Language Selector */}
        <div className="flex flex-wrap gap-2">
          {supportedLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors ${
                currentLocale === lang.code
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
              }`}
            >
              <span>{lang.flag}</span>
              <span className="text-sm">{lang.name}</span>
              {!downloadedLocales.includes(lang.code) && (
                <Download 
                  className="h-3 w-3 opacity-60" 
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadForOffline(lang.code);
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Treatment Steps */}
      <div className="p-6 space-y-6">
        {guidance.steps.map((step) => (
          <div key={step.id} className="flex space-x-4">
            {/* Step Number */}
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                {step.step_order}
              </div>
            </div>

            {/* Step Content */}
            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between">
                <p className="text-gray-900 leading-relaxed font-medium">
                  {step.step_text}
                </p>
                <div className="flex items-center space-x-2 ml-4">
                  {getPriorityIcon(step)}
                  {step.audio_url && (
                    <button
                      onClick={() => playAudio(step.id, step.audio_url)}
                      className="p-1 text-blue-500 hover:text-blue-600 transition-colors"
                      title="Play audio instructions"
                    >
                      {playingAudio === step.id ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Step Image */}
              {step.image_url && (
                <div className="max-w-sm">
                  <img
                    src={step.image_url}
                    alt={`Step ${step.step_order} illustration`}
                    className="w-full h-32 object-cover rounded-lg border shadow-sm"
                  />
                </div>
              )}

              {/* Step Details */}
              <div className="grid gap-3">
                {step.materials_needed && (
                  <div className="bg-green-50/50 rounded-lg p-3">
                    <h5 className="font-medium text-green-900 mb-1 flex items-center space-x-1">
                      <Droplets className="h-4 w-4" />
                      <span>Materials Needed</span>
                    </h5>
                    <p className="text-green-800 text-sm">{step.materials_needed}</p>
                  </div>
                )}

                {step.dosage_instructions && (
                  <div className="bg-blue-50/50 rounded-lg p-3">
                    <h5 className="font-medium text-blue-900 mb-1 flex items-center space-x-1">
                      <Droplets className="h-4 w-4" />
                      <span>Dosage & Application</span>
                    </h5>
                    <p className="text-blue-800 text-sm">{step.dosage_instructions}</p>
                  </div>
                )}

                {step.timing_info && (
                  <div className="bg-yellow-50/50 rounded-lg p-3">
                    <h5 className="font-medium text-yellow-900 mb-1 flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>Timing</span>
                    </h5>
                    <p className="text-yellow-800 text-sm">{step.timing_info}</p>
                  </div>
                )}

                {step.safety_notes && (
                  <div className="bg-red-50/50 rounded-lg p-3 border border-red-200/50">
                    <h5 className="font-medium text-red-900 mb-1 flex items-center space-x-1">
                      <Shield className="h-4 w-4" />
                      <span>Safety Warning</span>
                    </h5>
                    <p className="text-red-800 text-sm">{step.safety_notes}</p>
                  </div>
                )}

                {step.pre_harvest_interval && (
                  <div className="bg-purple-50/50 rounded-lg p-3">
                    <h5 className="font-medium text-purple-900 mb-1">Pre-Harvest Interval</h5>
                    <p className="text-purple-800 text-sm">{step.pre_harvest_interval}</p>
                  </div>
                )}
              </div>

              {/* Audio Progress */}
              {playingAudio === step.id && (
                <div className="flex items-center space-x-2 text-blue-600">
                  <Volume2 className="h-4 w-4" />
                  <div className="flex-1 bg-blue-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full w-1/3 animate-pulse"></div>
                  </div>
                  <span className="text-xs">Playing...</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Offline Access Notice */}
      <div className="p-4 bg-gray-50/50 border-t border-gray-100">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Download className="h-4 w-4" />
          <span>
            Downloaded for offline access in: {downloadedLocales.map(locale => 
              supportedLanguages.find(l => l.code === locale)?.name
            ).join(', ')}
          </span>
        </div>
      </div>
    </div>
  );
}
