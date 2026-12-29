export interface StateMapping {
  name: string;
  isHistorical?: boolean;
  note?: string;
}

/**
 * Confirmed Indian State and Union Territory codes used in CINs (positions 7-8).
 * Historical codes (OR, UA) are stored separately from active codes.
 */
export const ACTIVE_STATE_CODES: Record<string, StateMapping> = {
  AP: { name: 'Andhra Pradesh' },
  AR: { name: 'Arunachal Pradesh' },
  AS: { name: 'Assam' },
  BR: { name: 'Bihar' },
  CH: { name: 'Chandigarh' },
  DD: { name: 'Dadra & Nagar Haveli and Daman & Diu' },
  DL: { name: 'Delhi' },
  DN: { name: 'Dadra & Nagar Haveli' },
  GA: { name: 'Goa' },
  GJ: { name: 'Gujarat' },
  HP: { name: 'Himachal Pradesh' },
  HR: { name: 'Haryana' },
  JH: { name: 'Jharkhand' },
  JK: { name: 'Jammu & Kashmir' },
  KA: { name: 'Karnataka' },
  KL: { name: 'Kerala' },
  LA: { name: 'Ladakh' },
  LD: { name: 'Lakshadweep' },
  MH: { name: 'Maharashtra' },
  ML: { name: 'Meghalaya' },
  MN: { name: 'Manipur' },
  MP: { name: 'Madhya Pradesh' },
  MZ: { name: 'Mizoram' },
  NL: { name: 'Nagaland' },
  OD: { name: 'Odisha' },
  PB: { name: 'Punjab' },
  PY: { name: 'Puducherry' },
  RJ: { name: 'Rajasthan' },
  SK: { name: 'Sikkim' },
  TN: { name: 'Tamil Nadu' },
  TR: { name: 'Tripura' },
  TS: { name: 'Telangana' },
  UK: { name: 'Uttarakhand' },
  UP: { name: 'Uttar Pradesh' },
  WB: { name: 'West Bengal' },
};

export const HISTORICAL_STATE_CODES: Record<string, StateMapping> = {
  OR: {
    name: 'Odisha (Historical Code)',
    isHistorical: true,
    note: "Historical state code 'OR' for Odisha (later updated to 'OD').",
  },
  UA: {
    name: 'Uttarakhand / Uttaranchal (Historical Code)',
    isHistorical: true,
    note: "Historical state code 'UA' for Uttarakhand (later updated to 'UK').",
  },
};

export const LISTING_STATUS_CODES: Record<string, string> = {
  L: 'Listed',
  U: 'Unlisted',
};

/**
 * Confirmed MCA company classification codes (positions 13-15).
 * Unlisted/rare codes outside this map are flagged as 'unknown classification'
 * rather than rejected as structurally invalid.
 */
export const COMPANY_TYPE_CODES: Record<string, string> = {
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
  OPC: 'One Person Company',
  GOI: 'Government of India Company',
  SGC: 'State Government Company',
  FTC: 'Subsidiary of a Foreign Company',
  ULC: 'Unlimited Company',
};

/**
 * Broad 2-digit NIC-2008 division labels (first 2 digits of the 5-digit NIC code).
 * Used to provide helpful industry context without claiming an exhaustive 5-digit table.
 */
export const NIC_DIVISION_LABELS: Record<string, string> = {
  '01': 'Crop & Animal Production',
  '05': 'Mining of Coal & Lignite',
  '10': 'Manufacture of Food Products',
  '13': 'Manufacture of Textiles',
  '17': 'Manufacture of Paper & Paper Products (or NIC-2004 Textiles)',
  '20': 'Manufacture of Chemicals & Chemical Products',
  '21': 'Manufacture of Pharmaceuticals',
  '24': 'Manufacture of Basic Metals',
  '26': 'Manufacture of Computer & Electronic Products',
  '27': 'Manufacture of Electrical Equipment',
  '28': 'Manufacture of Machinery & Equipment',
  '29': 'Manufacture of Motor Vehicles',
  '35': 'Electricity, Gas, Steam & Air Conditioning Supply',
  '40': 'Electricity, Gas & Water Supply (NIC-2004)',
  '41': 'Construction of Buildings',
  '42': 'Civil Engineering',
  '45': 'Wholesale & Retail Trade of Motor Vehicles',
  '46': 'Wholesale Trade',
  '47': 'Retail Trade',
  '49': 'Land Transport',
  '52': 'Warehousing & Support Activities for Transportation',
  '55': 'Accommodation',
  '56': 'Food & Beverage Service Activities',
  '61': 'Telecommunications',
  '62': 'Computer Programming, Consultancy & Related Activities',
  '63': 'Information Service Activities',
  '64': 'Financial Service Activities',
  '65': 'Insurance & Pension Funding',
  '66': 'Other Financial Activities',
  '68': 'Real Estate Activities',
  '69': 'Legal & Accounting Activities',
  '70': 'Management Consultancy Activities',
  '71': 'Architecture & Engineering Activities',
  '72': 'Scientific Research & Development (or NIC-2004 Computer Activities)',
  '73': 'Advertising & Market Research',
  '74': 'Other Professional, Scientific & Technical Activities',
  '85': 'Education',
  '86': 'Human Health Activities',
};

export const SAMPLE_INPUT_TEXT = [
  'L17110MH1973PLC019786',
  '  u72900ka2020ptc999999  ',
  'U85110DL2018OPC123456',
  'L17110OR1990PTC001234',
  'L17110MH1973XYZ019786',
  'AAA-1234',
  'aab0042',
  'AAA-1234',
  'L17110MH1973PLC01978',
  'X17110MH2099PLC000000',
  'AA-A1234',
  'ABCDE1234F',
].join('\n');
