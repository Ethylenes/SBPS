import { SpecificEditorProps } from "../../utils/editing/props";

export function MCQ({ question, onUpdateQuestion, onAddQuestion, onDeleteQuestion } : SpecificEditorProps) {
  return (<div>
    {question != null ?
      (
        <div>
          {question.W}
          <br/>
        {question.X}
          <br/>
        {question.Y}
          <br/>
        {question.Z}
          <br/>
        {question.AnsWXYZ}
        </div>
      )
      :
      (<div></div>)
    }

  </div>)
}
