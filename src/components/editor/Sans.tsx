import { SpecificEditorProps } from "../../utils/editing/props";
import { LatexRender } from "./latex";

function makeNewList(prev: string[] | null, idx: number, n: string) {
  if (prev) return prev.map((a, i) => ((i === idx) ? n : a));
  else return [n];
}

function add(prev: string[] | null) {
  if (prev) return [...prev, ''];
  else return [''];
}


export function Sans({ question, onUpdateQuestion, idx, latex } : SpecificEditorProps) {
  return (<div>
    {question !== null && (
      <div>
        {(question.Choices ?? []).map((choice, index) => (
          <div>
            {index + 1}:
            {latex ?
              (
                <textarea
                  value={choice || ''}
                  className="resize-none"
                  rows={2}
                  onChange={(e) => onUpdateQuestion(idx, { Choices: makeNewList(question.Choices, index, e.target.value) })}
                />
              ) : (
                <LatexRender text={choice || ''} />
            )}
          </div>
        ))}
        <br/>
        Accept:
        <button onClick={() => onUpdateQuestion(idx, { Acc: add(question.Acc) })}>Add Acc</button>
        {(question.Acc ?? []).map((acc, index) => (
          <div>
            <button
              onClick={() => onUpdateQuestion(idx, {Acc: (question.Acc ?? []).filter((_, i) => i !== index)})}
            >Remove</button>
            <textarea
              value={acc || ''}
              className="resize-none"
              rows={2}
              onChange={(e) => onUpdateQuestion(idx, {Acc: makeNewList(question.Acc, index, e.target.value)})}
            />
          </div>
        ))}
        <br/>
        Do Not Accept:
        <button onClick={() => onUpdateQuestion(idx, { DoNotAcc: add(question.DoNotAcc) })}>Add Dont Acc</button>
        {(question.DoNotAcc ?? []).map((acc, index) => (
          <div>
            <button
              onClick={() => onUpdateQuestion(idx, {DoNotAcc: (question.DoNotAcc ?? []).filter((_, i) => i !== index)})}
            >Remove</button>
            <textarea
              value={acc || ''}
              className="resize-none"
              rows={2}
              onChange={(e) => onUpdateQuestion(idx, {DoNotAcc: makeNewList(question.DoNotAcc, index, e.target.value)})}
            />
          </div>
        ))}
      </div>
    )}
  </div>)
}
