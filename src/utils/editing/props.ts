import { type Question } from "../types";

export interface EditorProps {
  questions: Question[];
  onUpdateQuestion: (index: number, delta: Partial<Question>) => void;
  onAddQuestion: (index: number) => void;
  onDeleteQuestion: (index: number) => void;
  idx: number;
}

export interface SpecificEditorProps {
  question: Question | null;
  onUpdateQuestion: (index: number, delta: Partial<Question>) => void;
  onAddQuestion: (index: number) => void;
  onDeleteQuestion: (index: number) => void;
}
