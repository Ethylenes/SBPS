import { type Question } from "./types";
import { getT, getSubjectcode, getMC } from "./parsing";
// function loadFromJson(jsonData: JsonData)
// need to figure out the json format for exporting

function processRawQuestions(rawQuestions: string[], removalMatches: string[], isAllTossup: boolean) {
  const result: Question[] = [];

  for (let i = 0; i < rawQuestions.length; i++) {
    const T = getT(i, isAllTossup);
    const VB_loc = "";
    const flags: number[] = [];

    // clean up common unicode characters
    rawQuestions[i] = rawQuestions[i].trim().replace(/[0-9]+\)/,"").replace(/\u2013|\u2014|\u2015/g,"-").trim();
    rawQuestions[i] = rawQuestions[i].replace(/\u2019|\u0027/g, "'").trim();

    removalMatches.forEach((pattern) => {rawQuestions[i] = rawQuestions[i].replace(pattern, "").trim();});

    let subjectCode = null;
    [subjectCode, rawQuestions[i]] = getSubjectcode(rawQuestions[i], flags, i);
    console.log(subjectCode);

    let isMC: boolean;
    [isMC, rawQuestions[i]] = getMC(rawQuestions[i], flags, i);
    console.log(isMC);
  }
  return result;
}

export function parseQuestions(extractedText: string, removalMatches: string[], isAllTossup: boolean): Question[] {
  if (extractedText.startsWith("JSON_DATA:")) {
    const jsonData = JSON.parse(extractedText.substring(10));
  } else {
    // split by TOSS UP and BONUS
    // ignore anything before the first TOSS UP
    const rawQuestions: string[] = (extractedText).split(/TOSS UP|TOSS - UP|TOSSUP|TOSS-UP|VISUAL BONUS|BONUS/).filter((_, i) => i !== 0);
    processRawQuestions(rawQuestions, removalMatches, isAllTossup)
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
