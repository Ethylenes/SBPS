import { useStickyState } from "./useStickyState";

export type Settings = {
  nextQuestion: string;
  prevQuestion: string;
  clearQuestion: string;
  exitInputRef: string;
  toggleLatex: string;

  removalMatches: string;
  apiURL: string;
  apiKey: string;
  // toggle MCQ vs Short Ans
  // toggle Ordered, Unordered
  //
}

export const DEFAULT_SETTINGS: Settings = {
  nextQuestion: "l",
  prevQuestion: "h",
  clearQuestion: "c",
  exitInputRef: "CapsLock",
  toggleLatex: "q",
  removalMatches: "",
  apiURL: "",
  apiKey: "",
}

export function useSettings() {
  const [settings, setSettings] = useStickyState(DEFAULT_SETTINGS, 'persisted-settings');

  return {
    settings,
    setSettings
  }
}
