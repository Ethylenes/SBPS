import { type Question } from "./types";

export function parseQuestions(input: string): Question[] {
  return [
    {
      flags: [],
      subjectcode: "B",
      isTossup: true,
      isMC: true,
      question: "string",
      imageURL: null,
      // Multiple Choice
      W: null,
      X: null,
      Y: null,
      Z: null,
      AnsWXYZ: null,

      // Short Answer
      Acc: null,
      DoNotAcc: null,

      // Numerical
      OrderMatters: null,
      I: null,
      II: null,
      III: null,
      IV: null,
    },
    {
      flags: [],
      subjectcode: "C",
      isTossup: true,
      isMC: true,
      question: "string",
      imageURL: null,
      // Multiple Choice
      W: null,
      X: null,
      Y: null,
      Z: null,
      AnsWXYZ: null,

      // Short Answer
      Acc: null,
      DoNotAcc: null,

      // Numerical
      OrderMatters: null,
      I: null,
      II: null,
      III: null,
      IV: null,
    }

  ];
}

// const parsedQuestions: Question[] = useMemo(
//   () => parseQuestion(input),
//   [input]
// )
