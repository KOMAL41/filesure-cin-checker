export interface StateMapping {
  name: string;
  isHistorical?: boolean;
  note?: string;
}

/**
 * Indian State and Union Territory codes used in CINs (positions 7-8).
 * Historical and alternative codes are kept in HISTORICAL_STATE_CODES
 * so they are clearly distinguished from primary active MCA codes.
 */
export const ACTIVE_STATE_CODES: Record<string, StateMapping> = {
  AN: { name: 'Andaman & Nicobar Islands' },
  AP: { name: 'Andhra Pradesh' },
  AR: { name: 'Arunachal Pradesh' },
  AS: { name: 'Assam' },
  BR: { name: 'Bihar' },
  CH: { name: 'Chandigarh' },
  CT: { name: 'Chhattisgarh' },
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
  TG: { name: 'Telangana' },
  TN: { name: 'Tamil Nadu' },
  TR: { name: 'Tripura' },
  UK: { name: 'Uttarakhand' },
  UP: { name: 'Uttar Pradesh' },
  WB: { name: 'West Bengal' },
};

/**
 * Historical or alternative state codes seen in legacy or regional records.
 * Treated as valid format with an informational note, not silently merged
 * as primary current MCA codes.
 */
export const HISTORICAL_STATE_CODES: Record<string, StateMapping> = {
  OR: {
    name: 'Odisha (Historical Code)',
    isHistorical: true,
    note: "Historical state code 'OR' for Odisha (updated to 'OD').",
  },
  UA: {
    name: 'Uttarakhand / Uttaranchal (Historical Code)',
    isHistorical: true,
    note: "Historical state code 'UA' for Uttarakhand (updated to 'UK').",
  },
  TS: {
    name: 'Telangana (Alternative Code)',
    isHistorical: true,
    note: "Alternative state code 'TS' for Telangana (MCA CINs primarily use 'TG').",
  },
  CG: {
    name: 'Chhattisgarh (Alternative Code)',
    isHistorical: true,
    note: "Alternative state code 'CG' for Chhattisgarh (MCA CINs primarily use 'CT').",
  },
};

export const LISTING_STATUS_CODES: Record<string, string> = {
  L: 'Listed',
  U: 'Unlisted',
};

/**
 * MCA company classification codes (positions 13-15).
 * Includes standard limited, OPC, government, Section 8/non-profit,
 * guarantee, unlimited, and foreign/financial classifications.
 * Codes outside this map are marked 'uncertain' / 'unknown classification'
 * rather than rejected as structurally invalid.
 */
export const COMPANY_TYPE_CODES: Record<string, string> = {
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
  OPC: 'One Person Company',
  GOI: 'Government of India Company',
  SGC: 'State Government Company',
  FTC: 'Subsidiary of a Foreign Company',
  FLC: 'Financial Lease / Foreign Limited Company',
  NPL: 'Not-for-Profit / Section 8 Company',
  GAP: 'Public Company Limited by Guarantee',
  GAT: 'Private Company Limited by Guarantee',
  ULL: 'Unlimited Public Company',
  ULT: 'Unlimited Private Company',
  ULC: 'Unlimited Company',
};

/**
 * Standard 2-digit NIC-2008 division labels (first 2 digits of the 5-digit NIC code).
 * Includes notes where legacy NIC-2004 codes differ (e.g., 17, 40, 72).
 */
