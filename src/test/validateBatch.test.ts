import { describe, expect, it } from 'vitest';
import { exportResultsToCsv, validateBatchInput } from '../utils/validateBatch';

describe('validateBatchInput & CSV export', () => {
  it('processes mixed batch, detects normalized duplicates, and never sets verified', () => {
    const input = [
      'L17110MH1973PLC019786',
      'U72900KA2020PTC999999', // fictional valid
      'AAA-1234',
      'aaa1234', // duplicate of AAA-1234
      '',
      'L17110MH1973PLC01978', // invalid CIN
      'ABCDE1234F', // invalid
    ].join('\n');

    const { results, summary } = validateBatchInput(input, 2026);

    expect(summary).toEqual({
      totalLinesProcessed: 6,
      skippedBlankLines: 1,
      validCins: 2,
      validLlpins: 2,
      invalidIdentifiers: 2,
      uncertainIdentifiers: 0,
      duplicateIdentifiers: 1,
    });

    expect(results.every((r) => r.mcaVerificationStatus === 'not checked')).toBe(true);
    expect(results[3].isDuplicate).toBe(true);
    expect(results[3].duplicateOfLine).toBe(3);

    const csv = exportResultsToCsv(results);
    expect(csv).toContain('L17110MH1973PLC019786');
    expect(csv).toContain('not checked');
    expect(csv).toContain('Duplicate of line 3');
  });

  it('handles 1,000 identifiers quickly', () => {
    const lines = Array.from({ length: 1000 }, (_, i) =>
      i % 2 === 0
        ? `U72900KA2020PTC${String(i + 1).padStart(6, '0')}`
        : `AAA-${String((i % 9998) + 1).padStart(4, '0')}`
    ).join('\n');

    const start = performance.now();
    const { summary } = validateBatchInput(lines, 2026);
    const elapsed = performance.now() - start;

    expect(summary.totalLinesProcessed).toBe(1000);
    expect(elapsed).toBeLessThan(250);
  });
});
