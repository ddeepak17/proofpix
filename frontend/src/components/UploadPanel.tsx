import React, { useState, useCallback } from 'react';
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from '../config';
import { computeFileHash } from '../lib/icAgent';

interface UploadPanelProps {
  onFileSelected: (file: File, hash: Uint8Array, preview: string) => void;
  isLoading?: boolean;
}

export default function UploadPanel({ onFileSelected, isLoading = false }: UploadPanelProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string>('');

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return `File type ${file.type} is not supported. Please use: ${ALLOWED_FILE_TYPES.join(', ')}`;
    }
    
    if (file.size > MAX_FILE_SIZE) {
      return `File size ${(file.size / 1024 / 1024).toFixed(1)}MB exceeds maximum ${MAX_FILE_SIZE / 1024 / 1024}MB`;
    }
    
    return null;
  };

  const handleFile = useCallback(async (file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    
    try {
      // Compute SHA-256 hash
      const hash = await computeFileHash(file);
      
      // Create preview URL
      const preview = URL.createObjectURL(file);
      
      onFileSelected(file, hash, preview);
    } catch (err) {
      setError('Failed to process file. Please try again.');
      console.error('File processing error:', err);
    }
  }, [onFileSelected]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }, [handleFile]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`
          card p-8 border-2 border-dashed transition-all duration-300 cursor-pointer transform hover:scale-105
          ${isDragOver 
            ? 'border-primary-500 bg-primary-50 scale-105 shadow-xl' 
            : 'border-gray-300 hover:border-primary-400 hover:shadow-lg'
          }
          ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <input
          id="file-input"
          type="file"
          accept={ALLOWED_FILE_TYPES.join(',')}
          onChange={handleFileInput}
          className="hidden"
          disabled={isLoading}
        />
        
        <div className="text-center">
          <div className="mb-4">
            <svg
              className={`mx-auto h-12 w-12 text-gray-400 transition-all duration-300 ${isDragOver ? 'animate-bounce text-primary-500' : ''}`}
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          
          <div className="mb-2">
            <p className="text-lg font-medium text-gray-900">
              {isLoading ? 'Processing...' : 'Drop your file here or click to browse'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Support for images (JPEG, PNG, GIF, WebP) and MP4 videos
            </p>
          </div>
          
          <div className="text-xs text-gray-400">
            <p>Maximum file size: {MAX_FILE_SIZE / 1024 / 1024}MB</p>
            <p className="mt-1">Your file will be hashed locally for privacy</p>
          </div>
        </div>
      </div>
      
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  );
} 