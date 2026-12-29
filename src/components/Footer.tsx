import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200/90 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-indigo-600 to-purple-600 text-white dark:from-blue-600 dark:to-purple-600">
            <ShieldCheck className="h-3.5 w-3.5" />
          </div>
          <span className="font-semibold text-slate-800 dark:text-slate-200">FileSure</span>
          <span>•</span>
          <span>CIN (21-char) &amp; LLPIN (7-char) Format Validator</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400">
          Client-side structural &amp; semantic validation only. Not affiliated with MCA; live registry lookup not connected.
        </p>
      </div>
    </footer>
  );
}
