export type IdentifierType = 'CIN' | 'LLPIN' | 'INVALID';

export type FormatStatus = 'valid' | 'invalid' | 'uncertain';

export type ExtractionStatus =
  | 'successfully decoded'
  | 'partially decoded'
  | 'unknown classification'
  | 'not applicable';

export type McaVerificationStatus = 'not checked' | 'verified';

export interface DecodedCinInfo {
  listingStatusCode: string;
  listingStatusLabel: string;
  nicCode: string;
  nicDivisionLabel?: string;
  stateCode: string;
  stateName?: string;
  isHistoricalState?: boolean;
  incorporationYear: number;
  companyTypeCode: string;
  companyTypeLabel?: string;
  registrationNumber: string;
}

export interface DecodedLlpinInfo {
  prefix: string;
  number: string;
  canonicalFormat: string;
}

export interface ValidationResult {
  id: string;
  lineNumber: number;
  rawInput: string;
  normalizedInput: string;
  canonicalKey: string;
  identifierType: IdentifierType;
  formatStatus: FormatStatus;
  extractionStatus: ExtractionStatus;
  mcaVerificationStatus: McaVerificationStatus;
  isDuplicate: boolean;
  duplicateOfLine?: number;
  decodedCin?: DecodedCinInfo;
  decodedLlpin?: DecodedLlpinInfo;
  errors: string[];
  warnings: string[];
}

export interface BatchValidationSummary {
  totalLinesProcessed: number;
  skippedBlankLines: number;
  validCins: number;
  validLlpins: number;
  invalidIdentifiers: number;
  uncertainIdentifiers: number;
  duplicateIdentifiers: number;
}

export interface BatchValidationOutput {
  results: ValidationResult[];
  summary: BatchValidationSummary;
}
