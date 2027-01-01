import { ExportJsonType, Question, RoundData } from "./types";
import { formatQuestions } from "./format";

export function saveToJson(questions: Question[], metadata: RoundData) {
  const data: ExportJsonType = {
    metadata: {
      Source: metadata.source.trim(),
      Year: metadata.year,
      Round: metadata.round,
      isHigh: metadata.isHigh,
      isRR: metadata.isRR,
    },
    questions: formatQuestions(questions).map((q, idx) => ({
      Index: idx,
      Flags: q.flags,
      Subjectcode: q.subjectcode,
      isTossup: q.isTossup,
      isMC: q.isMC,
      Question: q.question,
      ImageURL: q.imageURL,
      W: q.W,
      X: q.X,
      Y: q.Y,
      Z: q.Z,
      AnsWXYZ: q.AnsWXYZ,
      Acc: q.Acc,
      DoNotAcc: q.DoNotAcc,
      OrderMatters: q.OrderMatters,
      Choices: q.Choices
    }))
  }
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${metadata.source.trim()}_${metadata.year}_${metadata.isHigh ? 'HS' : 'MS'}_${metadata.isRR ? 'RR' : 'DE'}${metadata.round}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
