import { useState, useEffect } from 'react';
import { Download, CheckCircle, AlertTriangle, Clock, Cpu, BarChart3 } from 'lucide-react';

interface ModelVersion {
  id: number;
  version_number: string;
  model_type: string;
  file_url: string;
  file_size_bytes: number;
  accuracy_metrics: string;
  is_active: boolean;
  min_app_version?: string;
  release_notes?: string;
  created_at: string;
}

interface ModelManagementProps {
  isAdmin?: boolean;
}

export default function ModelManagement({ isAdmin = false }: ModelManagementProps) {
  const [models, setModels] = useState<ModelVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadProgress, setDownloadProgress] = useState<Record<number, number>>({});
  const [deviceInfo, setDeviceInfo] = useState({
    supportsWebGL: true,
    estimatedRAM: '4GB',
    networkType: 'wifi',
    storageAvailable: '2.1GB'
  });

  useEffect(() => {
    fetchModelVersions();
    checkDeviceCapabilities();
  }, []);

  const fetchModelVersions = async () => {
    try {
      const response = await fetch('/api/model_versions');
      if (response.ok) {
        const data = await response.json();
        setModels(data);
      }
    } catch (error) {
      console.error('Failed to fetch model versions:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkDeviceCapabilities = () => {
    // Mock device capability detection
    // In a real implementation, this would check:
    // - WebGL support for TensorFlow.js
    // - Available memory
    // - Network speed
    // - Storage capacity
    
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    setDeviceInfo({
      supportsWebGL: !!gl,
      estimatedRAM: (navigator as any).deviceMemory ? `${(navigator as any).deviceMemory}GB` : '4GB',
      networkType: (navigator as any).connection?.effectiveType || 'wifi',
      storageAvailable: '2.1GB' // Would be calculated from storage API
    });
  };

  const downloadModel = async (model: ModelVersion) => {
    setDownloadProgress(prev => ({ ...prev, [model.id]: 0 }));
    
    try {
      // Simulate model download with progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setDownloadProgress(prev => ({ ...prev, [model.id]: i }));
      }
      
      // In a real implementation, this would:
      // 1. Download the TFLite model file
      // 2. Store it in IndexedDB or Cache API
      // 3. Validate the model integrity
      // 4. Update local model registry
      
      console.log(`Model ${model.version_number} downloaded successfully`);
      alert(`Model ${model.version_number} downloaded and ready for offline use!`);
    } catch (error) {
      console.error('Model download failed:', error);
      alert('Model download failed. Please try again.');
    } finally {
      setDownloadProgress(prev => {
        const newProgress = { ...prev };
        delete newProgress[model.id];
        return newProgress;
      });
    }
  };

  const activateModel = async (modelId: number) => {
    if (!isAdmin) return;
    
    try {
      await fetch(`/api/admin/models/${modelId}/activate`, {
        method: 'POST'
      });
      
      // Update local state
      setModels(prev => prev.map(model => ({
        ...model,
        is_active: model.id === modelId
      })));
      
      alert('Model activated successfully!');
    } catch (error) {
      console.error('Failed to activate model:', error);
      alert('Failed to activate model.');
    }
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const parseAccuracyMetrics = (metricsJson: string) => {
    try {
      return JSON.parse(metricsJson);
    } catch {
      return {};
    }
  };

  const getModelStatusIcon = (model: ModelVersion) => {
    if (model.is_active) {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
    return <Clock className="h-5 w-5 text-gray-400" />;
  };

  const getNetworkRecommendation = () => {
    if (deviceInfo.networkType === 'slow-2g' || deviceInfo.networkType === '2g') {
      return 'Download recommended on WiFi only';
    }
    if (deviceInfo.networkType === '3g') {
      return 'Large models may take several minutes';
    }
    return 'Fast download available';
  };

  if (loading) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-purple-200/50">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-purple-200/50 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg">
              <Cpu className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">AI Model Management</h3>
              <p className="text-sm text-gray-600">
                {isAdmin ? 'Manage and deploy ML models' : 'Download models for offline use'}
              </p>
            </div>
          </div>
          <div className="text-right text-xs text-gray-500">
            {models.filter(m => m.is_active).length} active
          </div>
        </div>
      </div>

      {/* Device Compatibility */}
      <div className="p-6 border-b border-gray-100 bg-blue-50/50">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
          <BarChart3 className="h-4 w-4" />
          <span>Device Compatibility</span>
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            {deviceInfo.supportsWebGL ? (
              <CheckCircle className="h-4 w-4 text-green-500" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-500" />
            )}
            <span>WebGL Support</span>
          </div>
          <div className="text-gray-600">
            RAM: {deviceInfo.estimatedRAM}
          </div>
          <div className="text-gray-600">
            Network: {deviceInfo.networkType}
          </div>
          <div className="text-gray-600">
            Storage: {deviceInfo.storageAvailable}
          </div>
        </div>
        <p className="text-xs text-blue-600 mt-2">
          💡 {getNetworkRecommendation()}
        </p>
      </div>

      {/* Model Versions */}
      <div className="p-6 space-y-4">
        <h4 className="font-semibold text-gray-900">Available Models</h4>
        
        {models.map((model) => {
          const metrics = parseAccuracyMetrics(model.accuracy_metrics);
          const isDownloading = downloadProgress[model.id] !== undefined;
          
          return (
            <div key={model.id} className="border rounded-lg p-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    {getModelStatusIcon(model)}
                    <h5 className="font-medium text-gray-900">
                      {model.model_type} v{model.version_number}
                      {model.is_active && (
                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      )}
                    </h5>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Size: {formatFileSize(model.file_size_bytes)}</span>
                    {metrics.accuracy && (
                      <span>Accuracy: {(metrics.accuracy * 100).toFixed(1)}%</span>
                    )}
                    {model.min_app_version && (
                      <span>Min version: {model.min_app_version}</span>
                    )}
                  </div>
                  
                  {model.release_notes && (
                    <p className="text-sm text-gray-600 max-w-2xl">
                      {model.release_notes}
                    </p>
                  )}
                  
                  {/* Performance Metrics */}
                  {metrics.f1_score && (
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>F1 Score: {(metrics.f1_score * 100).toFixed(1)}%</span>
                      {metrics.inference_time && (
                        <span>Inference: {metrics.inference_time}ms</span>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  {isAdmin && !model.is_active && (
                    <button
                      onClick={() => activateModel(model.id)}
                      className="px-3 py-1 text-sm bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
                    >
                      Activate
                    </button>
                  )}
                  
                  {!isDownloading ? (
                    <button
                      onClick={() => downloadModel(model)}
                      className="flex items-center space-x-1 px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download</span>
                    </button>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${downloadProgress[model.id]}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">
                        {downloadProgress[model.id]}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Offline Usage Info */}
      <div className="p-6 bg-gray-50/50 border-t border-gray-100">
        <h4 className="font-semibold text-gray-900 mb-2">Offline Capability</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <p>• Downloaded models work completely offline</p>
          <p>• Automatic fallback to server when offline model confidence is low</p>
          <p>• Models are cached securely on your device</p>
          <p>• Background updates available on WiFi networks</p>
        </div>
      </div>
    </div>
  );
}
