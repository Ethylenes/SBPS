import { EditorProps } from "../utils/editing/props";
import { MCQ } from "./editor/MCQ";
import { Sans } from "./editor/Sans";
import { useState } from "react";
import { LatexRender } from "./editor/latex";

export function Editor({ questions, onUpdateQuestion, onAddQuestion, onDeleteQuestion, idx }: EditorProps) {

  // show MCQ, flags, isTossup, question, imageURL
  // add question, remove question
  // source, year, round, isRR, isHigh
  const [latex, setLatex] = useState(false);
  const question = idx >= 0 && questions && idx < questions.length ? questions[idx] : null;

  return (
    <div>
      {
        question != null ? (
          <div>
            <textarea
              value={question.question ?? ''}
              onChange={(e) => onUpdateQuestion(idx, {question: e.target.value})}
              rows={4}
              placeholder="Enter question text"
              className="w-full rounded-lg resize-none"
            />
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
              onChange={(e) => onUpdateQuestion(idx, { subjectcode: e.target.value })}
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

            {latex && question.question && (<LatexRender text={question.question} />)}
            {question.isMC ? (
              <MCQ
                question={question}
                onUpdateQuestion={onUpdateQuestion}
                onAddQuestion={onAddQuestion}
                onDeleteQuestion={onDeleteQuestion}
              />
            ) : (
              <Sans
                question={question}
                onUpdateQuestion={onUpdateQuestion}
                onAddQuestion={onAddQuestion}
                onDeleteQuestion={onDeleteQuestion}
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
          <div>Null question</div>
        )
      }
      source, year, round, isRR, isHigh, progress bar.
      Add/remove question
      <button onClick={() => onAddQuestion(idx)}>Add</button>
      {/*To do: incr index by 1*/}
      <button onClick={() => onDeleteQuestion(idx)}>Del</button>
    </div>
  )
}
