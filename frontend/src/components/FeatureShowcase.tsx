export default function FeatureShowcase() {
  const features = [
    {
      icon: "🔒",
      title: "Privacy-First",
      description: "Files never leave your device. SHA-256 computed locally.",
      highlight: "100% Private"
    },
    {
      icon: "⚡",
      title: "Zero Gas Fees",
      description: "No transaction costs. Powered by IC's reverse-gas model.",
      highlight: "Always Free"
    },
    {
      icon: "🌐",
      title: "Fully Decentralized",
      description: "No servers, no single point of failure. Pure Web3.",
      highlight: "Unstoppable"
    },
    {
      icon: "🛡️",
      title: "Cryptographic Proof",
      description: "t-ECDSA signatures provide mathematical certainty.",
      highlight: "Tamper-Proof"
    }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Why ProofPix is Different
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built exclusively for the Internet Computer, leveraging unique capabilities
            that traditional blockchains simply cannot offer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-100"
            >
              <div className="text-center">
                <div className="text-4xl mb-4 animate-bounce">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {feature.highlight}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Use Cases */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Perfect For
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <div className="flex items-center mb-3">
                <div className="text-2xl mr-3">📰</div>
                <h4 className="font-semibold text-gray-900">Journalists</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Prove photos and videos are authentic. Combat misinformation with cryptographic evidence.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <div className="flex items-center mb-3">
                <div className="text-2xl mr-3">🎨</div>
                <h4 className="font-semibold text-gray-900">Creators</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Establish ownership and provenance of digital art. Protect against theft and copying.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <div className="flex items-center mb-3">
                <div className="text-2xl mr-3">⚖️</div>
                <h4 className="font-semibold text-gray-900">Legal Teams</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Create tamper-proof evidence. Timestamped documentation for legal proceedings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}