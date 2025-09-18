import { useState, useEffect } from 'react';
import { Settings, Users, TrendingUp, AlertTriangle, CheckCircle, X, Plus, Edit, Globe } from 'lucide-react';

interface AdminStats {
  total_diagnoses: number;
  active_outbreaks: number;
  pending_feedback: number;
  active_users: number;
}

interface PendingFeedback {
  id: number;
  diagnosis_id: number;
  predicted_disease: string;
  user_feedback: string;
  effectiveness_rating?: number;
  corrected_disease?: string;
  validation_status: string;
}

interface GuidanceCard {
  id: number;
  disease_name: string;
  locale: string;
  title: string;
  description?: string;
  steps_count: number;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [pendingFeedback, setPendingFeedback] = useState<PendingFeedback[]>([]);
  const [guidanceCards, setGuidanceCards] = useState<GuidanceCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCard, setEditingCard] = useState<number | null>(null);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [statsRes, feedbackRes, guidanceRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/feedback/pending'),
        fetch('/api/admin/guidance')
      ]);

      if (statsRes.ok) {
        setStats(await statsRes.json());
      }
      if (feedbackRes.ok) {
        setPendingFeedback(await feedbackRes.json());
      }
      if (guidanceRes.ok) {
        setGuidanceCards(await guidanceRes.json());
      }
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateFeedback = async (feedbackId: number, isCorrect: boolean, correctedDisease?: string) => {
    try {
      await fetch(`/api/admin/feedback/${feedbackId}/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          is_correct: isCorrect,
          corrected_disease: correctedDisease
        })
      });
      
      // Remove from pending list
      setPendingFeedback(prev => prev.filter(f => f.id !== feedbackId));
    } catch (error) {
      console.error('Failed to validate feedback:', error);
    }
  };

  const createGuidanceCard = async (diseaseName: string, locale: string) => {
    try {
      const response = await fetch('/api/admin/guidance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          disease_name: diseaseName,
          locale,
          title: `${diseaseName.replace(/_/g, ' ')} Treatment Guide`,
          description: `Comprehensive treatment guide for ${diseaseName.replace(/_/g, ' ')}`
        })
      });

      if (response.ok) {
        const newCard = await response.json();
        setGuidanceCards(prev => [...prev, newCard]);
      }
    } catch (error) {
      console.error('Failed to create guidance card:', error);
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: TrendingUp },
    { id: 'feedback', name: 'Feedback Review', icon: Users },
    { id: 'guidance', name: 'Guidance Management', icon: Globe },
    { id: 'outbreaks', name: 'Outbreak Monitoring', icon: AlertTriangle }
  ];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg">
            <Settings className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Manage HealthyGrove platform</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-lg border border-blue-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Diagnoses</p>
                <p className="text-2xl font-bold text-blue-600">{stats.total_diagnoses}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg border border-red-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Outbreaks</p>
                <p className="text-2xl font-bold text-red-600">{stats.active_outbreaks}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg border border-yellow-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Reviews</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending_feedback}</p>
              </div>
              <Users className="h-8 w-8 text-yellow-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg border border-green-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-green-600">{stats.active_users}</p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow-lg">
        {activeTab === 'overview' && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Platform Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900">Recent Activity</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="text-sm text-gray-600">New diagnoses today</span>
                    <span className="font-medium">24</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="text-sm text-gray-600">Feedback submissions</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="text-sm text-gray-600">New outbreak alerts</span>
                    <span className="font-medium">3</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900">System Health</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                    <span className="text-sm text-gray-600">Model accuracy</span>
                    <span className="font-medium text-green-600">94.2%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
                    <span className="text-sm text-gray-600">Average response time</span>
                    <span className="font-medium text-blue-600">0.8s</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
                    <span className="text-sm text-gray-600">Offline sync rate</span>
                    <span className="font-medium text-yellow-600">96.1%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'feedback' && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Pending Feedback Review</h2>
            <div className="space-y-4">
              {pendingFeedback.map((feedback) => (
                <div key={feedback.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h3 className="font-medium text-gray-900">
                        Diagnosis: {feedback.predicted_disease.replace(/_/g, ' ')}
                      </h3>
                      <p className="text-sm text-gray-600">
                        User feedback: {feedback.user_feedback}
                      </p>
                      {feedback.effectiveness_rating && (
                        <p className="text-sm text-gray-600">
                          Effectiveness rating: {feedback.effectiveness_rating}/5
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => validateFeedback(feedback.id, true)}
                        className="flex items-center space-x-1 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>Correct</span>
                      </button>
                      <button
                        onClick={() => {
                          const corrected = prompt('Enter correct disease name:');
                          if (corrected) {
                            validateFeedback(feedback.id, false, corrected);
                          }
                        }}
                        className="flex items-center space-x-1 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        <X className="h-4 w-4" />
                        <span>Incorrect</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'guidance' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Guidance Management</h2>
              <button
                onClick={() => {
                  const disease = prompt('Disease name:');
                  const locale = prompt('Language code (en, es, hi, etc.):');
                  if (disease && locale) {
                    createGuidanceCard(disease, locale);
                  }
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
              >
                <Plus className="h-4 w-4" />
                <span>Add Guidance</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {guidanceCards.map((card) => (
                <div key={card.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{card.title}</h3>
                    <button
                      onClick={() => setEditingCard(editingCard === card.id ? null : card.id)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {card.disease_name.replace(/_/g, ' ')} • {card.locale.toUpperCase()}
                  </p>
                  <p className="text-xs text-gray-500">
                    {card.steps_count} treatment steps
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'outbreaks' && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Outbreak Monitoring</h2>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-6 border border-red-200/50">
              <div className="flex items-center space-x-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                <h3 className="font-semibold text-red-900">Active Outbreak Alerts</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white rounded p-3 border border-red-200">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Tomato Late Blight - Region A</span>
                    <span className="text-sm text-red-600">8 cases in 5km</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Detected 2 hours ago • High severity
                  </p>
                </div>
                <div className="bg-white rounded p-3 border border-orange-200">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Apple Scab - Region B</span>
                    <span className="text-sm text-orange-600">12 cases in 8km</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Detected 5 hours ago • Medium severity
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
