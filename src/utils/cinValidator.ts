import {
  ACTIVE_STATE_CODES,
  COMPANY_TYPE_CODES,
  HISTORICAL_STATE_CODES,
  LISTING_STATUS_CODES,
  NIC_DIVISION_LABELS,
} from '../data/mappings';
import {
  DecodedCinInfo,
  ExtractionStatus,
  FormatStatus,
} from '../types/identifier';

export interface CinValidationResult {
  formatStatus: FormatStatus;
  extractionStatus: ExtractionStatus;
  decodedCin?: DecodedCinInfo;
  errors: string[];
  warnings: string[];
}

const MIN_INCORPORATION_YEAR = 1850;

/**
 * Validates a normalized (trimmed, uppercased) CIN string.
 * Separates structural checks from semantic lookup checks and collects
 * all positional errors when length is 21.
 */
export function validateCin(
  normalized: string,
  currentYear: number = new Date().getFullYear()
): CinValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (/\s/.test(normalized)) {
    errors.push('CIN cannot contain internal spaces.');
  }

  if (/[^A-Z0-9\s]/.test(normalized)) {
    errors.push('CIN must contain only letters and numbers (no hyphens or special characters).');
  }

  if (normalized.length !== 21) {
    errors.push(`CIN must contain exactly 21 characters (found ${normalized.length}).`);
    return {
      formatStatus: 'invalid',
      extractionStatus: 'not applicable',
      errors,
      warnings,
    };
  }

  if (errors.length > 0) {
    return {
      formatStatus: 'invalid',
      extractionStatus: 'not applicable',
      errors,
      warnings,
    };
  }

  const listingStatusCode = normalized.slice(0, 1);
  const nicCode = normalized.slice(1, 6);
  const stateCode = normalized.slice(6, 8);
  const yearStr = normalized.slice(8, 12);
  const companyTypeCode = normalized.slice(12, 15);
  const registrationNumber = normalized.slice(15, 21);

  // 1. Listing Status (Position 1)
  const listingStatusLabel = LISTING_STATUS_CODES[listingStatusCode];
  if (!listingStatusLabel) {
    errors.push("Invalid listing status: position 1 must be 'L' (Listed) or 'U' (Unlisted).");
  }

  // 2. NIC / Industry Code (Positions 2-6)
  let nicDivisionLabel: string | undefined;
  if (!/^[0-9]{5}$/.test(nicCode) || nicCode === '00000') {
    errors.push('Invalid NIC code: positions 2–6 must be 5 digits and cannot be 00000.');
  } else {
    const division = nicCode.slice(0, 2);
    nicDivisionLabel = NIC_DIVISION_LABELS[division];
    if (!nicDivisionLabel) {
      warnings.push(
        `NIC code '${nicCode}' (division '${division}') was not found in the local NIC-2008 division reference.`
      );
    }
  }

  // 3. State / RoC Code (Positions 7-8)
  let stateName: string | undefined;
  let isHistoricalState = false;
  let hasUnknownState = false;
  if (!/^[A-Z]{2}$/.test(stateCode)) {
    errors.push('Invalid state code: positions 7–8 must be 2 letters.');
  } else if (ACTIVE_STATE_CODES[stateCode]) {
    stateName = ACTIVE_STATE_CODES[stateCode].name;
  } else if (HISTORICAL_STATE_CODES[stateCode]) {
    const hist = HISTORICAL_STATE_CODES[stateCode];
    stateName = hist.name;
    isHistoricalState = true;
    if (hist.note) {
      warnings.push(hist.note);
    }
  } else {
    hasUnknownState = true;
    warnings.push(`Unrecognized state code '${stateCode}'; RoC jurisdiction could not be confirmed.`);
  }

  // 4. Incorporation Year (Positions 9-12)
  const incorporationYear = Number.parseInt(yearStr, 10);
  if (
    !/^[0-9]{4}$/.test(yearStr) ||
    incorporationYear < MIN_INCORPORATION_YEAR ||
    incorporationYear > currentYear
  ) {
    errors.push(
      `Invalid incorporation year: must be a 4-digit year between ${MIN_INCORPORATION_YEAR} and ${currentYear}.`
    );
  }

  // 5. Company Classification (Positions 13-15)
  let companyTypeLabel: string | undefined;
  let hasUnknownCompanyType = false;
  if (!/^[A-Z]{3}$/.test(companyTypeCode)) {
    errors.push('Invalid company classification: positions 13–15 must be 3 letters.');
  } else if (COMPANY_TYPE_CODES[companyTypeCode]) {
    companyTypeLabel = COMPANY_TYPE_CODES[companyTypeCode];
  } else {
    hasUnknownCompanyType = true;
    warnings.push(
      `Unknown company classification '${companyTypeCode}'; not found in standard MCA classification table.`
    );
  }

  // 6. Registration Number (Positions 16-21)
  if (!/^[0-9]{6}$/.test(registrationNumber) || registrationNumber === '000000') {
    errors.push('Invalid registration number: positions 16–21 must be 6 digits and cannot be 000000.');
  }

  if (errors.length > 0) {
    return {
      formatStatus: 'invalid',
      extractionStatus: 'not applicable',
      errors,
      warnings,
    };
  }

  const formatStatus: FormatStatus =
    hasUnknownState || hasUnknownCompanyType ? 'uncertain' : 'valid';

  let extractionStatus: ExtractionStatus = 'successfully decoded';
  if (hasUnknownCompanyType) {
    extractionStatus = 'unknown classification';
  } else if (hasUnknownState || !nicDivisionLabel) {
    extractionStatus = 'partially decoded';
  }

  return {
    formatStatus,
    extractionStatus,
    decodedCin: {
      listingStatusCode,
      listingStatusLabel,
      nicCode,
      nicDivisionLabel,
      stateCode,
      stateName,
      isHistoricalState,
      incorporationYear,
      companyTypeCode,
      companyTypeLabel,
      registrationNumber,
    },
    errors,
    warnings,
  };
}
