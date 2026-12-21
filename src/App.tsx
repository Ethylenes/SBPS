import React, { useState, useMemo } from "react";
import { usePdfExtractor } from './hooks/usePdfExtractor';
import FileUploader from './components/FileUploader';
import Editor from './components/Editor';
import { parseQuestions } from "./utils/parse";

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
      <Editor
        questions={useMemo(() => parseQuestions(extractedText), [extractedText])}
        onChangeQuestion={(e) => console.log(e)}
        idx={0}
      />
      <div>
        <button>
          Back
        </button>
        <button>
          Next
        </button>
      </div>
    </div>
  )
}
