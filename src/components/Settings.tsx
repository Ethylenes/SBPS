import { useContext, type ChangeEvent } from 'react';
import { type Settings } from "../hooks/useSettings";
import { SettingsContext } from '../utils/context';

type Section = {
  title: string;
  fields: { name: keyof Settings; label: string }[];
};

const SECTION_KEYBINDS: Section = {
  title: "Keybinds",
  fields: [
    { name: "nextQuestion", label: "Next question" },
    { name: "prevQuestion", label: "Previous question" },
    { name: "clearQuestion", label: "Clear question" },
    { name: "exitInputRef", label: "Exit input" },
    { name: "toggleLatex", label: "Toggle LaTeX" },
    { name: "removalMatches", label: "Remove" },
  ],
}

const SECTION_API: Section = {
  title: "API Settings",
  fields: [
    { name: "apiURL", label: "API URL" },
    { name: "apiKey", label: "API key" },
  ],
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};


function Field({ label, value, onChange }: FieldProps) {
  return (
    <label className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="shrink-0 text-sm font-medium text-gray-700">{label}</span>
      <input
        type={label==="API key" ? "password" : "text"}
        value={value}
        onChange={onChange}
        className={"w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:w-72"}
      />
    </label>
  )
}

export function Settings() {
  const { settings, setSettings } = useContext(SettingsContext);

  const handleChange = (key: keyof Settings, value: string) => {
    setSettings((prev) => ({
      ...prev, [key]: value
    }))
  };

  return (
    <form className="mx-auto max-w-md space-y-6">
      <fieldset key="keybinds"
        className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4"
      >
        {SECTION_KEYBINDS.fields.map(({ name, label }) => (
          <Field
            key={name}
            label={label}
            value={settings[name] ?? ""}
            onChange={(e) => handleChange(name, e.target.value)}
          />
        ))}
        <br />
        {SECTION_API.fields.map(({ name, label }) => (
          <Field
            key={name}
            label={label}
            value={settings[name] ?? ""}
            onChange={(e) => handleChange(name, e.target.value)}
          />
        ))}
      </fieldset>
    </form>
  )
}
