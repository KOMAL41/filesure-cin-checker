export interface ParsedInputLine {
  lineNumber: number;
  rawInput: string;
  normalizedInput: string;
}

export interface ParsedBatchResult {
  lines: ParsedInputLine[];
  skippedBlankLines: number;
}

const INVISIBLE_EDGE_CHARS = /^[\s\u200B\uFEFF\u00A0]+|[\s\u200B\uFEFF\u00A0]+$/g;

/**
 * Splits raw multi-line textarea input, trims edge whitespace and invisible
 * Unicode characters, uppercases, and skips blank lines while preserving
 * original 1-based line numbers.
 */
export function parseBulkInput(rawText: string): ParsedBatchResult {
  if (!rawText) {
    return { lines: [], skippedBlankLines: 0 };
  }

  const rawLines = rawText.split(/\r?\n/);
  const lines: ParsedInputLine[] = [];
  let skippedBlankLines = 0;

  rawLines.forEach((rawLine, index) => {
    const trimmed = rawLine.replace(INVISIBLE_EDGE_CHARS, '');
    if (!trimmed) {
      skippedBlankLines += 1;
      return;
    }

    lines.push({
      lineNumber: index + 1,
      rawInput: rawLine,
      normalizedInput: trimmed.toUpperCase(),
    });
  });

  return { lines, skippedBlankLines };
}
