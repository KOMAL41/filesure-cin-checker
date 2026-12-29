import { describe, expect, it } from 'vitest';
import { validateLlpin } from '../utils/llpinValidator';

describe('validateLlpin', () => {
  it('accepts standard LLPIN with and without hyphen and normalizes format', () => {
    const withHyphen = validateLlpin('AAA-1234');
    expect(withHyphen.formatStatus).toBe('valid');
    expect(withHyphen.canonicalKey).toBe('AAA-1234');
    expect(withHyphen.decodedLlpin).toEqual({
      prefix: 'AAA',
      number: '1234',
      canonicalFormat: 'AAA-1234',
    });

    const withoutHyphen = validateLlpin('AAB0042');
    expect(withoutHyphen.formatStatus).toBe('valid');
    expect(withoutHyphen.canonicalKey).toBe('AAB-0042');
  });

  it('rejects 0000 numeric suffix', () => {
    const res = validateLlpin('AAA-0000');
    expect(res.formatStatus).toBe('invalid');
    expect(res.errors[0]).toContain('cannot be 0000');
  });

  it.each(['AA-A1234', 'AAA--1234', 'AAA_1234', 'AAA 1234', 'AA1234', 'AAA12345'])(
    'rejects invalid LLPIN format: %s',
    (input) => {
      const res = validateLlpin(input);
      expect(res.formatStatus).toBe('invalid');
      expect(res.extractionStatus).toBe('not applicable');
    }
  );
});
