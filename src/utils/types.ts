export type SubjectCode = "B" | "P" | "M" | "E" | "ES" | "C";

export type RoundData = {
  source: string, // ie. SSB
  year: number,
  round: number,
  isRR: boolean,  // RR or DE
  isHigh: boolean,// HS or MS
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
  Choices: string[] | null;
}

export interface ExportJsonType {
  metadata: {
    Source: string;
    Year: number;
    Round: number;
    isHigh: boolean;
    isRR: boolean;
  };
  questions: {
    Index: number | null;
    Flags: number[];
    Subjectcode: SubjectCode | null;
    isTossup: boolean;
    isMC: boolean;
    Question: string;
    ImageURL: string | null;
    W: string | null;
    X: string | null;
    Y: string | null;
    Z: string | null;
    AnsWXYZ: "W" | "X" | "Y" | "Z" | null;
    Acc: string[] | null;
    DoNotAcc: string[] | null;
    OrderMatters: boolean | null;
    Choices: string[] | null;
  }[];
}
