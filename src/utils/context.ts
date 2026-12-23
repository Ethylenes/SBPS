import { createContext, Dispatch, SetStateAction } from "react";
import { DEFAULT_SETTINGS, type Settings } from "../hooks/useSettings";

interface SettingsContextType {
  settings: Settings;
  setSettings: Dispatch<SetStateAction<Settings>>;
}

export const SettingsContext = createContext<SettingsContextType>({settings: DEFAULT_SETTINGS, setSettings: () => console.log('bruh')});
