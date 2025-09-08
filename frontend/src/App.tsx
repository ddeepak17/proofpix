import { useState } from 'react';
import UploadPanel from './components/UploadPanel';
import CredentialCard from './components/CredentialCard';
import { VerificationPanel } from './components/VerifyBadge';
import DemoSection from './components/DemoSection';
import FeatureShowcase from './components/FeatureShowcase';
import CallToAction from './components/CallToAction';
import { signAsset, SignResponse } from './lib/icAgent';
import { ENABLE_VERIFY, APP_NAME } from './config';

interface FileState {
  file: File;
  hash: Uint8Array;
  preview: string;
}

export default function App() {
  const [currentFile, setCurrentFile] = useState<FileState | null>(null);
  const [credential, setCredential] = useState<SignResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'sign' | 'verify'>('sign');

  const handleFileSelected = async (file: File, hash: Uint8Array, preview: string) => {
    setCurrentFile({ file, hash, preview });
    setCredential(null);
    setError('');
    setIsLoading(true);

    try {
      const response = await signAsset(hash, file.type);
      setCredential(response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign asset';
      setError(errorMessage);
      console.error('Signing error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentFile(null);
    setCredential(null);
    setError('');
    if (currentFile?.preview) {
      URL.revokeObjectURL(currentFile.preview);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gray-900">{APP_NAME}</h1>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Content Credentials as a Service</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Internet Computer</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('sign')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'sign'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Sign Asset
            </button>
            
            {ENABLE_VERIFY && (
              <button
                onClick={() => setActiveTab('verify')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'verify'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Verify Asset
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {activeTab === 'sign' && (
            <div className="space-y-8">
              {/* Hero Section */}
              <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Secure Your Digital Content
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                  Create cryptographically signed content credentials on the Internet Computer.
                  Verify authenticity and provenance of your digital assets.
                </p>
              </div>

              {/* Upload or Result */}
              {!currentFile && !credential && !error && (
                <UploadPanel onFileSelected={handleFileSelected} isLoading={isLoading} />
              )}

              {error && (
                <div className="max-w-2xl mx-auto">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex">
                      <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Error</h3>
                        <p className="mt-1 text-sm text-red-700">{error}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <button
                      onClick={handleReset}
                      className="btn btn-secondary"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              )}

              {credential && currentFile && (
                <div className="space-y-6">
                  <CredentialCard
                    file={currentFile.file}
                    preview={currentFile.preview}
                    credential={credential}
                    hash={currentFile.hash}
                  />
                  
                  <div className="text-center">
                    <button
                      onClick={handleReset}
                      className="btn btn-secondary"
                    >
                      Sign Another Asset
                    </button>
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="text-center py-8">
                  <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-white bg-primary-500 hover:bg-primary-400 transition ease-in-out duration-150 cursor-not-allowed">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing your asset...
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'verify' && ENABLE_VERIFY && (
            <VerificationPanel />
          )}
        </div>
      </main>

      {/* Feature Showcase */}
      <FeatureShowcase />

      {/* Demo Section */}
      <DemoSection />

      {/* Call to Action */}
      <CallToAction />

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              <p>Built on the Internet Computer • Decentralized Content Credentials</p>
            </div>
            <div className="text-sm text-gray-400">
              <p>v0.1.0 • MVP for WCHL 2025</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
} 