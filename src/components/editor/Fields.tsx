import { ReactNode } from "react";
import { LatexRender } from "./latex";
import { X } from "lucide-react";

export function TextOrLatex({ value, latex, onChange, rows = 1, placeholder }: {
  value: string;
  latex: boolean;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  if (latex) {
    return (
      <div>
        <LatexRender text={value} />
      </div>
    )
  }
  return (
    <textarea
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="[field-sizing:content] w-full rounded border p-2"
    />
  )
}

export function Segmented({ value, options, onChange }: {
  value: boolean;
  options: [boolean, string][];
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="inline-flex rounded-md bg-slate-100 p-0.5">
      {options.map(([v, text]) => (
        <button
          key={text}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`rounded px-3 py-1.5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-blue-600 ${
            value === v ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export function ListEditor({ title, items, latex, onChange }: {
  title: string;
  items: string[];
  latex: boolean;
  onChange: (items: string[]) => void;
}) {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-700">{title}</h3>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="rounded px-2 py-1 text-sm font-medium text-blue-700 hover:bg-blue-50"
        >
          Add
        </button>
      </div>
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="w-5 pt-2 text-right text-sm tabular-nums text-slate-500">{i + 1}</span>
          <TextOrLatex
            label={`${title} ${i + 1}`}
            value={item}
            latex={latex}
            rows={1}
            onChange={(v) => onChange(items.map((old, j) => (j === i ? v : old)))}
          />
          <button
            type="button"
            aria-label={`Remove ${title} ${i + 1}`}
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            className="rounded px-2 py-2 text-sm text-slate-500 hover:bg-red-50 hover:text-red-700"
          >
            <X />
          </button>
        </div>
      ))}
    </section>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  )
}

export const inputClass = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30";
