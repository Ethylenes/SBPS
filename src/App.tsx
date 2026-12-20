import React, { useState } from "react";
import { usePdfExtractor } from './hooks/usePDFExtractor';
import FileUploader from './components/FileUploader';


export default function App() {
  const {
    extractedText,
    isProcessing,
    error,
    handleFileUpload,
    resetState,
  } = usePdfExtractor();

  return (
    <div className="px-5 py-5">
        <FileUploader
          onFileUpload={handleFileUpload}
          isProcessing={isProcessing}
          hasContent={!!extractedText}
          error={error}
          resetState={resetState}
        />
    </div>
  )
}
