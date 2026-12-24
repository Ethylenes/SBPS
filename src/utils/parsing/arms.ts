export function arms(rawQuestion: string, isMC: boolean) {
  // handles
  // question
  // W, X, Y, Z
  // Acc, DoNoTAcc
  // OrderMatters, I, II, III, IV
  if (isMC) { // MCQ branch
    let temp = rawQuestion.split(/Answer:/i); // question text (with WXYZ) | Answer
    const lastChar = temp[temp.length - 1].trim().replace(/\s+/g, ' ');

    const AnsWXYZ = lastChar.startsWith("W)") ? "W" : lastChar.startsWith("X)") ? "X" : lastChar.startsWith("Y)") ? "Y" : lastChar.startsWith("Z)") ? "Z" : null;
    if (!AnsWXYZ) throw new Error("AnsWXYZ not identified");

    const temp2 = temp[0]; // question text + WXYZ options
    temp = temp2.split(/W\)|X\)|Y\)|Z\)/g); // Question Text, W, X, Y, Z

    const question = temp[0];
    const W = temp[1];
    const X = temp[2];
    const Y = temp[3];
    const Z = temp[4];
    // TODO add error handling to this

    return [question, W, X, Y, Z, null, null, null, null, null, null, null];
  } else {
    if ((/Order the following|in the order|rank|Place the following|by increasing|by decreasing|arrange/i).test(rawQuestion)) {
      // Ordered Short Ans branch
    } else if ((/Identify all of the following|Identify all of|identify which of|Which of the following|the following|indicate which/i).test(rawQuestion)) {
      // Unordered Short Ans branch
    } else { // Short Ans branch

    }
  }
}
