import { describe, expect, it } from 'vitest';
import { validateCin } from '../utils/cinValidator';

describe('validateCin', () => {
  it('validates a standard listed public CIN', () => {
    const res = validateCin('L17110MH1973PLC019786', 2026);
    expect(res.formatStatus).toBe('valid');
    expect(res.extractionStatus).toBe('successfully decoded');
    expect(res.errors).toHaveLength(0);
    expect(res.decodedCin).toMatchObject({
      listingStatusCode: 'L',
      listingStatusLabel: 'Listed',
      nicCode: '17110',
      stateCode: 'MH',
      stateName: 'Maharashtra',
      incorporationYear: 1973,
      companyTypeCode: 'PLC',
      companyTypeLabel: 'Public Limited Company',
      registrationNumber: '019786',
    });
  });

  it('rejects incorrect lengths and special characters', () => {
    expect(validateCin('L17110MH1973PLC01978', 2026).errors[0]).toContain('exactly 21 characters');
    expect(validateCin('L17110-MH-1973-PLC019', 2026).errors.length).toBeGreaterThan(0);
    expect(validateCin('L17110 MH1973PLC01978', 2026).errors).toContain(
      'CIN cannot contain internal spaces.'
    );
  });

  it('collects multiple positional errors for 21-char CIN', () => {
    const res = validateCin('X00000MH2099PLC000000', 2026);
    expect(res.formatStatus).toBe('invalid');
    expect(res.extractionStatus).toBe('not applicable');
    expect(res.errors.length).toBe(4);
  });

  it('handles historical state codes with a note', () => {
    const res = validateCin('L17110OR1990PTC001234', 2026);
    expect(res.formatStatus).toBe('valid');
    expect(res.decodedCin?.isHistoricalState).toBe(true);
    expect(res.warnings[0]).toContain("Historical state code 'OR'");
  });

  it('marks unknown state code as uncertain and partially decoded', () => {
    const res = validateCin('L17110ZZ1990PTC001234', 2026);
    expect(res.formatStatus).toBe('uncertain');
    expect(res.extractionStatus).toBe('partially decoded');
    expect(res.warnings[0]).toContain("Unrecognized state code 'ZZ'");
  });

  it('marks unknown company classification as uncertain and unknown classification', () => {
    const res = validateCin('L17110MH1973XYZ019786', 2026);
    expect(res.formatStatus).toBe('uncertain');
    expect(res.extractionStatus).toBe('unknown classification');
    expect(res.warnings[0]).toContain("Unknown company classification 'XYZ'");
  });

  it('warns on unknown NIC division without failing format', () => {
    const res = validateCin('L99999MH1973PLC019786', 2026);
    expect(res.formatStatus).toBe('valid');
    expect(res.extractionStatus).toBe('partially decoded');
    expect(res.warnings[0]).toContain('NIC code');
  });
});
