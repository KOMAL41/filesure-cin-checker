import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Copy,
  AlertTriangle,
} from 'lucide-react';
import { ValidationResult } from '../types/identifier';

interface ResultsTableProps {
  results: ValidationResult[];
}

const PAGE_SIZE = 50;

function FormatBadge({ status }: { status: ValidationResult['formatStatus'] }) {
  if (status === 'valid') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/30">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Valid
      </span>
    );
  }
  if (status === 'uncertain') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
        <HelpCircle className="h-3.5 w-3.5" />
        Uncertain
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 ring-1 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-500/30">
      <XCircle className="h-3.5 w-3.5" />
      Invalid
    </span>
  );
}

function TypeBadge({ type }: { type: ValidationResult['identifierType'] }) {
  const styles =
    type === 'CIN'
      ? 'bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30'
      : type === 'LLPIN'
        ? 'bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:ring-purple-500/30'
        : 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700';

  return (
    <span className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ${styles}`}>
      {type}
    </span>
  );
}

export function ResultsTable({ results }: ResultsTableProps) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageItems = results.slice(startIndex, startIndex + PAGE_SIZE);

  if (results.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center transition-colors duration-200 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          No matching results found
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Try clearing your search query or adjusting the type and status filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
        <div className="hidden items-center justify-between border-b border-slate-200 bg-slate-50/80 px-5 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase sm:flex dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <span>Identifier &amp; Decoded Corporate Metadata</span>
          <span>Status &amp; MCA Verification</span>
        </div>

        <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
          {pageItems.map((item) => (
            <article
              key={item.id}
              className="p-4 transition-colors duration-150 hover:bg-indigo-50/25 sm:p-5 dark:hover:bg-slate-800/50"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                {/* Left: Line # + Identifier + Badges */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      Line {item.lineNumber}
                    </span>
                    <span className="break-all font-mono text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                      {item.canonicalKey}
                    </span>
                    <TypeBadge type={item.identifierType} />
                    <FormatBadge status={item.formatStatus} />
                    {item.isDuplicate && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 ring-1 ring-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:ring-purple-500/30">
                        <Copy className="h-3 w-3" />
                        Duplicate (Line {item.duplicateOfLine})
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Extraction & MCA Verification */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 sm:justify-end dark:text-slate-400">
                  <span>
                    Extraction:{' '}
                    <strong className="font-semibold text-slate-700 dark:text-slate-200">
                      {item.extractionStatus}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
                    MCA: {item.mcaVerificationStatus === 'not checked' ? 'Not Checked' : 'Verified'}
                  </span>
                </div>
              </div>

              {/* Decoded CIN Details */}
              {item.decodedCin && (
                <div className="mt-3.5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs sm:grid-cols-3 lg:grid-cols-6 dark:border-slate-800 dark:bg-slate-950/60">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Listing Status
                    </span>
                    <span className="mt-0.5 block font-semibold text-slate-900 dark:text-slate-100">
                      {item.decodedCin.listingStatusLabel} ({item.decodedCin.listingStatusCode})
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Company Type
                    </span>
                    <span className="mt-0.5 block font-semibold text-slate-900 dark:text-slate-100">
                      {item.decodedCin.companyTypeLabel ?? 'Unknown'} ({item.decodedCin.companyTypeCode})
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      State / RoC
                    </span>
                    <span className="mt-0.5 block font-semibold text-slate-900 dark:text-slate-100">
                      {item.decodedCin.stateName ?? 'Unrecognized'} ({item.decodedCin.stateCode})
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Incorporation Year
                    </span>
                    <span className="mt-0.5 block font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {item.decodedCin.incorporationYear}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Industry / NIC Code
                    </span>
                    <span className="mt-0.5 block font-semibold text-slate-900 dark:text-slate-100">
                      {item.decodedCin.nicCode}
                      {item.decodedCin.nicDivisionLabel
                        ? ` — ${item.decodedCin.nicDivisionLabel}`
                        : ''}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Reg. Number
                    </span>
                    <span className="mt-0.5 block font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {item.decodedCin.registrationNumber}
                    </span>
                  </div>
                </div>
              )}

              {/* Decoded LLPIN Details */}
              {item.decodedLlpin && (
                <div className="mt-3.5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Entity Type
                    </span>
                    <span className="mt-0.5 block font-semibold text-slate-900 dark:text-slate-100">
                      Limited Liability Partnership (LLP)
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Alphabetic Prefix
                    </span>
                    <span className="mt-0.5 block font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {item.decodedLlpin.prefix}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Registration Digits
                    </span>
                    <span className="mt-0.5 block font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {item.decodedLlpin.number}
                    </span>
                  </div>
                </div>
              )}

              {/* Errors & Warnings */}
              {(item.errors.length > 0 || item.warnings.length > 0) && (
                <div className="mt-3 space-y-1.5">
                  {item.errors.map((err, idx) => (
                    <div
                      key={`err-${idx}`}
                      className="flex items-start gap-2 rounded-lg border border-rose-200/70 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300"
                    >
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                      <span>{err}</span>
                    </div>
                  ))}
                  {item.warnings.map((warn, idx) => (
                    <div
                      key={`warn-${idx}`}
                      className="flex items-start gap-2 rounded-lg border border-amber-200/70 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300"
                    >
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>{warn}</span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span>
            Page <strong>{safePage}</strong> of <strong>{totalPages}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
