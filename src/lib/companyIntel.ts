import type { CompanyIntel } from '../types';

const ENTERPRISE_COMPANIES = [
  'amazon', 'microsoft', 'google', 'apple', 'meta', 'facebook',
  'ibm', 'oracle', 'sap', 'salesforce', 'adobe', 'intel',
  'tcs', 'infosys', 'wipro', 'hcl', 'tech mahindra', 'cognizant',
  'accenture', 'deloitte', 'ey', 'kpmg', 'pwc',
  'jpmorgan', 'goldman sachs', 'morgan stanley',
];

const MIDSIZE_INDICATORS = ['500', '1000', 'growing', 'scale-up', 'expanding'];

export function getCompanyIntel(companyName: string): CompanyIntel {
  const name = companyName.trim();
  const lowerName = name.toLowerCase();

  // Determine size category
  let sizeCategory: CompanyIntel['sizeCategory'] = 'Startup';
  if (ENTERPRISE_COMPANIES.some((c) => lowerName.includes(c))) {
    sizeCategory = 'Enterprise';
  } else if (MIDSIZE_INDICATORS.some((indicator) => lowerName.includes(indicator))) {
    sizeCategory = 'Mid-size';
  }

  // Determine industry
  let industry = 'Technology Services';
  if (lowerName.includes('bank') || lowerName.includes('finance') || lowerName.includes('capital')) {
    industry = 'Financial Services';
  } else if (lowerName.includes('health') || lowerName.includes('medical')) {
    industry = 'Healthcare';
  } else if (lowerName.includes('retail') || lowerName.includes('shop') || lowerName.includes('amazon')) {
    industry = 'Retail & E-commerce';
  }

  // Determine hiring focus
  let typicalHiringFocus = '';
  if (sizeCategory === 'Enterprise') {
    typicalHiringFocus = 'Structured DSA rounds + core fundamentals. Expect multiple interview rounds with standardized processes.';
  } else if (sizeCategory === 'Mid-size') {
    typicalHiringFocus = 'Balanced approach: DSA + practical problem solving + culture fit.';
  } else {
    typicalHiringFocus = 'Practical problem solving + stack depth + immediate contribution potential.';
  }

  return {
    name,
    industry,
    sizeCategory,
    typicalHiringFocus,
  };
}
