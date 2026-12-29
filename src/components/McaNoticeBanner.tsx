import { AlertTriangle } from 'lucide-react';

export function McaNoticeBanner() {
  return (
    <div className="rounded-2xl border border-amber-200/90 bg-amber-50/70 p-4 shadow-xs transition-colors duration-200 sm:p-5 dark:border-amber-500/30 dark:bg-amber-950/25">
      <div className="flex items-start gap-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400">
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-amber-950 dark:text-amber-200">
            Format Validation vs. MCA Record Verification
          </p>
          <p className="text-xs leading-relaxed text-amber-900/90 sm:text-sm dark:text-amber-200/80">
            This tool checks whether an identifier follows official 21-character CIN or 7-character LLPIN formatting rules and decodes embedded metadata.{' '}
            <strong className="font-semibold text-amber-950 dark:text-amber-100">
              A valid format does not confirm that a company or LLP actually exists, is active, or is registered with the Ministry of Corporate Affairs (MCA).
            </strong>{' '}
            All results show MCA Verification as <span className="font-semibold">Not Checked</span> until an official MCA registry lookup is connected.
          </p>
        </div>
      </div>
    </div>
  );
}
