import { mcq } from "./mcq";
import { identify } from "./identify";
import { shortans } from "./shortans";

export function arms(rawQuestion: string, isMC: boolean, flags: number[], index: number): [string, string | null, string | null, string | null, string | null, "W" | "X" | "Y" | "Z" | null, string[] | null, string[] | null, boolean | null, string[] | null] {
  // handles
  // question
  // W, X, Y, Z, AnsWXYZ
  // Acc, DoNotAcc
  // OrderMatters, Choices
  if (isMC) { // MCQ branch
    return mcq(rawQuestion, flags, index);
  } else {
    if ((/Order the following|in the order|rank|Place the following|by increasing|by decreasing|arrange/i).test(rawQuestion)) {
      // Ordered Short Ans branch
      return identify(rawQuestion, flags, index, true);
    } else if ((/Identify all of the following|Identify all of|identify which of|Which of the following|the following|indicate which/i).test(rawQuestion)) {
      // Unordered Short Ans branch
      return identify(rawQuestion, flags, index, false);
    } else { // Short Ans branch
      return shortans(rawQuestion, flags, index);
    }
  }
}
