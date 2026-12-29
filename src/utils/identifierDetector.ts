import { IdentifierType } from '../types/identifier';

const EXACT_LLPIN_REGEX = /^[A-Z]{3}-?[0-9]{4}$/;
const NEAR_LLPIN_REGEX = /^[A-Z]{2,4}[-_\s/]?[A-Z]{0,2}[-_\s/]?[0-9]{3,5}$/;
const HAS_LETTERS_AND_DIGITS = /^(?=.*[A-Z])(?=.*[0-9])/;

/**
 * Determines whether a normalized string is intended to be a CIN, an LLPIN,
 * or an unrecognized identifier, preventing malformed CINs from being
 * misclassified as LLPINs and vice versa.
 */
export function detectIdentifierType(normalized: string): IdentifierType {
  if (EXACT_LLPIN_REGEX.test(normalized)) {
    return 'LLPIN';
  }

  const len = normalized.length;

  // Near-CIN: exact length 21, or 15-25 chars with mixed alphanumeric (or L/U prefix + digits)
  if (len === 21) {
    return 'CIN';
  }
  if (len >= 15 && len <= 25 && HAS_LETTERS_AND_DIGITS.test(normalized)) {
    return 'CIN';
  }

  // Near-LLPIN: 6-10 chars starting with letters and containing digits/separators
  if (
    len >= 6 &&
    len <= 10 &&
    NEAR_LLPIN_REGEX.test(normalized) &&
    /^[A-Z]/.test(normalized) &&
    /[0-9]/.test(normalized)
  ) {
    return 'LLPIN';
  }

  return 'INVALID';
}
