export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Upload Your File",
      description: "Drag and drop any image or video file. Your file stays on your device - we only process the hash.",
      icon: "📤",
      color: "from-blue-500 to-cyan-500"
    },
    {
      number: "02", 
      title: "Automatic Hashing",
      description: "SHA-256 hash computed instantly in your browser using Web Crypto API. Privacy guaranteed.",
      icon: "🔐",
      color: "from-purple-500 to-pink-500"
    },
    {
      number: "03",
      title: "IC Signature",
      description: "Hash gets cryptographically signed by our Internet Computer canister with timestamping.",
      icon: "✍️",
      color: "from-green-500 to-emerald-500"
    },
    {
      number: "04",
      title: "Download Proof",
      description: "Receive C2PA-compatible credential JSON that proves authenticity and prevents tampering.",
      icon: "📋",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            How ProofPix Works
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            Four simple steps to create tamper-proof content credentials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-gray-200 to-gray-300 transform translate-x-4"></div>
              )}
              
              {/* Step Card */}
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-lg mb-4`}>
                  <span className="text-2xl">{step.icon}</span>
                </div>
                
                <div className="mb-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    Step {step.number}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              🚀 Ready to Secure Your Content?
            </h3>
            <p className="text-gray-600 mb-6">
              Join the future of content authentication. Create your first credential in seconds.
            </p>
            <button 
              onClick={() => document.getElementById('file-input')?.click()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Start Now - It's Free!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 