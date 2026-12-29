import { Layers, Building2, Briefcase, XCircle } from 'lucide-react';
import { BatchValidationSummary } from '../types/identifier';

interface SummaryCardsProps {
  summary: BatchValidationSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      label: 'Total Identifiers',
      value: summary.totalLinesProcessed,
      subtext:
        [
          summary.duplicateIdentifiers > 0 ? `${summary.duplicateIdentifiers} duplicate` : null,
          summary.skippedBlankLines > 0 ? `${summary.skippedBlankLines} blank skipped` : null,
        ]
          .filter(Boolean)
          .join(' • ') || 'Processed lines',
      icon: Layers,
      iconClasses:
        'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200/70 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30',
      borderClasses:
        'border-slate-200/90 hover:border-indigo-300 dark:border-slate-800 dark:hover:border-blue-500/50',
      topBar: 'bg-indigo-600 dark:bg-blue-500',
    },
    {
      label: 'Valid CINs',
      value: summary.validCins,
      subtext:
        summary.uncertainIdentifiers > 0
          ? `+ ${summary.uncertainIdentifiers} uncertain`
          : '21-character format valid',
      icon: Building2,
      iconClasses:
        'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/30',
      borderClasses:
        'border-slate-200/90 hover:border-emerald-300 dark:border-slate-800 dark:hover:border-emerald-500/50',
      topBar: 'bg-emerald-500',
    },
    {
      label: 'Valid LLPINs',
      value: summary.validLlpins,
      subtext: '7-character format valid',
      icon: Briefcase,
      iconClasses:
        'bg-purple-50 text-purple-600 ring-1 ring-purple-200/70 dark:bg-purple-500/15 dark:text-purple-300 dark:ring-purple-500/30',
      borderClasses:
        'border-slate-200/90 hover:border-purple-300 dark:border-slate-800 dark:hover:border-purple-500/50',
      topBar: 'bg-purple-600 dark:bg-purple-500',
    },
    {
      label: 'Invalid Identifiers',
      value: summary.invalidIdentifiers,
      subtext: 'Failed structural or semantic rules',
      icon: XCircle,
      iconClasses:
        'bg-rose-50 text-rose-600 ring-1 ring-rose-200/70 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-500/30',
      borderClasses:
        'border-slate-200/90 hover:border-rose-300 dark:border-slate-800 dark:hover:border-rose-500/50',
      topBar: 'bg-rose-500',
    },
  ];

  return (
    <section
      aria-label="Validation Summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`relative overflow-hidden rounded-2xl border ${card.borderClasses} bg-white p-5 shadow-xs transition-all duration-150 hover:shadow-md dark:bg-slate-900`}
          >
            <div className={`absolute inset-x-0 top-0 h-1 ${card.topBar}`} />
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {card.label}
              </span>
              <div className={`rounded-xl p-2.5 ${card.iconClasses}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
              {card.value}
            </p>
            <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              {card.subtext}
            </p>
          </div>
        );
      })}
    </section>
  );
}
