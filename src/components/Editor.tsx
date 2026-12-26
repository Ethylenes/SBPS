import { type Question } from "../utils/types";

interface EditorProps {
  questions: Question[];
  onUpdateQuestion: (index: number, delta: Partial<Question>) => void;
  onAddQuestion: (index: number) => void;
  onDeleteQuestion: (index: number) => void;
  idx: number;
}

export function Editor({ questions, onUpdateQuestion, onAddQuestion, onDeleteQuestion, idx }: EditorProps) {

  const MCQEditor = () => {
    return (<div>

    </div>)
  }

  return (
    <div>
      Testing editor
      {
        idx >= 0 ? (
          <div>
            Greater equal to 0
            <ul>
              {questions.map((q) => (
                <li key={q.question}>{q.subjectcode}</li>
              ))}
            </ul>
          </div>
        )
          :
        (
          <div>Less than zero</div>
        )
      }
    </div>
  )
}
