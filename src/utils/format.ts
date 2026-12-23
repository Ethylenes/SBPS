import { type Question } from "./types";

function formatQuestion(question: Question) {
  if (question.isMC) {
    return {
      ...Object.fromEntries(
        Object.entries(question).map(([key, value]) => {
          if (typeof value === "string") return [key, value.trim()];
          if (Array.isArray(value)) return [key, value.map(v => typeof v === "string" ? v.trim() : v)]
          return [key, value];
        })
      ) as Question,
      imageURL: !question.imageURL ? null : question.imageURL,
      Acc: null,
      DoNotAcc: null,
      OrderMatters: null,
      I: null,
      II: null,
      III: null,
      IV: null,
    }
  } else {
    return {
      ...Object.fromEntries(
        Object.entries(question).map(([key, value]) => {
          if (typeof value === "string") return [key, value.trim()];
          if (Array.isArray(value)) return [key, value.map(v => typeof v === "string" ? v.trim() : v)]
          return [key, value];
        })
      ) as Question,
      imageURL: !question.imageURL ? null : question.imageURL,
      W: null,
      X: null,
      Y: null,
      Z: null,
      AnsWXYZ: null,
      I: !question.imageURL ? null : question.I,
      II: !question.imageURL ? null : question.II,
      III: !question.imageURL ? null : question.III,
      IV: !question.imageURL ? null : question.IV,
    }
  }
}

export function formatQuestions(questions: Question[]) {
  return questions.map((question) => (formatQuestion(question)));
}
