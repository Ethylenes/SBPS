import { useContext } from 'react';
import { SettingsContext } from "../utils/context";
import { type Settings, DEFAULT_SETTINGS } from "../hooks/useSettings";


export default function Settings() {
  const { settings, setSettings } = useContext(SettingsContext);

  const handleChange = (key: keyof Settings, value: string) => {
    setSettings((prev) => ({
      ...prev, [key]: value
    }))
  };

  return (
    <div>
       <h2>Settings</h2>

       <form>
         <fieldset>
           <legend>Keybinds</legend>

           <label>
             Next Question:
             <input
               type="text"
               value={settings.nextQuestion}
               onChange={(e) =>
                 handleChange("nextQuestion", e.target.value)
               }
             />
           </label>

           <br />

           <label>
             Previous Question:
             <input
               type="text"
               value={settings.prevQuestion}
               onChange={(e) =>
                 handleChange("prevQuestion", e.target.value)
               }
             />
           </label>

           <br />

           <label>
             Clear Question:
             <input
               type="text"
               value={settings.clearQuestion}
               onChange={(e) =>
                 handleChange("clearQuestion", e.target.value)
               }
             />
           </label>

           <br />

           <label>
             Exit Input:
             <input
               type="text"
               value={settings.exitInputRef}
               onChange={(e) =>
                 handleChange("exitInputRef", e.target.value)
               }
             />
           </label>

           <br />

           <label>
             Toggle LaTeX:
             <input
               type="text"
               value={settings.toggleLatex}
               onChange={(e) =>
                 handleChange("toggleLatex", e.target.value)
               }
             />
           </label>
         </fieldset>

         <fieldset>
           <legend>API Settings</legend>

           <label>
             API URL:
             <input
               type="text"
               value={settings.apiURL}
               onChange={(e) =>
                 handleChange("apiURL", e.target.value)
               }
             />
           </label>

           <br />

           <label>
             API Key:
             <input
               type="password"
               value={settings.apiKey}
               onChange={(e) =>
                 handleChange("apiKey", e.target.value)
               }
             />
           </label>
         </fieldset>
       </form>
     </div>
  )
}
