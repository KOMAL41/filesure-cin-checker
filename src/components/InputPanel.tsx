import { Play, Trash2, FileText, Loader2, AlertCircle } from 'lucide-react';

interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
  onValidate: () => void;
  onClear: () => void;
  onLoadSample: () => void;
  isValidating: boolean;
  inputError: string | null;
}

export function InputPanel({
  value,
  onChange,
  onValidate,
  onClear,
  onLoadSample,
  isValidating,
  inputError,
}: InputPanelProps) {
  const lineCount = value ? value.split(/\r?\n/).filter((l) => l.trim().length > 0).length : 0;

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-colors duration-200 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <label
            htmlFor="identifier-input"
            className="block text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100"
          >
            Paste CINs &amp; LLPINs (one per line)
          </label>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Leading/trailing spaces and lowercase letters are normalized automatically. Empty lines are skipped.
          </p>
        </div>
        <span className="inline-flex items-center self-start rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200/70 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30">
          {lineCount} non-empty {lineCount === 1 ? 'line' : 'lines'}
        </span>
      </div>

      <textarea
        id="identifier-input"
        rows={7}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          'L17110MH1973PLC019786\nU72900KA2020PTC999999\nAAA-1234\naab0042'
        }
        className="w-full rounded-xl border border-slate-300 bg-slate-50/60 p-3.5 font-mono text-sm leading-relaxed text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950 dark:focus:ring-blue-500/20"
      />

      {inputError && (
        <div
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 sm:text-sm dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{inputError}</span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onValidate}
          disabled={isValidating}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-indigo-700 hover:to-purple-700 hover:shadow focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:from-blue-600 dark:to-purple-600 dark:hover:from-blue-500 dark:hover:to-purple-500 dark:focus:ring-offset-slate-900"
        >
          {isValidating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          {isValidating ? 'Validating...' : 'Validate'}
        </button>

        <button
          type="button"
          onClick={onLoadSample}
          disabled={isValidating}
          className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 px-4 py-2.5 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100/80 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-60 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20 dark:focus:ring-offset-slate-900"
        >
          <FileText className="h-4 w-4 text-indigo-600 dark:text-blue-400" />
          Load Sample Data
        </button>

        <button
          type="button"
          onClick={onClear}
          disabled={isValidating || (!value && !inputError)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:bg-rose-950/40 dark:hover:text-rose-300 dark:focus:ring-offset-slate-900"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </button>
      </div>
    </section>
  );
}
