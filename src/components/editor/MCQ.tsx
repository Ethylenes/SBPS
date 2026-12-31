import { SpecificEditorProps } from "../../utils/editing/props";
import { TextOrLatex } from "./Fields";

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

const LETTERS = ["W", "X", "Y", "Z"] as const;

export function MCQ({ question, onUpdateQuestion, idx, latex } : SpecificEditorProps) {
  if (question === null) return null;

  return (
    <div className="space-y-2">
      {LETTERS.map((letter) => (
        <div key={letter} className="flex items-start gap-2">
          <span className="w-6 pt-2 text-sm font-semibold text-slate-600">{letter}</span>
          <TextOrLatex
            value={question[letter] ?? ""}
            latex={latex}
            rows={1}
            onChange={(v) => onUpdateQuestion(idx, letterToPartial(letter, v))}
          />
        </div>
      ))}
    </div>
  )
}
