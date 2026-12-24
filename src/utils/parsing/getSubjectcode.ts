import { type SubjectCode } from "../types";

const SubjectMap: Record<string, [SubjectCode, string[]]> = {
  biology: ["B", [
    "biology",
    "life science",
    "anatomy & physiology",
    "cell biology & biochemistry",
    "genetics & evolution",
    "plants",
    "biosystematics",
    "ecology & ethology",
  ]],
  physics: ["P", ["physics"]],
  math: ["M", ["math", "maths", "mathematics"]],
  energy: ["E", ["energy", "longtermism", "synergy", "y-risk"]],
  chemistry: ["C", ["chemistry"]],
  earthSpace: ["ES", [
    "earth science",
    "astronomy",
    "space science",
    "earth space science",
    "earth space",
    "earth and space science",
    "earth and space",
    "earth & space science",
    "earth & space",
  ]],
};

export function getSubjectcode(rawQuestion: string, flags: number[], i: number): [SubjectCode | null, string] {
  for (const [subjectCode, aliases] of Object.values(SubjectMap)) {
    // Longest patterns first
    const pattern = [...aliases].sort((a, b) => b.length - a.length).join("|");
    // ^ only allows a match at the start of the question
    const match = rawQuestion.match(new RegExp(`^(?:${pattern})\\b`, "i"));

    if (match) {
      return [subjectCode, rawQuestion.slice(match[0].length).trim()];
    }
  }

  console.error(`No subject found at the start of question ${i}`);
  flags.push(404);
  return [null, rawQuestion.trim()];
}
