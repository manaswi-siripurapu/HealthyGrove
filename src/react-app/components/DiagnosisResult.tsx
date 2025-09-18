import { useState } from 'react';
import { AlertTriangle, CheckCircle, ArrowLeft, Star, Camera } from 'lucide-react';
import TreatmentGuide from './TreatmentGuide';
import FeedbackForm from './FeedbackForm';
import { DiagnosisResponse } from '@/shared/types';

interface DiagnosisResultProps {
  diagnosis: DiagnosisResponse;
  onNewDiagnosis: () => void;
}

export default function DiagnosisResult({ diagnosis, onNewDiagnosis }: DiagnosisResultProps) {
  const [showFeedback, setShowFeedback] = useState(false);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceBgColor = (confidence: number) => {
    if (confidence >= 80) return 'bg-green-100';
    if (confidence >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getSeverityIcon = (severity?: string) => {
    switch (severity?.toLowerCase()) {
      case 'high':
      case 'very high':
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'medium':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'low':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onNewDiagnosis}
          className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>New Analysis</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <Camera className="h-5 w-5 text-gray-500" />
          <span className="text-sm text-gray-600">Analysis Complete</span>
        </div>
      </div>

      {/* Main Result Card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200/50 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">
                {diagnosis.predicted_disease.replace(/_/g, ' ')}
              </h2>
              {diagnosis.disease_info?.common_name && (
                <p className="text-lg text-gray-600">
                  {diagnosis.disease_info.common_name}
                </p>
              )}
              {diagnosis.plant_type && (
                <p className="text-sm text-gray-500 capitalize">
                  Detected in: {diagnosis.plant_type}
                </p>
              )}
            </div>
            
            <div className="text-right space-y-2">
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getConfidenceBgColor(diagnosis.confidence)}`}>
                <span className={getConfidenceColor(diagnosis.confidence)}>
                  {diagnosis.confidence}% Confidence
                </span>
              </div>
              
              {diagnosis.disease_info?.severity_level && (
                <div className="flex items-center justify-end space-x-1">
                  {getSeverityIcon(diagnosis.disease_info.severity_level)}
                  <span className="text-sm text-gray-600 capitalize">
                    {diagnosis.disease_info.severity_level} Severity
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Disease Description */}
        {diagnosis.disease_info?.description && (
          <div className="p-6 border-b border-gray-100 bg-blue-50/50">
            <h3 className="font-semibold text-gray-900 mb-2">About This Disease</h3>
            <p className="text-gray-700 leading-relaxed">
              {diagnosis.disease_info.description}
            </p>
          </div>
        )}

        {/* Quick Recommendations */}
        {diagnosis.recommendations && diagnosis.recommendations.length > 0 && (
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-3">Immediate Actions</h3>
            <div className="space-y-2">
              {diagnosis.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="p-6 flex flex-wrap gap-3">
          <button
            onClick={() => setShowFeedback(!showFeedback)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            <Star className="h-4 w-4" />
            <span>Rate Result</span>
          </button>
          
          <button
            onClick={onNewDiagnosis}
            className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
          >
            <Camera className="h-4 w-4" />
            <span>Analyze Another</span>
          </button>
        </div>
      </div>

      {/* Treatment Guide */}
      {diagnosis.treatment_guide && (
        <TreatmentGuide guide={diagnosis.treatment_guide} />
      )}

      {/* Feedback Form */}
      {showFeedback && (
        <FeedbackForm 
          diagnosisId={diagnosis.diagnosis_id}
          onSubmit={() => setShowFeedback(false)}
        />
      )}
    </div>
  );
}
