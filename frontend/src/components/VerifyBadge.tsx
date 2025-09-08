interface VerifyBadgeProps {
  isValid: boolean;
  signer?: string;
  timestamp?: string;
  className?: string;
}

export default function VerifyBadge({ 
  isValid, 
  signer = '', 
  className = '' 
}: VerifyBadgeProps) {
  if (isValid) {
    return (
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 ${className}`}>
        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
        <span>Verified</span>
        {signer && (
          <span className="ml-2 text-xs text-green-600">by {signer}</span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 ${className}`}>
      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
          clipRule="evenodd"
        />
      </svg>
      <span>Not Verified</span>
    </div>
  );
}

// Placeholder for FE-2 verification functionality
export function VerificationPanel() {
  return (
    <div className="card p-6 max-w-2xl mx-auto">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Verify Asset</h3>
      <div className="text-center py-8 text-gray-500">
        <p>Verification functionality will be available in v0.2</p>
        <p className="text-sm mt-2">Feature flag: ENABLE_VERIFY = false</p>
      </div>
    </div>
  );
} 