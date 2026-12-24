export type SubjectCode = "B" | "P" | "M" | "E" | "ES" | "C";

export type ParsedResult = {
  source: string, // ie. SSB
  year: number,
  round: number,
  isRR: boolean,  // RR or DE
  isHigh: boolean,// HS or MS
  questions: Question[]
}

export type Question = {
  // SBPS only
  flags: number[], // figure out flag codes later
  // TODO: make this a set
  // TODO: export final json without flags

  subjectcode: SubjectCode | null,
  isTossup: boolean,
  isMC: boolean,
  question: string,
  imageURL: string | null,

  // Multiple Choice
  W: string | null;
  X: string | null;
  Y: string | null;
  Z: string | null;
  AnsWXYZ: "W" | "X" | "Y" | "Z" | null;

  // Short Answer
  Acc: string[] | null;
  DoNotAcc: string[] | null;

  // Numerical
  OrderMatters: boolean | null;
  I: string | null;
  II: string | null;
  III: string | null;
  IV: string | null;
}
