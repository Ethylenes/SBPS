import React, { useState, useMemo, useEffect } from "react";

import { usePdfExtractor } from './hooks/usePdfExtractor';
import { useEditQuestions } from "./hooks/useEditQuestions";
import { parseQuestions } from "./utils/parse";
import { SettingsContext } from "./utils/context";
import { useSettings } from "./hooks/useSettings";

import  Settings  from "./components/Settings";
import FileUploader from './components/FileUploader';
import Editor from './components/Editor';

export default function App() {
  const { settings, setSettings } = useSettings();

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
      setQuestions(parseQuestions(extractedText, [], false));
    } catch (err) {
      setQuestions([]);
      console.log(`Error occurred ${err}`)
    }
  }, [extractedText, setQuestions]);

  return (
    <SettingsContext.Provider value={{settings, setSettings}}>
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
      <Settings />
    </SettingsContext.Provider>
  )
}
