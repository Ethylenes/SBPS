export function getMC(rawQuestion: string) {
  const s = rawQuestion.trim().toLowerCase();
  if (s.match(/(multiple\s*choice|multiple-choice)/)) {
    return [true, rawQuestion.trim().replace(/(?:^|\s)[\-\u2013\u2014\u2015]?\s*(multiple\s*choice\s*\[\d+\]|multiple\s*choice|multiple-choice)(?:\s|$)/i, "")];
  } else if (s.match(/(short\s*answer|short-answer)/)) {
    return [false, rawQuestion.trim().replace(/(?:^|\s)[\-\u2013\u2014\u2015]?\s*(short\s*answer\s*\[\d+\]|short\s*answer|short-answer)(?:\s|$)/i, "").trim()];
  } else {
    throw new Error("MC / Short Ans was unidentified");
  }
}
