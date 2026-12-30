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

  it.each([
    ['NPL', 'Not-for-Profit / Section 8 Company'],
    ['FLC', 'Financial Lease / Foreign Limited Company'],
    ['GAP', 'Public Company Limited by Guarantee'],
    ['GAT', 'Private Company Limited by Guarantee'],
    ['ULL', 'Unlimited Public Company'],
    ['ULT', 'Unlimited Private Company'],
    ['ULC', 'Unlimited Company'],
    ['OPC', 'One Person Company'],
    ['GOI', 'Government of India Company'],
    ['SGC', 'State Government Company'],
    ['FTC', 'Subsidiary of a Foreign Company'],
  ])('recognizes valid company classification %s as %s', (code, expectedLabel) => {
    const cin = `U85110DL2020${code}123456`;
    const res = validateCin(cin, 2026);
    expect(res.formatStatus).toBe('valid');
    expect(res.extractionStatus).toBe('successfully decoded');
    expect(res.errors).toHaveLength(0);
    expect(res.decodedCin?.companyTypeCode).toBe(code);
    expect(res.decodedCin?.companyTypeLabel).toBe(expectedLabel);
  });

  it.each([
    ['TG', 'Telangana'],
    ['CT', 'Chhattisgarh'],
    ['AN', 'Andaman & Nicobar Islands'],
  ])('recognizes active state/UT code %s (%s)', (stateCode, expectedState) => {
    const cin = `U72900${stateCode}2020PTC123456`;
    const res = validateCin(cin, 2026);
    expect(res.formatStatus).toBe('valid');
    expect(res.extractionStatus).toBe('successfully decoded');
    expect(res.warnings).toHaveLength(0);
    expect(res.decodedCin?.stateCode).toBe(stateCode);
    expect(res.decodedCin?.stateName).toBe(expectedState);
    expect(res.decodedCin?.isHistoricalState).toBe(false);
  });

  it.each([
    ['OR', "Historical state code 'OR'"],
    ['UA', "Historical state code 'UA'"],
    ['TS', "Alternative state code 'TS'"],
    ['CG', "Alternative state code 'CG'"],
  ])('handles historical/alternative state code %s with an informational note', (stateCode, noteFragment) => {
    const cin = `L17110${stateCode}2015PTC001234`;
    const res = validateCin(cin, 2026);
    expect(res.formatStatus).toBe('valid');
    expect(res.decodedCin?.isHistoricalState).toBe(true);
    expect(res.warnings[0]).toContain(noteFragment);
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

  it('marks unknown state code as uncertain and still extracts all other fields', () => {
    const res = validateCin('L17110ZZ1990PTC001234', 2026);
    expect(res.formatStatus).toBe('uncertain');
    expect(res.extractionStatus).toBe('partially decoded');
    expect(res.warnings[0]).toContain("Unrecognized state code 'ZZ'");
    expect(res.decodedCin).toMatchObject({
      listingStatusLabel: 'Listed',
      nicCode: '17110',
      stateCode: 'ZZ',
      stateName: undefined,
      incorporationYear: 1990,
      companyTypeCode: 'PTC',
      companyTypeLabel: 'Private Limited Company',
      registrationNumber: '001234',
    });
  });

  it('marks unknown company classification as uncertain and still extracts all other fields', () => {
    const res = validateCin('L17110MH1973XYZ019786', 2026);
    expect(res.formatStatus).toBe('uncertain');
    expect(res.extractionStatus).toBe('unknown classification');
    expect(res.warnings[0]).toContain("Unknown company classification 'XYZ'");
    expect(res.decodedCin).toMatchObject({
      listingStatusLabel: 'Listed',
      nicCode: '17110',
      stateCode: 'MH',
      stateName: 'Maharashtra',
      incorporationYear: 1973,
      companyTypeCode: 'XYZ',
      companyTypeLabel: undefined,
      registrationNumber: '019786',
    });
  });

  it('warns on unassigned NIC division without failing format', () => {
    const res = validateCin('L04999MH1973PLC019786', 2026);
    expect(res.formatStatus).toBe('valid');
    expect(res.extractionStatus).toBe('partially decoded');
    expect(res.warnings[0]).toContain("division '04'");
  });
});
