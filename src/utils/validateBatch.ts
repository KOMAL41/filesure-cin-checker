import {
  BatchValidationOutput,
  ValidationResult,
} from '../types/identifier';
import { validateCin } from './cinValidator';
import { detectIdentifierType } from './identifierDetector';
import { parseBulkInput } from './inputParser';
import { validateLlpin } from './llpinValidator';

/**
 * Processes a raw multi-line string of CINs and LLPINs into structured
 * validation results and summary counts.
 */
export function validateBatchInput(
  rawText: string,
  currentYear: number = new Date().getFullYear()
): BatchValidationOutput {
  const { lines, skippedBlankLines } = parseBulkInput(rawText);
  const seenKeys = new Map<string, number>();

  let validCins = 0;
  let validLlpins = 0;
  let invalidIdentifiers = 0;
  let uncertainIdentifiers = 0;
  let duplicateIdentifiers = 0;

  const results: ValidationResult[] = lines.map((line) => {
    const identifierType = detectIdentifierType(line.normalizedInput);

    if (identifierType === 'CIN') {
      const cinRes = validateCin(line.normalizedInput, currentYear);
      const canonicalKey = line.normalizedInput;
      const firstLine = seenKeys.get(canonicalKey);
      const isDuplicate = firstLine !== undefined;

      if (!isDuplicate) {
        seenKeys.set(canonicalKey, line.lineNumber);
      } else {
        duplicateIdentifiers += 1;
      }

      if (cinRes.formatStatus === 'valid') validCins += 1;
      else if (cinRes.formatStatus === 'uncertain') uncertainIdentifiers += 1;
      else invalidIdentifiers += 1;

      const warnings = isDuplicate
        ? [...cinRes.warnings, `Duplicate identifier (already entered on line ${firstLine}).`]
        : cinRes.warnings;

      return {
        id: `line-${line.lineNumber}`,
        lineNumber: line.lineNumber,
        rawInput: line.rawInput,
        normalizedInput: line.normalizedInput,
        canonicalKey,
        identifierType,
        formatStatus: cinRes.formatStatus,
        extractionStatus: cinRes.extractionStatus,
        mcaVerificationStatus: 'not checked',
        isDuplicate,
        duplicateOfLine: firstLine,
        decodedCin: cinRes.decodedCin,
        errors: cinRes.errors,
        warnings,
      };
    }

    if (identifierType === 'LLPIN') {
      const llpinRes = validateLlpin(line.normalizedInput);
      const canonicalKey = llpinRes.canonicalKey;
      const firstLine = seenKeys.get(canonicalKey);
      const isDuplicate = firstLine !== undefined;

      if (!isDuplicate) {
        seenKeys.set(canonicalKey, line.lineNumber);
      } else {
        duplicateIdentifiers += 1;
      }

      if (llpinRes.formatStatus === 'valid') validLlpins += 1;
      else invalidIdentifiers += 1;

      const warnings = isDuplicate
        ? [...llpinRes.warnings, `Duplicate identifier (already entered on line ${firstLine}).`]
        : llpinRes.warnings;

      return {
        id: `line-${line.lineNumber}`,
        lineNumber: line.lineNumber,
        rawInput: line.rawInput,
        normalizedInput: line.normalizedInput,
        canonicalKey,
        identifierType,
        formatStatus: llpinRes.formatStatus,
        extractionStatus: llpinRes.extractionStatus,
        mcaVerificationStatus: 'not checked',
        isDuplicate,
        duplicateOfLine: firstLine,
        decodedLlpin: llpinRes.decodedLlpin,
        errors: llpinRes.errors,
        warnings,
      };
    }

    // INVALID / unrecognized identifier
    const canonicalKey = line.normalizedInput;
    const firstLine = seenKeys.get(canonicalKey);
    const isDuplicate = firstLine !== undefined;
    if (!isDuplicate) {
      seenKeys.set(canonicalKey, line.lineNumber);
    } else {
      duplicateIdentifiers += 1;
    }

    invalidIdentifiers += 1;

    return {
      id: `line-${line.lineNumber}`,
      lineNumber: line.lineNumber,
      rawInput: line.rawInput,
      normalizedInput: line.normalizedInput,
      canonicalKey,
      identifierType: 'INVALID',
      formatStatus: 'invalid',
      extractionStatus: 'not applicable',
      mcaVerificationStatus: 'not checked',
      isDuplicate,
      duplicateOfLine: firstLine,
      errors: ['Unrecognized identifier format. Expected a 21-character CIN or a 7-character LLPIN (e.g., AAA-1234).'],
      warnings: isDuplicate
        ? [`Duplicate identifier (already entered on line ${firstLine}).`]
        : [],
    };
  });

  return {
    results,
    summary: {
      totalLinesProcessed: lines.length,
      skippedBlankLines,
      validCins,
      validLlpins,
      invalidIdentifiers,
      uncertainIdentifiers,
      duplicateIdentifiers,
    },
  };
}

function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/**
 * Converts validation results into a downloadable CSV string.
 */
export function exportResultsToCsv(results: ValidationResult[]): string {
  const headers = [
    'Line',
    'Raw Input',
    'Normalized Identifier',
    'Detected Type',
    'Format Status',
    'Extraction Status',
    'MCA Verification',
    'Duplicate',
    'Listing Status',
    'Industry / NIC Code',
    'State / RoC',
    'Incorporation Year',
    'Company Classification',
    'Registration Number',
    'Errors',
    'Warnings',
  ];

  const rows = results.map((r) => [
    String(r.lineNumber),
    r.rawInput.trim(),
    r.canonicalKey,
    r.identifierType,
    r.formatStatus,
    r.extractionStatus,
    r.mcaVerificationStatus,
    r.isDuplicate ? `Duplicate of line ${r.duplicateOfLine}` : 'No',
    r.decodedCin ? `${r.decodedCin.listingStatusLabel} (${r.decodedCin.listingStatusCode})` : '',
    r.decodedCin
      ? r.decodedCin.nicDivisionLabel
        ? `${r.decodedCin.nicCode} - ${r.decodedCin.nicDivisionLabel}`
        : r.decodedCin.nicCode
      : '',
    r.decodedCin
      ? r.decodedCin.stateName
        ? `${r.decodedCin.stateName} (${r.decodedCin.stateCode})`
        : r.decodedCin.stateCode
      : '',
    r.decodedCin ? String(r.decodedCin.incorporationYear) : '',
    r.decodedCin
      ? r.decodedCin.companyTypeLabel
        ? `${r.decodedCin.companyTypeLabel} (${r.decodedCin.companyTypeCode})`
        : r.decodedCin.companyTypeCode
      : r.decodedLlpin
        ? 'Limited Liability Partnership (LLP)'
        : '',
    r.decodedCin
      ? r.decodedCin.registrationNumber
      : r.decodedLlpin
        ? r.decodedLlpin.number
        : '',
    r.errors.join(' | '),
    r.warnings.join(' | '),
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');
}
