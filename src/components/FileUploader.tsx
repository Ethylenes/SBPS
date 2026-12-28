import React, { useCallback, useState, useRef } from 'react';
import { Sparkles, FileUp, FileWarning, RefreshCw } from 'lucide-react';

interface FileUploaderProps {
  onFileUpload: (file: File) => void;
  isProcessing: boolean;
  hasContent: boolean;
  error: string | null;
  resetState: () => void;
}

export function FileUploader({onFileUpload, isProcessing, hasContent, error, resetState}: FileUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files.length) {
      const file = files[0];
      const validTypes = ['application/pdf', 'application/json'];
      const validExtensions = ['.pdf', '.json'];

      if (validTypes.includes(file.type) || validExtensions.some(ext => file.name.toLowerCase().endsWith(ext))) {
        onFileUpload(file);
      }
    }
  }, [onFileUpload]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileUpload(files[0]);
    }
  }, [onFileUpload]);

  const handleButtonClick = useCallback(() => {
    if (hasContent || error) {
      resetState();
    } else if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [hasContent, error, resetState]);

  const getUploaderStyle = () => {
    if (error) {
      return "border-red-300 bg-red-50 hover:bg-red-100 hover:border-red-400";
    }
    if (isDragActive) {
      return "border-blue-400 bg-blue-50";
    }
    return "border-gray-300 hover:border-blue-400 hover:bg-blue-50";
  };

  return (
    <div
      className={`
        relative rounded-lg border-2 border-dashed p-8 transition-all duration-200
        ${getUploaderStyle()}
        ${isProcessing ? 'opacity-50 pointer-events-none' : ''}
      `}
      onClick={handleButtonClick}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.json"
        onChange={handleFileInputChange}
        className="hidden"
        disabled={isProcessing}
      />

      <div className="text-center">
        {error ? (
          <>
            <FileWarning className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-red-700 mb-2">Error Processing PDF</h3>
            <p className="text-red-600 mb-4">{error}</p>
          </>
        ) : isProcessing ? (
          <>
            <div className="flex content-center">
              <div className="animate-spin mx-auto mb-4">
                <RefreshCw className="h-12 w-12 text-blue-500" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">Processing</h3>
            <p className="text-gray-500">Please Hold...</p>
          </>
        ) : hasContent ? (
          <>
            <Sparkles className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">Processed Successfully</h3>
          </>
        ) : (
          <>
            <FileUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">Upload PDF/JSON</h3>
          </>
        )}

        {!hasContent && (
        <button
          type="button"
          onClick={handleButtonClick}
          className='px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white hover:bg-blue-700'
          disabled={isProcessing || hasContent}
        >
          {error ? 'Upload Another File' : 'Select From Files'}
        </button>
        )}
      </div>
    </div>
  );
}
