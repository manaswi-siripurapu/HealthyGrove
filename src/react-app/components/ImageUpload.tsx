import { useState, useRef } from 'react';
import { Camera, Upload, MapPin, Loader2, Image as ImageIcon } from 'lucide-react';
import { DiagnosisResponse } from '@/shared/types';

interface ImageUploadProps {
  onDiagnosisComplete: (diagnosis: DiagnosisResponse) => void;
  onAnalyzing: (analyzing: boolean) => void;
  isAnalyzing: boolean;
}

export default function ImageUpload({ onDiagnosisComplete, onAnalyzing, isAnalyzing }: ImageUploadProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [location, setLocation] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageSelect(e.dataTransfer.files[0]);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    onAnalyzing(true);
    
    try {
      const [latitude, longitude] = location.split(',').map(coord => parseFloat(coord.trim()));
      
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: selectedImage,
          location: location || undefined,
          latitude: latitude || undefined,
          longitude: longitude || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const diagnosis = await response.json();
      onDiagnosisComplete(diagnosis);
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Failed to analyze image. Please try again.');
    } finally {
      onAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Image Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
          dragActive 
            ? 'border-green-500 bg-green-50' 
            : selectedImage 
              ? 'border-green-300 bg-green-25' 
              : 'border-gray-300 bg-white/50 hover:border-green-400 hover:bg-green-25'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {selectedImage ? (
          <div className="space-y-4">
            <div className="relative max-w-md mx-auto">
              <img 
                src={selectedImage} 
                alt="Selected plant" 
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
              >
                ×
              </button>
            </div>
            <p className="text-green-700 font-medium">Image ready for analysis</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full shadow-lg">
                <ImageIcon className="h-12 w-12 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Plant Image</h3>
              <p className="text-gray-600 mb-6">
                Take a clear photo of the affected plant part or drag and drop an image here
              </p>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files?.[0] && handleImageSelect(e.target.files[0])}
          className="hidden"
        />
        
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => e.target.files?.[0] && handleImageSelect(e.target.files[0])}
          className="hidden"
        />
      </div>

      {/* Action Buttons */}
      {!selectedImage && (
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => cameraInputRef.current?.click()}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Camera className="h-5 w-5" />
            <span>Take Photo</span>
          </button>
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Upload className="h-5 w-5" />
            <span>Upload Image</span>
          </button>
        </div>
      )}

      {/* Location and Analysis */}
      {selectedImage && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2 max-w-md mx-auto">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Location (optional)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              />
              <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <button
              onClick={getCurrentLocation}
              className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
              title="Get current location"
            >
              <MapPin className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          <div className="text-center">
            <button
              onClick={analyzeImage}
              disabled={isAnalyzing}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <ImageIcon className="h-5 w-5" />
                  <span>Analyze Plant</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
