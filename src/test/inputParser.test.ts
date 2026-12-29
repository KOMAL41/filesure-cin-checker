import { describe, expect, it } from 'vitest';
import { parseBulkInput } from '../utils/inputParser';

describe('parseBulkInput', () => {
  it('handles empty input', () => {
    expect(parseBulkInput('')).toEqual({ lines: [], skippedBlankLines: 0 });
  });

  it('trims spaces, removes invisible chars, uppercases, and skips blank lines', () => {
    const raw = '  l17110mh1973plc019786  \r\n\n\u200B  aaa-1234 \u00A0\n   \n';
    const result = parseBulkInput(raw);

    expect(result.skippedBlankLines).toBe(3);
    expect(result.lines).toEqual([
      {
        lineNumber: 1,
        rawInput: '  l17110mh1973plc019786  ',
        normalizedInput: 'L17110MH1973PLC019786',
      },
      {
        lineNumber: 3,
        rawInput: '\u200B  aaa-1234 \u00A0',
        normalizedInput: 'AAA-1234',
      },
    ]);
  });
});
