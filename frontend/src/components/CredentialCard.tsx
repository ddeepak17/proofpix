
import { SignResponse } from '../lib/icAgent';

interface CredentialCardProps {
  file: File;
  preview: string;
  credential: SignResponse;
  hash: Uint8Array;
}

export default function CredentialCard({ file, preview, credential, hash }: CredentialCardProps) {
  const handleDownloadCredential = () => {
    const credentialData = {
      ...credential,
      file_info: {
        name: file.name,
        size: file.size,
        type: file.type,
        hash: Array.from(hash).map(b => b.toString(16).padStart(2, '0')).join(''),
      }
    };

    const blob = new Blob([JSON.stringify(credentialData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file.name.split('.')[0]}_credential.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyCredential = async () => {
    try {
      await navigator.clipboard.writeText(credential.credential_json);
      // TODO: Add toast notification in FE-2
      console.log('Credential copied to clipboard');
    } catch (err) {
      console.error('Failed to copy credential:', err);
    }
  };

  const formatHash = (hash: Uint8Array): string => {
    return Array.from(hash)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
      .match(/.{1,8}/g)
      ?.join(' ') || '';
  };

  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');

  return (
    <div className="card p-6 max-w-4xl mx-auto animate-fade-in-up">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* File Preview */}
        <div className="lg:w-1/3">
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              {isImage && (
                <img
                  src={preview}
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
              )}
              {isVideo && (
                <video
                  src={preview}
                  controls
                  className="w-full h-full object-cover"
                />
              )}
              {!isImage && !isVideo && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📄</div>
                    <p className="text-sm text-gray-600">{file.type}</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="text-sm text-gray-600">
              <p className="font-medium truncate">{file.name}</p>
              <p>{(file.size / 1024).toFixed(1)} KB • {file.type}</p>
            </div>
          </div>
        </div>

        {/* Credential Details */}
        <div className="lg:w-2/3 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Content Credential</h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center text-green-600 animate-pulse">
                <svg className="w-5 h-5 mr-1 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium">Signed</span>
              </div>
            </div>
          </div>

          {/* Credential Metadata */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Timestamp</p>
              <p className="text-sm text-gray-900">{credential.timestamp_iso}</p>
            </div>
            
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Signature</p>
              <p className="text-sm text-gray-900 font-mono break-all">
                {credential.signature_hex.slice(0, 64)}...
              </p>
            </div>
            
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Asset Hash (SHA-256)</p>
              <p className="text-sm text-gray-900 font-mono break-all">
                {formatHash(hash)}
              </p>
            </div>
          </div>

          {/* Credential JSON */}
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Credential JSON
            </p>
            <div className="bg-gray-900 rounded-lg p-4 max-h-64 overflow-y-auto">
              <pre className="text-xs text-gray-300 whitespace-pre-wrap">
                {JSON.stringify(JSON.parse(credential.credential_json), null, 2)}
              </pre>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={handleDownloadCredential}
              className="btn btn-primary flex items-center justify-center transform hover:scale-105 transition-all duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download Credential
            </button>
            
            <button
              onClick={handleCopyCredential}
              className="btn btn-secondary flex items-center justify-center transform hover:scale-105 transition-all duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              Copy JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 