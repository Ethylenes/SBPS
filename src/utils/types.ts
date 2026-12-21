export type SubjectCode = "B" | "P" | "M" | "E" | "ESS" | "C";

export type Question = {
  // SBPS only
  flags: number[], // figure out flag codes later

  source: string,
  subjectcode: SubjectCode,
  round: number,
  year: number,
  isTossup: boolean,
  isRR: boolean,
  isHigh: boolean,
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
