import { useState } from 'react';
import { ChevronDown, ChevronUp, AlertTriangle, Droplets, Clock, Shield } from 'lucide-react';
import { TreatmentGuide as TreatmentGuideType } from '@/shared/types';

interface TreatmentGuideProps {
  guide: TreatmentGuideType;
}

export default function TreatmentGuide({ guide }: TreatmentGuideProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const treatmentSteps = guide.treatment_steps.split('\n').filter(step => step.trim());

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200/50 overflow-hidden">
      {/* Header */}
      <div 
        className="p-6 border-b border-gray-100 cursor-pointer hover:bg-gray-50/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
              <Droplets className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Treatment Guide</h3>
              <p className="text-sm text-gray-600">
                Step-by-step instructions for {guide.disease_name.replace(/_/g, ' ')}
              </p>
            </div>
          </div>
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-6 p-6">
          {/* Treatment Steps */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Clock className="h-4 w-4 text-blue-500" />
              <span>Treatment Steps</span>
            </h4>
            <div className="space-y-3">
              {treatmentSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      {step.replace(/^\d+\.\s*/, '')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Materials Needed */}
          {guide.materials_needed && (
            <div className="bg-blue-50/50 rounded-xl p-4">
              <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                <Droplets className="h-4 w-4 text-blue-500" />
                <span>Materials Needed</span>
              </h4>
              <p className="text-gray-700">{guide.materials_needed}</p>
            </div>
          )}

          {/* Dosage Instructions */}
          {guide.dosage_instructions && (
            <div className="bg-green-50/50 rounded-xl p-4">
              <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                <Droplets className="h-4 w-4 text-green-500" />
                <span>Dosage & Application</span>
              </h4>
              <p className="text-gray-700">{guide.dosage_instructions}</p>
            </div>
          )}

          {/* Safety Notes */}
          {guide.safety_notes && (
            <div className="bg-red-50/50 rounded-xl p-4 border border-red-200/50">
              <h4 className="font-semibold text-red-900 mb-2 flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <span>Important Safety Information</span>
              </h4>
              <p className="text-red-800">{guide.safety_notes}</p>
            </div>
          )}

          {/* Additional Tips */}
          <div className="bg-yellow-50/50 rounded-xl p-4 border border-yellow-200/50">
            <h4 className="font-semibold text-yellow-900 mb-2 flex items-center space-x-2">
              <Shield className="h-4 w-4 text-yellow-600" />
              <span>Best Practices</span>
            </h4>
            <ul className="text-yellow-800 space-y-1 text-sm">
              <li>• Apply treatments during cooler parts of the day (early morning or evening)</li>
              <li>• Always test treatments on a small area first</li>
              <li>• Monitor plant response and adjust treatment frequency as needed</li>
              <li>• Remove and destroy infected plant material to prevent spread</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
