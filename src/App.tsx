import { useMemo, useState } from 'react';
import { FileSearch } from 'lucide-react';
import { Header } from './components/Header';
import { McaNoticeBanner } from './components/McaNoticeBanner';
import { InputPanel } from './components/InputPanel';
import { SummaryCards } from './components/SummaryCards';
import { ResultsToolbar } from './components/ResultsToolbar';
import { ResultsTable } from './components/ResultsTable';
import { Footer } from './components/Footer';
import { SAMPLE_INPUT_TEXT } from './data/mappings';
import { useTheme } from './hooks/useTheme';
import {
  BatchValidationOutput,
  FormatStatus,
  IdentifierType,
} from './types/identifier';
import { exportResultsToCsv, validateBatchInput } from './utils/validateBatch';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [rawInput, setRawInput] = useState('');
  const [batchOutput, setBatchOutput] = useState<BatchValidationOutput | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [inputError, setInputError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | IdentifierType>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | FormatStatus>('ALL');

  const runValidation = (textToValidate: string) => {
    if (!textToValidate.trim()) {
      setInputError('Please enter at least one CIN or LLPIN to validate.');
      setBatchOutput(null);
      return;
    }

    setInputError(null);
    setIsValidating(true);

    setTimeout(() => {
      const output = validateBatchInput(textToValidate);
      setBatchOutput(output);
      setIsValidating(false);
    }, 30);
  };

  const handleValidate = () => {
    runValidation(rawInput);
  };

  const handleLoadSample = () => {
    if (rawInput.length > 0) {
      setInputError('Your input already contains data. Clear the input before loading sample data.');
      return;
    }

    setRawInput(SAMPLE_INPUT_TEXT);
    setSearchQuery('');
    setTypeFilter('ALL');
    setStatusFilter('ALL');
    runValidation(SAMPLE_INPUT_TEXT);
  };

  const handleClear = () => {
    setRawInput('');
    setBatchOutput(null);
    setInputError(null);
    setSearchQuery('');
    setTypeFilter('ALL');
    setStatusFilter('ALL');
  };

  const filteredResults = useMemo(() => {
    if (!batchOutput) return [];
    const query = searchQuery.trim().toLowerCase();

    return batchOutput.results.filter((item) => {
      if (typeFilter !== 'ALL' && item.identifierType !== typeFilter) {
        return false;
      }
      if (statusFilter !== 'ALL' && item.formatStatus !== statusFilter) {
        return false;
      }
      if (!query) return true;

      const searchableParts = [
        item.canonicalKey,
        item.rawInput,
        item.identifierType,
        item.formatStatus,
        item.decodedCin?.stateName ?? '',
        item.decodedCin?.stateCode ?? '',
        item.decodedCin?.companyTypeLabel ?? '',
        item.decodedCin?.companyTypeCode ?? '',
        item.decodedCin?.nicCode ?? '',
        item.decodedCin?.nicDivisionLabel ?? '',
        ...item.errors,
        ...item.warnings,
      ];

      return searchableParts.some((part) => part.toLowerCase().includes(query));
    });
  }, [batchOutput, searchQuery, typeFilter, statusFilter]);

  const handleExportCsv = () => {
    if (filteredResults.length === 0) return;
    const csvContent = exportResultsToCsv(filteredResults);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'filesure-cin-llpin-results.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-indigo-50/40 via-slate-50 to-slate-100/60 text-slate-900 transition-colors duration-200 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <McaNoticeBanner />

        <InputPanel
          value={rawInput}
          onChange={(val) => {
            setRawInput(val);
            if (inputError) setInputError(null);
          }}
          onValidate={handleValidate}
          onClear={handleClear}
          onLoadSample={handleLoadSample}
          isValidating={isValidating}
          inputError={inputError}
        />

        {batchOutput ? (
          <div className="space-y-6">
            <SummaryCards summary={batchOutput.summary} />

            <ResultsToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              filteredCount={filteredResults.length}
              totalCount={batchOutput.results.length}
              onExportCsv={handleExportCsv}
            />

            <ResultsTable results={filteredResults} />
          </div>
        ) : (
          <section className="rounded-2xl border border-dashed border-indigo-200 bg-white p-10 text-center shadow-xs transition-colors duration-200 sm:p-12 dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-100 text-indigo-600 ring-1 ring-indigo-200/70 dark:from-blue-500/15 dark:to-purple-500/15 dark:text-blue-300 dark:ring-blue-500/30">
              <FileSearch className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              Ready to validate CINs and LLPINs
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
              Paste one or more 21-character CINs or 7-character LLPINs above and click{' '}
              <strong className="font-semibold text-slate-700 dark:text-slate-200">Validate</strong>, or use{' '}
              <strong className="font-semibold text-slate-700 dark:text-slate-200">Load Sample Data</strong> above to test with pre-configured examples.
            </p>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
