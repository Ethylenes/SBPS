import { type RoundData, type Question } from "../types";

export interface EditorProps {
  questions: Question[];
  onUpdateQuestion: (index: number, delta: Partial<Question>) => void;
  roundData: RoundData;
  onUpdateRoundData: (delta: Partial<RoundData>) => void;
  onAddQuestion: () => void;
  onDelQuestion: () => void;
  idx: number;
}

export interface SpecificEditorProps {
  question: Question | null;
  onUpdateQuestion: (index: number, delta: Partial<Question>) => void;
  idx: number;
  latex: boolean;
}
