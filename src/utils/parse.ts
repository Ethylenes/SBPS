import { type Question, type RoundData } from "./types";
import { getT, getSubjectcode, getMC, arms, loadFromJson } from "./parsing";

function processRawQuestions(rawQuestions: string[], removalMatches: string[], isAllTossup: boolean) {
  const result: Question[] = [];

  for (let i = 0; i < rawQuestions.length; i++) {
    const isT = getT(i, isAllTossup);
    const flags: number[] = [];

    // clean up common unicode characters
    rawQuestions[i] = rawQuestions[i].trim().replace(/[0-9]+\)/,"").replace(/\u2013|\u2014|\u2015/g,"-").trim();
    rawQuestions[i] = rawQuestions[i].replace(/\u2019|\u0027/g, "'").trim();

    removalMatches.forEach((pattern) => {rawQuestions[i] = rawQuestions[i].replace(pattern, "").trim();});

    let subjectCode = null;
    [subjectCode, rawQuestions[i]] = getSubjectcode(rawQuestions[i], flags, i);

    let isMC: boolean;
    [isMC, rawQuestions[i]] = getMC(rawQuestions[i], flags, i);

    const [question, W, X, Y, Z, AnsWXYZ, Acc, DoNotAcc, OrderMatters, Choices] = arms(rawQuestions[i], isMC, flags, i);
    const questionobject = { flags: flags, subjectcode: subjectCode, isTossup: isT, isMC: isMC, question: question, imageURL: null, W: W, X: X, Y: Y, Z: Z, AnsWXYZ: AnsWXYZ, Acc: Acc, DoNotAcc: DoNotAcc, OrderMatters: OrderMatters, Choices: Choices };
    // console.log(questionobject);
    result.push(questionobject);
  }
  return result;
}

export function parseQuestions(extractedText: string, removalMatches: string[], isAllTossup: boolean, updateRoundData: (data: Partial<RoundData>) => void): Question[] {
  if (extractedText.startsWith("JSON_DATA:")) {
    const jsonData = JSON.parse(extractedText.substring(10));
    return loadFromJson(jsonData, updateRoundData); // currently unable to change
  } else {
    // split by TOSS UP and BONUS
    // ignore anything before the first TOSS UP
    const rawQuestions: string[] = (extractedText).split(/TOSS UP|TOSS - UP|TOSSUP|TOSS-UP|VISUAL BONUS|BONUS/).filter((_, i) => i !== 0);
    return processRawQuestions(rawQuestions, removalMatches, isAllTossup)
  }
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
