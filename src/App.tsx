import React, { useState, useMemo, useEffect } from "react";
import { usePdfExtractor } from './hooks/usePdfExtractor';
import FileUploader from './components/FileUploader';
import Editor from './components/Editor';
import { parseQuestions } from "./utils/parse";
import { useEditQuestions } from "./hooks/useEditQuestions";

export default function App() {
  const {
    extractedText,
    isProcessing,
    error,
    handleFileUpload,
    resetState,
  } = usePdfExtractor();

  const {
    questions,
    setQuestions,
    updateQuestion,
    deleteQuestion,
    addQuestion
  } = useEditQuestions()

  useEffect(() => {
    if (!extractedText) {
      setQuestions([]);
      return;
    }
    try {
      setQuestions(parseQuestions(extractedText));
    } catch (err) {
      setQuestions([]);
      console.log(`Error occurred ${err}`)
    }
  }, [extractedText, setQuestions])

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
        questions={questions}
        onUpdateQuestion={updateQuestion}
        onAddQuestion={addQuestion}
        onDeleteQuestion={deleteQuestion}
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
