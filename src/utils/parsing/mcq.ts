export function mcq(rawQuestion: string, flags: number[], index: number): [string, string | null, string | null, string | null, string | null, "W" | "X" | "Y" | "Z" | null, string[] | null, string[] | null, boolean | null, string[] | null] {
  try {
    let temp = rawQuestion.split(/Answer:/i); // question text (with WXYZ) | Answer
    if(temp.length !== 2) throw new Error
    const lastChar = temp[temp.length - 1].trim().replace(/\s+/g, ' ');

    const AnsWXYZ = lastChar.startsWith("W)") ? "W" : lastChar.startsWith("X)") ? "X" : lastChar.startsWith("Y)") ? "Y" : lastChar.startsWith("Z)") ? "Z" : null;
    if (!AnsWXYZ) throw new Error("AnsWXYZ not identified");

    const temp2 = temp[0]; // question text + WXYZ options
    temp = temp2.split(/W\)|X\)|Y\)|Z\)/g); // Question Text, W, X, Y, Z

    const question = temp[0].trim();
    const W = temp[1].trim();
    const X = temp[2].trim();
    const Y = temp[3].trim();
    const Z = temp[4].trim();

    return [question, W, X, Y, Z, AnsWXYZ, null, null, null, null];
  } catch (err) {
    console.error(`${err} on question ${index}`);
    flags.push(404);
    return [rawQuestion, "", "", "", "", null, null, null, null, null]
  }

}
