import { EditorProps } from "../utils/editing/props";
import { MCQ } from "./editor/MCQ";
import { Sans } from "./editor/Sans";
import { useState } from "react";
import { SubjectCode } from "../utils/types";
import { useKeybinds, useSettings } from "../hooks";
import { inputClass, Field, Segmented } from "../components/editor/Fields";
import { TextOrLatex } from "../components/editor/Fields";

const SUBJECTS: [string, string, string][] = [
  ["E", "Energy", "bg-yellow-300"],
  ["ES", "Earth Space", "bg-indigo-300"],
  ["M", "Math", "bg-green-300"],
  ["B", "Biology", "bg-red-300"],
  ["P", "Physics", "bg-sky-300"],
  ["C", "Chemistry", "bg-orange-300"],
];

export function Editor({ questions, onUpdateQuestion, roundData, onUpdateRoundData, onAddQuestion, onDelQuestion, idx }: EditorProps) {
  // show MCQ, flags, isTossup, question, imageURL
  // add question, remove question
  // source, year, round, isRR, isHigh
  const [latex, setLatex] = useState(false);
  const { settings } = useSettings();
  const question = idx >= 0 && questions && idx < questions.length ? questions[idx] : null;

  useKeybinds(settings, { toggleLatex: () => setLatex((prev) => !prev) });

  if (question == null) {
    return (
      <div className="mx-auto w-full max-w-2xl space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Round details</h2>
        <Field label="Source">
          <input
            value={roundData.source ?? ""}
            onChange={(e) => onUpdateRoundData({ source: e.target.value })}
            className={inputClass}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Year">
            <input
              type="text"
              value={roundData.year ?? ""}
              onChange={(e) => onUpdateRoundData({ year: Number(e.target.value) })}
              className={inputClass}
            />
          </Field>
          <Field label="Round">
            <input
              type="text"
              value={roundData.round ?? ""}
              onChange={(e) => onUpdateRoundData({ round: Number(e.target.value) })}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="flex flex-wrap gap-3">
          <Segmented
            value={Boolean(roundData.isRR)}
            options={[[true, "Round robin"], [false, "Double elim"]]}
            onChange={(isRR) => onUpdateRoundData({ isRR })}
          />
          <Segmented
            value={Boolean(roundData.isHigh)}
            options={[[true, "High school"], [false, "Middle school"]]}
            onChange={(isHigh) => onUpdateRoundData({ isHigh })}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
      <div className={`w-full max-w-3xl justify-self-center space-y-4 xl:col-start-2 rounded-lg p-5 `}>
        <h2 className="text-lg font-semibold text-slate-900">Question {idx + 1}</h2>
        {/* Todo: Flags */}

        <TextOrLatex
          placeholder="Enter question text"
          value={question.question ?? ""}
          latex={latex}
          rows={4}
          onChange={(v) => onUpdateQuestion(idx, { question: v })}
        />

        {question.isMC ? (
          <MCQ question={question} onUpdateQuestion={onUpdateQuestion} idx={idx} latex={latex} />
        ) : (
          <Sans question={question} onUpdateQuestion={onUpdateQuestion} idx={idx} latex={latex} />
        )}

        <Field label="Visual bonus image URL">
          <input
            value={question.imageURL ?? ""}
            onChange={(e) => onUpdateQuestion(idx, { imageURL: e.target.value })}
            className={inputClass}
          />
        </Field>

        {/* Todo: add a preview image button? */}
      </div>

      <aside aria-label="Question settings" className="order-first space-y-5 lg:order-last lg:sticky lg:top-20 lg:self-start xl:col-start-3">
        <button
          type="button"
          aria-pressed={latex}
          onClick={() => setLatex((prev) => !prev)}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          {latex ? "Edit text" : "Preview LaTeX"}
        </button>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
          <Segmented
            value={Boolean(question.isTossup)}
            options={[[true, "Tossup"], [false, "Bonus"]]}
            onChange={(isTossup) => onUpdateQuestion(idx, { isTossup })}
          />
          <Segmented
            value={Boolean(question.isMC)}
            options={[[true, "Multiple choice"], [false, "Short answer"]]}
            onChange={(isMC) => onUpdateQuestion(idx, { isMC })}
          />
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-slate-700">Subject</legend>
          <div className="grid grid-cols-3 gap-1 lg:grid-cols-1">
            {SUBJECTS.map(([code, name, dot]) => (
              <button
                key={code}
                type="button"
                aria-pressed={question.subjectcode === code}
                onClick={() => onUpdateQuestion(idx, { subjectcode: code as SubjectCode })}
                className={`flex items-center gap-2 rounded-md border px-3 py-2 text-left text-sm font-medium ${
                  question.subjectcode === code
                    ? "border-slate-900 bg-white text-slate-900"
                    : "border-transparent text-slate-600 hover:bg-slate-100"
                }`}
              >
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} />
                {name}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex gap-2">
          <button type="button" onClick={onAddQuestion} className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white">
            Add question
          </button>
          <button
            type="button"
            onClick={onDelQuestion}
            disabled={idx < 0}
            className="rounded-md px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Delete
          </button>
        </div>
      </aside>
    </div>
  );
}
