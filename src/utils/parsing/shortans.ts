export function shortans(rawQuestion: string, flags: number[], index: number): [string, string | null, string | null, string | null, string | null, "W" | "X" | "Y" | "Z" | null, string[] | null, string[] | null, boolean | null, string[] | null] {
  try {
    const splitter = rawQuestion.split(/ANSWER:/i);
    const question = splitter[0].trim();
    const ans = splitter[1].trim();

    if ((/Do Not Accept|Accept:/i).test(splitter[0])) {
      // maybe there's a way to handle parsing (do not) accepts?
      flags.push(0);
    }

    return [question, null, null, null, null, null, [ans], [], null, null];
  } catch (err) {
    console.error(`${err} on question ${index}`);
    flags.push(404);
    return [rawQuestion, null, null, null, null, null, [], [], null, null];
  }
}
