import { useState } from 'react';
import { Star, Send, MessageSquare, Camera, X } from 'lucide-react';

interface FeedbackFormProps {
  diagnosisId: number;
  onSubmit: () => void;
}

export default function FeedbackForm({ diagnosisId, onSubmit }: FeedbackFormProps) {
  const [isHelpful, setIsHelpful] = useState<boolean | null>(null);
  const [rating, setRating] = useState<number>(0);
  const [comments, setComments] = useState('');
  const [followUpImage, setFollowUpImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setFollowUpImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          diagnosis_id: diagnosisId,
          is_helpful: isHelpful,
          effectiveness_rating: rating > 0 ? rating : undefined,
          comments: comments.trim() || undefined,
          follow_up_image: followUpImage || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit feedback');
      }

      onSubmit();
    } catch (error) {
      console.error('Feedback submission error:', error);
      alert('Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-blue-200/50 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
              <MessageSquare className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Share Your Feedback</h3>
              <p className="text-sm text-gray-600">
                Help us improve our disease detection accuracy
              </p>
            </div>
          </div>
          <button
            onClick={onSubmit}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Helpfulness */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-3">
            Was this diagnosis helpful?
          </label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setIsHelpful(true)}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                isHelpful === true
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-green-400'
              }`}
            >
              Yes, helpful
            </button>
            <button
              type="button"
              onClick={() => setIsHelpful(false)}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                isHelpful === false
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-red-400'
              }`}
            >
              Not helpful
            </button>
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-3">
            Rate the accuracy (optional)
          </label>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`p-1 transition-colors ${
                  star <= rating ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-400'
                }`}
              >
                <Star className="h-6 w-6 fill-current" />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              {rating} out of 5 stars
            </p>
          )}
        </div>

        {/* Comments */}
        <div>
          <label htmlFor="comments" className="block text-sm font-medium text-gray-900 mb-2">
            Additional comments (optional)
          </label>
          <textarea
            id="comments"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={3}
            placeholder="Share your experience or suggest improvements..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          />
        </div>

        {/* Follow-up Image */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Follow-up image (optional)
          </label>
          <p className="text-xs text-gray-600 mb-3">
            Upload a photo showing treatment results or additional symptoms
          </p>
          
          {followUpImage ? (
            <div className="relative max-w-xs">
              <img 
                src={followUpImage} 
                alt="Follow-up" 
                className="w-full h-32 object-cover rounded-lg border"
              />
              <button
                type="button"
                onClick={() => setFollowUpImage(null)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && handleImageSelect(e.target.files[0])}
                className="hidden"
                id="follow-up-image"
              />
              <label htmlFor="follow-up-image" className="cursor-pointer">
                <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Click to upload image</p>
              </label>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onSubmit}
            className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            Skip
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Submit Feedback</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
