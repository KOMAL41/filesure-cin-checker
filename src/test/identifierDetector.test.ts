import { describe, expect, it } from 'vitest';
import { detectIdentifierType } from '../utils/identifierDetector';

describe('detectIdentifierType', () => {
  it('identifies valid CINs and near-CINs as CIN', () => {
    expect(detectIdentifierType('L17110MH1973PLC019786')).toBe('CIN');
    expect(detectIdentifierType('L17110MH1973PLC01978')).toBe('CIN'); // 20 chars
    expect(detectIdentifierType('L17110MH1973PLC0197860')).toBe('CIN'); // 22 chars
  });

  it('identifies valid LLPINs and near-LLPINs as LLPIN', () => {
    expect(detectIdentifierType('AAA-1234')).toBe('LLPIN');
    expect(detectIdentifierType('AAA1234')).toBe('LLPIN');
    expect(detectIdentifierType('AA-A1234')).toBe('LLPIN');
    expect(detectIdentifierType('AAA_1234')).toBe('LLPIN');
    expect(detectIdentifierType('AAA 1234')).toBe('LLPIN');
  });

  it('identifies unrelated strings as INVALID', () => {
    expect(detectIdentifierType('HELLO')).toBe('INVALID');
    expect(detectIdentifierType('123456')).toBe('INVALID');
    expect(detectIdentifierType('ABCDE1234F')).toBe('INVALID');
  });
});
