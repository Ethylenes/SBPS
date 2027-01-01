import React, { useEffect, useRef, useState } from "react";

import { parseQuestions } from "./utils/parse";
import { SettingsContext } from "./utils/context";
import { saveToJson } from "./utils/export";
import { usePdfExtractor, useEditQuestions, useSettings, useKeybinds, useEditRoundData } from "./hooks";

import { Settings, FileUploader, Editor } from "./components";

export default function App() {
  const { settings, setSettings } = useSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { extractedText, isProcessing, error, handleFileUpload, resetState } = usePdfExtractor();

  const { questions, setQuestions, updateQuestion, deleteQuestion, addQuestion } = useEditQuestions();
  const { roundData, updateRoundData } = useEditRoundData();

  const removalMatchesRef = useRef([]);
  removalMatchesRef.current = settings.removalMatches.split(',');

  useEffect(() => {
    if (!extractedText) {
      setQuestions([]);
      return;
    }
    try {
      setQuestions(parseQuestions(extractedText, removalMatchesRef.current, false));
    } catch (err) {
      setQuestions([]);
      console.log(`Error occurred ${err}`);
    }
  }, [extractedText, setQuestions]); // do NOT put settings.removalMatches in dependency. changing it would undo any editing progress

  const [index, setIndex] = useState(-1);
  const hasQuestions = questions.length > 0;

  const secondaryButton = "rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white";

  const goNext = () => setIndex((i) => Math.min(i + 1, questions.length - 1));
  const goPrev = () => setIndex((i) => Math.max(i - 1, -1));

  useKeybinds(settings, hasQuestions ? { nextQuestion: goNext, prevQuestion: goPrev } : {});

  const handleAdd = () => {
    addQuestion(index);
    setIndex((i) => i + 1);
  };

  const handleDelete = () => {
    deleteQuestion(index);
    setIndex((i) => Math.min(i, questions.length - 2));
  };

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between px-5 py-3">
            <h1 className="text-lg font-semibold">Science Bowl Packet Scraper</h1>
            <div className="flex gap-2">
              <button type="button" onClick={() => saveToJson(questions, roundData)} className={secondaryButton}>
                Export
              </button>
              {hasQuestions && (
                <button type="button" onClick={() => { resetState(); setIndex(-1); }} className={secondaryButton}>
                  New file
                </button>
              )}
              <button type="button" onClick={() => setIsSettingsOpen(true)} className={secondaryButton}>
                Settings
              </button>
            </div>
          </div>
        </header>

        <main className="flex w-full flex-1 flex-col px-5 py-8">
          {hasQuestions ? (
            <Editor
              questions={questions}
              onUpdateQuestion={updateQuestion}
              roundData={roundData}
              onUpdateRoundData={updateRoundData}
              onAddQuestion={handleAdd}
              onDelQuestion={handleDelete}
              idx={index}
            />
          ) : (
            <div className="m-auto w-full max-w-md">
              <FileUploader
                onFileUpload={handleFileUpload}
                isProcessing={isProcessing}
                hasContent={!!extractedText}
                error={error}
                resetState={() => { resetState(); setIndex(-1); }}
              />
            </div>
          )}
        </main>

        {hasQuestions && (
          <footer className="sticky bottom-0 z-10 border-t border-slate-200 bg-white">
            <progress
              value={index + 1}
              max={questions.length}
              className="block h-1 w-full appearance-none [&::-moz-progress-bar]:bg-blue-600 [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-blue-600"
            />
            <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3 px-5 py-3">
              <nav aria-label="Questions" className="flex items-center gap-3">
                <button type="button" onClick={goPrev} disabled={index < 0} className={secondaryButton}>
                  Back
                </button>
                <span className="min-w-[8rem] text-center text-sm tabular-nums text-slate-600">
                  {index < 0 ? "Round details" : `${index + 1} of ${questions.length}`}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={index >= questions.length - 1}
                  className="rounded-md bg-blue-700 px-6 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            </div>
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

function SettingsDrawer({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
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
