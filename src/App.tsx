import React, { useEffect, useRef, useState } from "react";

import { parseQuestions } from "./utils/parse";
import { SettingsContext } from "./utils/context";
import { usePdfExtractor, useEditQuestions, useSettings, useKeybinds, useEditRoundData } from "./hooks";

import { Settings, FileUploader, Editor } from "./components";

export default function App() {
  const { settings, setSettings } = useSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { extractedText, isProcessing, error, handleFileUpload, resetState } = usePdfExtractor();

  const { questions, setQuestions, updateQuestion, deleteQuestion, addQuestion } = useEditQuestions();
  const { roundData, updateRoundData } = useEditRoundData();

  useEffect(() => {
    if (!extractedText) {
      setQuestions([]);
      return;
    }
    try {
      setQuestions(parseQuestions(extractedText, [], false));
    } catch (err) {
      setQuestions([]);
      console.log(`Error occurred ${err}`);
    }
  }, [extractedText, setQuestions]);

  const [index, setIndex] = useState(-1);
  const hasQuestions = questions.length > 0;

  const secondaryButton = "rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100";


  const goNext = () => setIndex((i) => Math.min(i + 1, questions.length - 1));
  const goPrev = () => setIndex((i) => Math.max(i - 1, -1));

  useKeybinds(settings, hasQuestions ? { nextQuestion: goNext, prevQuestion: goPrev } : {});

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
            <h1 className="text-lg font-semibold">Science Bowl Packet Scraper</h1>
            <div className="flex gap-2">
              {hasQuestions && (
                <button type="button" onClick={() => { resetState(); setIndex(-1) }} className={secondaryButton}>
                  New file

                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                className={secondaryButton}
              >
                Settings
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-8">
          {hasQuestions ? (
            <Editor
              questions={questions}
              onUpdateQuestion={updateQuestion}
              roundData={roundData}
              onUpdateRoundData={updateRoundData}
              idx={index}
            />
          ) : (
            <div className="m-auto w-full max-w-md">
              <FileUploader
                onFileUpload={handleFileUpload}
                isProcessing={isProcessing}
                hasContent={!!extractedText}
                error={error}
                resetState={() => { resetState(); setIndex(-1) }}
              />
            </div>
          )}
        </main>

        {hasQuestions && (
          <footer className="sticky bottom-0 border-t border-slate-200 bg-white">
            <nav className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
              <button type="button" className={secondaryButton} onClick={goPrev}>
                Back
              </button>
              <span className="text-sm text-slate-500">
                Question {index+1} of {questions.length}
              </span>
              <button
                type="button"
                className={`rounded-md ${index+1 < questions.length ? "bg-slate-600" : "bg-slate-400"} px-4 py-2 text-sm font-medium text-white ${index+1 < questions.length ? "hover:bg-slate-700" : "hover:bg-slate-500"}`}
                onClick={goNext}
              >
                Next
              </button>
            </nav>
            <progress value={index} max={(questions ?? []).length-1} />
            <button onClick={() => { addQuestion(index);  setIndex((prev) => prev+1)}} className="rounded-lg bg-gray-500 px-5 mx-2">Add</button>
            <button onClick={() => deleteQuestion(index)}>Del</button>
          </footer>
        )}
      </div>

      {isSettingsOpen && (
        <SettingsDrawer onClose={() => setIsSettingsOpen(false)}>
          <Settings />
        </SettingsDrawer>
      )}
    </SettingsContext.Provider>
  );
}

function SettingsDrawer({
  onClose,
  children,
}: {
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="settings-title"
      className="fixed inset-y-0 left-auto right-0 m-0 h-full max-h-none w-full max-w-sm bg-white p-0 shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <h2 id="settings-title" className="text-lg font-semibold">
            Settings
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-100"
          >
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </dialog>
  );
}
