import { SpecificEditorProps } from "../../utils/editing/props";
import { ListEditor } from "./Fields";

export function Sans({ question, onUpdateQuestion, idx, latex }: SpecificEditorProps) {
  if (question === null) return null;

  return (
    <div className="space-y-4">
      <ListEditor
        title="Choices"
        items={question.Choices ?? []}
        latex={latex}
        onChange={(Choices) => onUpdateQuestion(idx, { Choices })}
      />
      <ListEditor
        title="Accept"
        items={question.Acc ?? []}
        latex={latex}
        onChange={(Acc) => onUpdateQuestion(idx, { Acc })}
      />
      <ListEditor
        title="Do not accept"
        items={question.DoNotAcc ?? []}
        latex={latex}
        onChange={(DoNotAcc) => onUpdateQuestion(idx, { DoNotAcc })}
      />
    </div>
  );
}
