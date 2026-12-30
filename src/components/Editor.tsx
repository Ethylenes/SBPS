import { EditorProps } from "../utils/editing/props";
import { MCQ } from "./editor/MCQ";
import { Sans } from "./editor/Sans";
import { useState } from "react";
import { LatexRender } from "./editor/latex";
import { SubjectCode } from "../utils/types";
import { useKeybinds, useSettings } from "../hooks";

export function Editor({ questions, onUpdateQuestion, roundData, onUpdateRoundData, idx }: EditorProps) {
  // show MCQ, flags, isTossup, question, imageURL
  // add question, remove question
  // source, year, round, isRR, isHigh
  const [latex, setLatex] = useState(false);
  const { settings } = useSettings();
  const question = idx >= 0 && questions && idx < questions.length ? questions[idx] : null;

  useKeybinds(settings, { toggleLatex: () => setLatex((prev) => !prev) });

  return (
    <div>
      {
        question != null ? (
          <div>
            {!latex ? (<textarea
              value={question.question ?? ''}
              onChange={(e) => onUpdateQuestion(idx, {question: e.target.value})}
              rows={4}
              placeholder="Enter question text"
              className="w-full rounded-lg resize-none"
            />)
              :
              (<LatexRender text={question.question || ''} />)
            }
            {question.flags}
            <select
              value={question.isTossup ? "tossup" : "bonus"}
              onChange={(e) => onUpdateQuestion(idx, {isTossup: e.target.value === "tossup"})}
              className="w-full px-4 py-2.5 text-sm font-medium rounded-lg border-0 outline-none"
            >
              <option value="tossup">Tossup</option>
              <option value="bonus">Bonus</option>
            </select>
            <select
              value={question.isMC ? "multiple" : "short"}
              onChange={(e) => onUpdateQuestion(idx, {isMC: e.target.value === "multiple"})}
              className="w-full px-4 py-2.5 text-sm font-medium rounded-lg border-0 outline-none"
            >
              <option value="multiple">Multiple Choice</option>
              <option value="short">Short Answer</option>
            </select>
            <select
              value={question.subjectcode ?? "null"}
              onChange={(e) => onUpdateQuestion(idx, { subjectcode: e.target.value as SubjectCode })}
              className="w-full px-4 py-2.5 text-sm font-medium rounded-lg border-0 outline-none"
              // style={ }
            >
              <option value="E">Energy</option>
              <option value="ES">Earth Space</option>
              <option value="M">Math</option>
              <option value="B">Biology</option>
              <option value="P">Physics</option>
              <option value="C">Chemistry</option>
            </select>

            {question.isMC ? (
              <MCQ
                question={question}
                onUpdateQuestion={onUpdateQuestion}
                idx={idx}
                latex={latex}
              />
            ) : (
              <Sans
                question={question}
                onUpdateQuestion={onUpdateQuestion}
                idx={idx}
                latex={latex}
              />
            )}
            <textarea
              value={question.imageURL ?? ''}
              onChange={(e) => onUpdateQuestion(idx, {imageURL: e.target.value})}
              rows={1}
              placeholder="visual bonus"
              className="w-full rounded-lg resize-none"
            />
          </div>
        ) : (
            <div>Null question
              <textarea
                value={roundData.source}
                onChange={(e) => onUpdateRoundData({source: e.target.value})}
                rows={1}
                placeholder="source"
                className="w-full rounded-lg resize-none"
              />
              <input
                type="number"
                name="year"
                step="1"
                onChange={(e) => onUpdateRoundData({year: Number(e.target.value)})}
                value={roundData.year}
              />
              <input
                type="number"
                name="round"
                step="1"
                onChange={(e) => onUpdateRoundData({round: Number(e.target.value)})}
                value={roundData.round}
              />
              <select
                value={roundData.isRR ? "true" : "false"}
                onChange={(e) => onUpdateRoundData({isRR: e.target.value === "true"})}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
              >
                <option value="true">RR</option>
                <option value="false">DE</option>
              </select>
              <select
                value={roundData.isHigh ? "true" : "false"}
                onChange={(e) => onUpdateRoundData({isHigh: e.target.value === "true"})}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
              >
                <option value="true">High School</option>
                <option value="false">Middle School</option>
              </select>
            </div>
        )
      }
    </div>
  )
}
