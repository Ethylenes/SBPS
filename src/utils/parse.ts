import { useMemo } from "react";
import { type Question } from "./types";

export function parseQuestions(input: string): Question[] {
  return [
    {
      flags: [],
      source: "",
      subjectcode: "B",
      round: 1,
      year: 1,
      isTossup: true,
      isRR: true,
      isHigh: true,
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
      source: "",
      subjectcode: "C",
      round: 1,
      year: 1,
      isTossup: true,
      isRR: true,
      isHigh: true,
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
