import { useState, useEffect } from 'react';
import { Clock, Leaf, MapPin, TrendingUp } from 'lucide-react';
import { Diagnosis } from '@/shared/types';

export default function RecentDiagnoses() {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentDiagnoses();
  }, []);

  const fetchRecentDiagnoses = async () => {
    try {
      const response = await fetch('/api/diagnoses/recent');
      if (response.ok) {
        const data = await response.json();
        setDiagnoses(data);
      }
    } catch (error) {
      console.error('Failed to fetch recent diagnoses:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600 bg-green-100';
    if (confidence >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  if (loading) {
    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-200/50">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (diagnoses.length === 0) {
    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-200/50 text-center">
        <div className="p-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <TrendingUp className="h-8 w-8 text-gray-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Recent Activity</h3>
        <p className="text-gray-600">
          Recent plant disease diagnoses will appear here once you start analyzing images.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-200/50">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <p className="text-sm text-gray-600">Latest disease detections from the community</p>
          </div>
        </div>
        <span className="text-sm text-gray-500">{diagnoses.length} recent</span>
      </div>

      <div className="space-y-4">
        {diagnoses.slice(0, 5).map((diagnosis) => (
          <div 
            key={diagnosis.id} 
            className="flex items-start space-x-3 p-3 hover:bg-white/50 rounded-lg transition-colors"
          >
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex-shrink-0">
              <Leaf className="h-4 w-4 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {diagnosis.predicted_disease.replace(/_/g, ' ')}
                  </h4>
                  {diagnosis.plant_type && (
                    <p className="text-xs text-gray-600 capitalize">
                      {diagnosis.plant_type}
                    </p>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getConfidenceColor(diagnosis.confidence)}`}>
                    {Math.round(diagnosis.confidence)}%
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatTimeAgo(diagnosis.created_at)}</span>
                </div>
                
                {diagnosis.user_location && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span className="truncate max-w-20">{diagnosis.user_location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {diagnoses.length > 5 && (
        <div className="mt-4 text-center">
          <button className="text-sm text-green-600 hover:text-green-700 font-medium transition-colors">
            View all activity →
          </button>
        </div>
      )}
    </div>
  );
}
