import { type Question } from "../utils/types";

interface EditorProps {
  questions: Question[];
  onChangeQuestion: (delta: Partial<Question[]>) => void;
  idx: number;
}

export default function Editor({ questions, onChangeQuestion, idx }: EditorProps) {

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
