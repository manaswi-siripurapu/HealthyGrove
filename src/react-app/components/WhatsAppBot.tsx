import { useState } from 'react';
import { MessageCircle, Send, Phone, CheckCircle } from 'lucide-react';



interface WhatsAppBotProps {
  isAdmin?: boolean;
}

export default function WhatsAppBot({ isAdmin = false }: WhatsAppBotProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [botStats] = useState({
    total_messages: 245,
    active_sessions: 12,
    avg_response_time: '2.3s',
    success_rate: '94.2%'
  });

  const sendWhatsAppMessage = async () => {
    if (!phoneNumber || !message) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone_number: phoneNumber,
          message: message
        })
      });

      if (response.ok) {
        setMessage('');
        setPhoneNumber('');
        alert('Message sent successfully!');
      }
    } catch (error) {
      console.error('Failed to send WhatsApp message:', error);
      alert('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const testBotFlow = async () => {
    const testMessages = [
      { phone: '+1234567890', message: 'Hello! I need help with my tomato plants.' },
      { phone: '+1234567890', message: '[Image would be sent here]' },
      { phone: '+1234567890', message: 'Yes, please walk me through the treatment.' }
    ];

    for (const msg of testMessages) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log(`Bot would respond to: ${msg.message}`);
    }
  };

  if (isAdmin) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200/50 overflow-hidden">
        {/* Admin Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">WhatsApp Bot Management</h3>
                <p className="text-sm text-gray-600">Monitor and manage bot interactions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bot Statistics */}
        <div className="p-6 border-b border-gray-100">
          <h4 className="font-semibold text-gray-900 mb-4">Bot Performance</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-blue-600">{botStats.total_messages}</div>
              <div className="text-xs text-blue-600">Total Messages</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-green-600">{botStats.active_sessions}</div>
              <div className="text-xs text-green-600">Active Sessions</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-yellow-600">{botStats.avg_response_time}</div>
              <div className="text-xs text-yellow-600">Avg Response</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-purple-600">{botStats.success_rate}</div>
              <div className="text-xs text-purple-600">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Manual Message Sending */}
        <div className="p-6 border-b border-gray-100">
          <h4 className="font-semibold text-gray-900 mb-4">Send Test Message</h4>
          <div className="space-y-4">
            <div>
              <input
                type="tel"
                placeholder="Phone number (e.g., +1234567890)"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <textarea
                placeholder="Message content..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={sendWhatsAppMessage}
                disabled={loading || !phoneNumber || !message}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>Send Message</span>
              </button>
              <button
                onClick={testBotFlow}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                <Phone className="h-4 w-4" />
                <span>Test Bot Flow</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bot Configuration */}
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 mb-4">Bot Configuration</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <span className="font-medium text-gray-900">Auto-response</span>
                <p className="text-sm text-gray-600">Automatically respond to image uploads</p>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm text-green-600">Enabled</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <span className="font-medium text-gray-900">Response timeout</span>
                <p className="text-sm text-gray-600">Maximum time to wait for user response</p>
              </div>
              <span className="text-sm text-gray-600">30 minutes</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <span className="font-medium text-gray-900">Multilingual support</span>
                <p className="text-sm text-gray-600">Detect user language and respond accordingly</p>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm text-green-600">3 languages</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // User-facing WhatsApp integration info
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200/50 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg">
            <MessageCircle className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">WhatsApp Plant Doctor</h3>
            <p className="text-sm text-gray-600">Get instant plant disease diagnosis via WhatsApp</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* How it works */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">How it works</h4>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <p className="text-gray-700">
                  Send a photo of your affected plant to our WhatsApp number
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <p className="text-gray-700">
                  Receive instant AI-powered disease diagnosis and confidence score
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                3
              </div>
              <div>
                <p className="text-gray-700">
                  Get step-by-step treatment guidance with voice instructions
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Number */}
        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <h5 className="font-medium text-green-900">WhatsApp Plant Doctor</h5>
              <p className="text-green-700 font-mono text-lg">+1 (555) PLANT-AI</p>
              <p className="text-sm text-green-600">Available 24/7 in English, Spanish, and Hindi</p>
            </div>
            <a
              href="https://wa.me/15557526824"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Start Chat</span>
            </a>
          </div>
        </div>

        {/* Features */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Features</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-700">Instant disease detection</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-700">Voice treatment guidance</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-700">Multilingual support</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-700">Follow-up reminders</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-700">Offline-capable responses</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-700">Local outbreak alerts</span>
            </div>
          </div>
        </div>

        {/* Sample conversation */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Sample Conversation</h4>
          <div className="space-y-2 bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white rounded-lg px-3 py-2 max-w-xs">
                [Photo of diseased tomato leaf]
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-white border rounded-lg px-3 py-2 max-w-xs">
                🍅 <strong>Tomato Early Blight detected</strong> (89% confidence)<br/>
                This fungal disease affects lower leaves first. Would you like treatment guidance?
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white rounded-lg px-3 py-2 max-w-xs">
                Yes please!
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-white border rounded-lg px-3 py-2 max-w-xs">
                🔊 <strong>Step 1:</strong> Remove affected leaves immediately...<br/>
                🎵 <em>[Audio guide available]</em><br/>
                Reply "next" for step 2 or "audio" to hear instructions
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
