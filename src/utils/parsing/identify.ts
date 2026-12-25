export function identify(rawQuestion: string, flags: number[], index: number, orderMatters: boolean): [string, string | null, string | null, string | null, string | null, "W" | "X" | "Y" | "Z" | null, string[] | null, string[] | null, boolean | null, string[] | null] {
  if ((/4./i).test(rawQuestion)) { // option 1-4
    try {
      const splitter = rawQuestion.match(/^(.*?)1[.)](.*?)2[.)](.*?)3[.)](.*?)4[.)](.*?)\s*ANSWER:\s*(.*)$/is)?.slice(1) || [];

      const question = splitter[0].trim();
      const I = splitter[1].trim();
      const II = splitter[2].trim();
      const III = splitter[3].trim();
      const IV = splitter[4].trim();

      let ans = [];
      if (splitter[5]?.match(/All/ig) && !splitter[0]?.match(/Allen/ig)) {
        ans = ["1234"];
      } else if (splitter[5]?.match(/None/ig)) {
        ans = ["0"];
      } else {
        ans = [(rawQuestion?.match(/\d+/g) || ["0"]).join('') || ""];
      }
      return [question, null, null, null, null, null, ans, [], orderMatters, [I, II, III, IV]];
    } catch (err) { // option 1-3
      flags.push(404);
      console.error(`${err} on question ${index}`);
      return [rawQuestion, null, null, null, null, null, [], [], orderMatters, []];
    }
  } else {
    try {
      const splitter = rawQuestion.match(/^(.*?)1[.)](.*?)2[.)](.*?)3[.)](.*?)\s*ANSWER:\s*(.*)$/is)?.slice(1) || [];

      const question = splitter[0].trim();
      const I = splitter[1].trim();
      const II = splitter[2].trim();
      const III = splitter[3].trim();

      let ans = [];
      if (splitter[5]?.match(/All/ig) && !splitter[0]?.match(/Allen/ig)) {
        ans = ["123"];
      } else if (splitter[5]?.match(/None/ig)) {
        ans = ["0"];
      } else {
        ans = [(rawQuestion?.match(/\d+/g) || ["0"]).join('') || ""];
      }
      return [question, null, null, null, null, null, ans, [], orderMatters, [I, II, III]];
    } catch (err) { // option 1-3
      flags.push(404);
      console.error(`${err} on question ${index}`);
      return [rawQuestion, null, null, null, null, null, [], [], orderMatters, []];
    }
  }
}
