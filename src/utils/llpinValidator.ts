import {
  DecodedLlpinInfo,
  ExtractionStatus,
  FormatStatus,
} from '../types/identifier';

export interface LlpinValidationResult {
  formatStatus: FormatStatus;
  extractionStatus: ExtractionStatus;
  decodedLlpin?: DecodedLlpinInfo;
  canonicalKey: string;
  errors: string[];
  warnings: string[];
}

const LLPIN_REGEX = /^([A-Z]{3})-?([0-9]{4})$/;

/**
 * Validates a normalized (trimmed, uppercased) LLPIN string.
 * Accepts both AAA-1234 and AAA1234, rejecting misplaced hyphens,
 * internal spaces, special characters, and 0000 numeric suffixes.
 */
export function validateLlpin(normalized: string): LlpinValidationResult {
  const match = LLPIN_REGEX.exec(normalized);

  if (!match) {
    return {
      formatStatus: 'invalid',
      extractionStatus: 'not applicable',
      canonicalKey: normalized,
      errors: [
        'LLPIN does not follow the expected format (expected 3 letters + optional hyphen + 4 digits, e.g., AAA-1234).',
      ],
      warnings: [],
    };
  }

  const [, prefix, number] = match;
  const canonicalFormat = `${prefix}-${number}`;

  if (number === '0000') {
    return {
      formatStatus: 'invalid',
      extractionStatus: 'not applicable',
      canonicalKey: canonicalFormat,
      errors: ['Invalid LLPIN numeric suffix: registration digits cannot be 0000.'],
      warnings: [],
    };
  }

  return {
    formatStatus: 'valid',
    extractionStatus: 'successfully decoded',
    canonicalKey: canonicalFormat,
    decodedLlpin: {
      prefix,
      number,
      canonicalFormat,
    },
    errors: [],
    warnings: [],
  };
}
