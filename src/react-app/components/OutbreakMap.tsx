import { useState, useEffect } from 'react';
import { MapPin, AlertTriangle, TrendingUp, Users, Clock } from 'lucide-react';

interface OutbreakCluster {
  id: number;
  cluster_id: string;
  disease_name: string;
  latitude: number;
  longitude: number;
  radius_km: number;
  event_count: number;
  severity_level: string;
  status: string;
  first_detected_at: string;
  last_updated_at: string;
}

interface OutbreakMapProps {
  userLocation?: { lat: number; lng: number };
}

export default function OutbreakMap({ userLocation }: OutbreakMapProps) {
  const [clusters, setClusters] = useState<OutbreakCluster[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCluster, setSelectedCluster] = useState<OutbreakCluster | null>(null);

  useEffect(() => {
    fetchOutbreakData();
  }, []);

  const fetchOutbreakData = async () => {
    try {
      const response = await fetch('/api/outbreaks');
      if (response.ok) {
        const data = await response.json();
        setClusters(data);
      }
    } catch (error) {
      console.error('Failed to fetch outbreak data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <TrendingUp className="h-4 w-4" />;
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just detected';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  if (loading) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-red-200/50">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="h-64 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-red-200/50 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Disease Outbreak Map</h3>
              <p className="text-sm text-gray-600">
                Real-time disease clusters in your region
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-red-600">{clusters.length}</div>
            <div className="text-xs text-gray-500">Active Clusters</div>
          </div>
        </div>
      </div>

      {/* Map Area - Simplified visual representation */}
      <div className="relative h-64 bg-gradient-to-br from-green-100 to-blue-100 overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9CA3AF" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* User location */}
        {userLocation && (
          <div 
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ 
              left: '50%', 
              top: '50%'
            }}
          >
            <div className="relative">
              <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
              <div className="absolute inset-0 w-4 h-4 bg-blue-500 rounded-full animate-ping opacity-75"></div>
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                <span className="text-xs font-medium text-blue-600 bg-white px-2 py-1 rounded shadow">You</span>
              </div>
            </div>
          </div>
        )}

        {/* Outbreak clusters */}
        {clusters.map((cluster, index) => {
          const x = 30 + (index % 3) * 80 + Math.random() * 60;
          const y = 40 + Math.floor(index / 3) * 60 + Math.random() * 40;
          return (
            <div
              key={cluster.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={() => setSelectedCluster(cluster)}
            >
              <div className="relative">
                <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg ${getSeverityColor(cluster.severity_level)}`}>
                  <div className="flex items-center justify-center h-full">
                    <span className="text-xs font-bold">{cluster.event_count}</span>
                  </div>
                </div>
                <div className={`absolute inset-0 w-6 h-6 rounded-full animate-pulse opacity-50 ${getSeverityColor(cluster.severity_level)}`}></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cluster Details */}
      {selectedCluster && (
        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-gray-900">
                {selectedCluster.disease_name.replace(/_/g, ' ')}
              </h4>
              <p className="text-sm text-gray-600">
                Cluster ID: {selectedCluster.cluster_id}
              </p>
            </div>
            <button
              onClick={() => setSelectedCluster(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span>{selectedCluster.event_count} cases</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-gray-500" />
              <span>{selectedCluster.radius_km}km radius</span>
            </div>
            <div className="flex items-center space-x-2">
              {getSeverityIcon(selectedCluster.severity_level)}
              <span className="capitalize">{selectedCluster.severity_level} severity</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <span>{formatTimeAgo(selectedCluster.first_detected_at)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Cluster List */}
      <div className="p-6 space-y-3 max-h-64 overflow-y-auto">
        <h4 className="font-semibold text-gray-900 mb-3">Recent Outbreaks</h4>
        {clusters.slice(0, 5).map((cluster) => (
          <div
            key={cluster.id}
            className="flex items-center justify-between p-3 bg-white/50 rounded-lg border hover:bg-white/80 transition-colors cursor-pointer"
            onClick={() => setSelectedCluster(cluster)}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${getSeverityColor(cluster.severity_level)}`}></div>
              <div>
                <h5 className="font-medium text-gray-900 text-sm">
                  {cluster.disease_name.replace(/_/g, ' ')}
                </h5>
                <p className="text-xs text-gray-600">
                  {cluster.event_count} cases • {cluster.radius_km}km radius
                </p>
              </div>
            </div>
            <div className="text-right text-xs text-gray-500">
              {formatTimeAgo(cluster.first_detected_at)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
