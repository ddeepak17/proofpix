// Configuration file for ProofPix frontend

// Feature flags
export const ENABLE_VERIFY = false; // Will be enabled in FE-2
export const ENABLE_NFT = false; // Will be enabled when NFT Receipt canister is ready

// Environment variables
export const CANISTER_ID_BACKEND = import.meta.env.VITE_CANISTER_ID_BACKEND || 'uxrrr-q7777-77774-qaaaq-cai';

// API endpoints
export const IC_HOST = import.meta.env.VITE_IC_HOST || 'http://localhost:8000';

// App configuration
export const APP_NAME = 'ProofPix';
export const APP_VERSION = '0.1.0';

// File upload constraints
export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
export const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/jpg', 
  'image/png',
  'image/gif',
  'image/webp',
  'video/mp4'
];

// Hash computation
export const HASH_ALGORITHM = 'SHA-256'; 