import { SpecificEditorProps } from "../../utils/editing/props";
import { LatexRender } from "./latex";

function letterToPartial(l: "W" | "X" | "Y" | "Z", str: string) {
  switch (l) {
    case "W":
      return { W: str };
    case "X":
      return { X: str };
    case "Y":
      return { Y: str };
    case "Z":
      return { Z: str };
  }
}

export function MCQ({ question, onUpdateQuestion, idx, latex } : SpecificEditorProps) {
  return (<div>
    {question !== null && (
      <div>
        {['W', 'X', 'Y', 'Z'].map((letter) => (
          <div key={letter}>
            <label className="block text-xs font-medium text-gray-600 mb-1">{letter})</label>
            {!latex ?
              (
            <textarea
              value={eval("question." + letter) || ''}
              className="resize-none"
              rows={2}
              onChange={(e) => onUpdateQuestion(idx, letterToPartial(letter as "W" | "X" | "Y" | "Z", e.target.value))}
            />
              )
                :
                (<LatexRender text={eval("question."+letter) || ''} />)
            }
          </div>
        ))}
      </div>
    )}
  </div>)
}
