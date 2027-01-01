import { Question, ExportJsonType, RoundData } from "../types";


export function loadFromJson(data: ExportJsonType, updateRoundData: (data: Partial<RoundData>) => void): Question[] {
  updateRoundData({
    source: data.metadata.Source,
    year: data.metadata.Year,
    round: data.metadata.Round,
    isRR: data.metadata.isRR,
    isHigh: data.metadata.isHigh
  });

  return data.questions.map((q) => ({
    flags: q.Flags,
    subjectcode: q.Subjectcode,
    isTossup: q.isTossup,
    isMC: q.isMC,
    question: q.Question,
    imageURL: q.ImageURL,
    W: q.W,
    X: q.X,
    Y: q.Y,
    Z: q.Z,
    AnsWXYZ: q.AnsWXYZ,
    Acc: q.Acc,
    DoNotAcc: q.DoNotAcc,
    OrderMatters: q.OrderMatters,
    Choices: q.Choices,
  })) ?? []
}