export const NIC_DIVISION_LABELS: Record<string, string> = {
  '01': 'Crop & Animal Production',
  '02': 'Forestry & Logging',
  '03': 'Fishing & Aquaculture',
  '05': 'Mining of Coal & Lignite',
  '06': 'Extraction of Crude Petroleum & Natural Gas',
  '07': 'Mining of Metal Ores',
  '08': 'Other Mining & Quarrying',
  '09': 'Mining Support Service Activities',
  '10': 'Manufacture of Food Products',
  '11': 'Manufacture of Beverages',
  '12': 'Manufacture of Tobacco Products',
  '13': 'Manufacture of Textiles',
  '14': 'Manufacture of Wearing Apparel',
  '15': 'Manufacture of Leather & Related Products',
  '16': 'Manufacture of Wood & Cork Products',
  '17': 'Manufacture of Paper & Paper Products (or NIC-2004 Textiles)',
  '18': 'Printing & Reproduction of Recorded Media',
  '19': 'Manufacture of Coke & Refined Petroleum Products',
  '20': 'Manufacture of Chemicals & Chemical Products',
  '21': 'Manufacture of Pharmaceuticals & Botanical Products',
  '22': 'Manufacture of Rubber & Plastics Products',
  '23': 'Manufacture of Other Non-Metallic Mineral Products',
  '24': 'Manufacture of Basic Metals',
  '25': 'Manufacture of Fabricated Metal Products',
  '26': 'Manufacture of Computer, Electronic & Optical Products',
  '27': 'Manufacture of Electrical Equipment',
  '28': 'Manufacture of Machinery & Equipment',
  '29': 'Manufacture of Motor Vehicles & Trailers',
  '30': 'Manufacture of Other Transport Equipment',
  '31': 'Manufacture of Furniture',
  '32': 'Other Manufacturing',
  '33': 'Repair & Installation of Machinery & Equipment',
  '35': 'Electricity, Gas, Steam & Air Conditioning Supply',
  '36': 'Water Collection, Treatment & Supply',
  '37': 'Sewerage',
  '38': 'Waste Collection, Treatment & Disposal',
  '39': 'Remediation Activities & Waste Management',
  '40': 'Electricity, Gas & Water Supply (NIC-2004)',
  '41': 'Construction of Buildings',
  '42': 'Civil Engineering',
  '43': 'Specialized Construction Activities',
  '45': 'Wholesale & Retail Trade of Motor Vehicles',
  '46': 'Wholesale Trade',
  '47': 'Retail Trade',
  '49': 'Land Transport & Transport via Pipelines',
  '50': 'Water Transport',
  '51': 'Air Transport',
  '52': 'Warehousing & Support Activities for Transportation',
  '53': 'Postal & Courier Activities',
  '55': 'Accommodation',
  '56': 'Food & Beverage Service Activities',
  '58': 'Publishing Activities',
  '59': 'Motion Picture, Video & Television Programme Production',
  '60': 'Programming & Broadcasting Activities',
  '61': 'Telecommunications',
  '62': 'Computer Programming, Consultancy & Related Activities',
  '63': 'Information Service Activities',
  '64': 'Financial Service Activities',
  '65': 'Insurance, Reinsurance & Pension Funding',
  '66': 'Other Financial Activities',
  '68': 'Real Estate Activities',
  '69': 'Legal & Accounting Activities',
  '70': 'Activities of Head Offices & Management Consultancy',
  '71': 'Architecture & Engineering Activities',
  '72': 'Scientific Research & Development (or NIC-2004 Computer Activities)',
  '73': 'Advertising & Market Research',
  '74': 'Other Professional, Scientific & Technical Activities',
  '75': 'Veterinary Activities',
  '77': 'Rental & Leasing Activities',
  '78': 'Employment Activities',
  '79': 'Travel Agency & Tour Operator Activities',
  '80': 'Security & Investigation Activities',
  '81': 'Services to Buildings & Landscape Activities',
  '82': 'Office Administrative & Business Support Activities',
  '84': 'Public Administration & Defence',
  '85': 'Education',
  '86': 'Human Health Activities',
  '87': 'Residential Care Activities',
  '88': 'Social Work Activities without Accommodation',
  '90': 'Creative, Arts & Entertainment Activities',
  '91': 'Libraries, Archives, Museums & Cultural Activities',
  '92': 'Gambling & Betting Activities',
  '93': 'Sports Activities & Amusement & Recreation',
  '94': 'Activities of Membership Organizations',
  '95': 'Repair of Computers & Personal/Household Goods',
  '96': 'Other Personal Service Activities',
  '97': 'Activities of Households as Employers',
  '98': 'Undifferentiated Goods/Services-Producing Activities',
  '99': 'Activities of Extraterritorial Organizations',
};

export const SAMPLE_INPUT_TEXT = [
  'L17110MH1973PLC019786',
  '  u72900ka2020ptc999999  ',
  'U85110DL2018OPC123456',
  'U85110TG2019NPL123456',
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
