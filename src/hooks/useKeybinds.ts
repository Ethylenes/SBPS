import { useEffect } from "react";
import type { Settings } from "./useSettings";

type KeybindHandlers = Partial<Record<Exclude<keyof Settings, "exitInputRef">, () => void>>;

// <input> types that you don't type into
const NON_TEXT_INPUTS = ["button", "checkbox", "radio", "range", "submit", "reset", "file", "color"];

function isTypingTarget(el: EventTarget | null): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  if (el instanceof HTMLInputElement) return !NON_TEXT_INPUTS.includes(el.type);
  return el.isContentEditable || el.matches("textarea, select");
}

function matches(e: KeyboardEvent, binding: string) {
  return binding.length === 1
    ? e.key.toLowerCase() === binding.toLowerCase()
    : e.key === binding;
}

export function useKeybinds(settings: Settings, handlers: KeybindHandlers) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // ignore settings drawer and IME composition alone
      if (e.isComposing || document.querySelector("dialog[open]")) return;

      if (isTypingTarget(e.target)) {
        if (matches(e, settings.exitInputRef)) {
          e.preventDefault();
          e.target.blur();
        }
        return;
      }

      //ignore browser shortcuts like Ctrl+R or Cmd+F
      const isModifier = ["Control", "Meta", "Alt"].includes(e.key);
      if (!isModifier && (e.ctrlKey || e.metaKey || e.altKey)) return;

      for (const action of Object.keys(handlers) as (keyof KeybindHandlers)[]) {
        if (matches(e, settings[action])) {
          e.preventDefault();
          handlers[action]?.();
          return;
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });
}
