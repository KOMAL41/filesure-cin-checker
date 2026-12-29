import { Search, Download } from 'lucide-react';
import { FormatStatus, IdentifierType } from '../types/identifier';

interface ResultsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  typeFilter: 'ALL' | IdentifierType;
  onTypeFilterChange: (value: 'ALL' | IdentifierType) => void;
  statusFilter: 'ALL' | FormatStatus;
  onStatusFilterChange: (value: 'ALL' | FormatStatus) => void;
  filteredCount: number;
  totalCount: number;
  onExportCsv: () => void;
}

export function ResultsToolbar({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
  filteredCount,
  totalCount,
  onExportCsv,
}: ResultsToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-colors duration-200 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            aria-label="Search results"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ID, state, company type, or error..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-2 pr-3.5 pl-10 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950 dark:focus:ring-blue-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter by identifier type"
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value as 'ALL' | IdentifierType)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-300 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500/50 dark:focus:border-blue-500"
          >
            <option value="ALL">All Types</option>
            <option value="CIN">CIN</option>
            <option value="LLPIN">LLPIN</option>
            <option value="INVALID">Unrecognized</option>
          </select>

          <select
            aria-label="Filter by format status"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as 'ALL' | FormatStatus)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-300 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500/50 dark:focus:border-blue-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="valid">Valid</option>
            <option value="uncertain">Uncertain</option>
            <option value="invalid">Invalid</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 lg:justify-end lg:border-t-0 lg:pt-0 dark:border-slate-800">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Showing <strong className="font-semibold text-slate-700 dark:text-slate-200">{filteredCount}</strong> of{' '}
          <strong className="font-semibold text-slate-700 dark:text-slate-200">{totalCount}</strong>
        </span>

        <button
          type="button"
          onClick={onExportCsv}
          disabled={filteredCount === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>
    </div>
  );
}
