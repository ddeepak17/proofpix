export default function CallToAction() {
  return (
    <div className="bg-gray-900 text-white py-16">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold mb-4">
          Ready to Secure Your Content?
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Join the future of content authentication. Start creating cryptographically
          signed credentials in seconds, completely free on the Internet Computer.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <div className="flex items-center text-green-400">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>No signup required</span>
          </div>
          <div className="flex items-center text-green-400">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Always free</span>
          </div>
          <div className="flex items-center text-green-400">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Files stay private</span>
          </div>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          Try ProofPix Now ↑
        </button>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="text-center">
            <div className="text-3xl mb-2">🚀</div>
            <div className="font-semibold text-white">Built for Scale</div>
            <div className="text-gray-400">Handle millions of credentials with consistent performance</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🔒</div>
            <div className="font-semibold text-white">Enterprise Ready</div>
            <div className="text-gray-400">C2PA compliance and industry-standard security</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🌍</div>
            <div className="font-semibold text-white">Global Network</div>
            <div className="text-gray-400">Powered by Internet Computer's worldwide infrastructure</div>
          </div>
        </div>
      </div>
    </div>
  );
}