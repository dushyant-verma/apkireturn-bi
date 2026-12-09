import heroArchitectureImg from '@/src/assets/images/apkireturn_hero_architecture_1796802631635.jpg';
import taxConsultationImg from '@/src/assets/images/apkireturn_tax_consultation_1796802631940.jpg';
import businessIncorporationImg from '@/src/assets/images/apkireturn_business_incorporation_1796802632283.jpg';
import gstComplianceImg from '@/src/assets/images/apkireturn_gst_compliance_1796802632507.jpg';
import trademarkBrandImg from '@/src/assets/images/apkireturn_trademark_brand_1796802634641.jpg';
import advisoryTeamImg from '@/src/assets/images/apkireturn_advisory_team_1796802633486.jpg';
import type { StaticImageData } from 'next/image';

export const APKIRETURN_IMAGES = {
  heroArchitecture: heroArchitectureImg,
  taxConsultation: taxConsultationImg,
  businessIncorporation: businessIncorporationImg,
  gstCompliance: gstComplianceImg,
  trademarkBrand: trademarkBrandImg,
  advisoryTeam: advisoryTeamImg,
} as const;

/* ============================================================================
 * MERN-READY COLLECTION SCHEMAS
 * Structured cleanly for future MongoDB / Express / Node.js integration.
 * All data below reflects verified information from https://apkireturn.com/
 * ============================================================================ */

export const COMPANY_INFO = {
  brandName: 'ApkiReturn',
  legalEntity: 'H J Tax Solutions Pvt Ltd',
  foundedYear: '2023',
  city: 'Jaipur, Rajasthan',
  cin: 'U69202RJ2023PTC086662',
  gstin: '08AAGCH7130M1ZB',
  address:
    '454, Adarsh Nagar, Anand Puri, Bees Dukan, Jaipur, Rajasthan 302004, India',
  phones: ['+91 766 515 6000', '+91 961 040 6944'],
  email: 'info@apkireturn.com',
  website: 'https://apkireturn.com',
  youtube: 'https://www.youtube.com/@apkireturn',
  statutoryDisclaimer:
    'www.apkireturn.com is owned and operated by H J Tax Solutions Pvt Ltd, the owner of the trademark ApkiReturn. ApkiReturn is a private professional consultancy platform and is NOT affiliated, associated, authorized, endorsed by, or in any way officially connected with the Income Tax Department, the Ministry of Corporate Affairs (MCA), the Government of India, or any other government agency. All forms and workflows on this website are intended solely to collect information required to deliver professional tax, legal, and compliance consultancy.',
} as const;

export interface TrustCredential {
  _id: string;
  label: string;
  title: string;
  detail: string;
}

export const TRUST_CREDENTIALS: TrustCredential[] = [
  {
    _id: 'cred-entity',
    label: 'Registered Consultancy',
    title: 'H J Tax Solutions Pvt Ltd',
    detail: 'Incorporated in 2023 · CIN U69202RJ2023PTC086662 · Jaipur, India',
  },
  {
    _id: 'cred-ca-led',
    label: 'Qualified Oversight',
    title: 'CA & CFP Led Advisory',
    detail: 'Returns and statutory filings reviewed by qualified Chartered Accountants',
  },
  {
    _id: 'cred-pricing',
    label: 'Upfront Fees',
    title: 'GST-Inclusive ITR Tiers',
    detail: 'Four transparent plans from ₹899 to ₹3,399 incl. GST with clear eligibility',
  },
  {
    _id: 'cred-scope',
    label: 'Single-Window Practice',
    title: 'Individual & Corporate Desk',
    detail: 'ITR, GST, Company Incorporation, ROC, MSME Udyam, PAN/TAN & Trademarks',
  },
];

export interface PartnerRecognition {
  _id: string;
  name: string;
  type: string;
  summary: string;
}

export const TRUSTED_PARTNERS_MEDIA: PartnerRecognition[] = [
  {
    _id: 'rec-et',
    name: 'The Economic Times',
    type: 'ET Wealth & ET Online Expert Commentary',
    summary:
      'Founder CA Umesh Kumar Jethani is regularly featured on LTCG taxation, gift clubbing provisions, OCI property rules, and ITR filing obligations.',
  },
  {
    _id: 'rec-bs',
    name: 'Business Standard',
    type: 'National Business Press Coverage',
    summary:
      'Featured coverage highlighting ApkiReturn’s technology-enabled tax consultancy model and milestone recognition.',
  },
  {
    _id: 'rec-saksham',
    name: 'Saksham Summit',
    type: 'Industry Award Honoree',
    summary:
      'Awarded "Emerging Startup of the Year: Tax Automation" for simplifying statutory tax and compliance workflows.',
  },
  {
    _id: 'rec-hjtax',
    name: 'H J Tax Solutions Pvt Ltd',
    type: 'Operating Advisory Firm',
    summary:
      'Independent private consultancy headquartered in Jaipur serving salaried individuals, NRIs, startups, and MSMEs across India.',
  },
];

export interface WhyBenefitItem {
  _id: string;
  key: 'expert' | 'pricing' | 'security' | 'compliance';
  title: string;
  description: string;
  panelTitle: string;
  panelSubtitle: string;
  highlights: { label: string; note: string }[];
}

export const WHY_BENEFITS: WhyBenefitItem[] = [
  {
    _id: 'why-1',
    key: 'expert',
    title: 'Expert Assistance',
    description:
      'Every filing is guided and verified by qualified Chartered Accountants and tax specialists—never left to guesswork.',
    panelTitle: 'CA-Verified Review Protocol',
    panelSubtitle: 'Direct qualified oversight before submission',
    highlights: [
      {
        label: 'AIS, TIS & Form 26AS Reconciliation',
        note: 'Cross-checked against Income Tax portal statements prior to filing',
      },
      {
        label: 'Regime & Deduction Evaluation',
        note: 'Clear comparison between Old and New Tax Regimes for your profile',
      },
      {
        label: 'Post-Filing Notice Guidance',
        note: 'Structured assistance for ITR-U and statutory queries when needed',
      },
    ],
  },
  {
    _id: 'why-2',
    key: 'pricing',
    title: 'Transparent Pricing',
    description:
      'Know your scope and GST-inclusive ITR plan cost upfront before sharing documents or initiating government filings.',
    panelTitle: 'Clear Fee Structure',
    panelSubtitle: 'No hidden charges or surprise add-ons',
    highlights: [
      {
        label: 'Four Defined ITR Plans',
        note: 'Basic ₹899 · Elite ₹1,699 · Premium ₹2,299 · Ultimate ₹3,399 (incl. GST)',
      },
      {
        label: 'Written Business Service Scope',
        note: 'Clear breakdown of deliverables for GST, Incorporation, ROC & Trademarks',
      },
      {
        label: 'Client Sign-Off Before Filing',
        note: 'Computation summary shared transparently for approval first',
      },
    ],
  },
  {
    _id: 'why-3',
    key: 'security',
    title: 'Secure Document Handling',
    description:
      'PAN, Aadhaar, Form-16, AIS/TIS, and director KYC documents remain strictly confidential within your assigned advisory team.',
    panelTitle: 'Confidentiality Safeguards',
    panelSubtitle: 'Disciplined handling of financial & KYC records',
    highlights: [
      {
        label: 'Role-Restricted Advisor Access',
        note: 'Documents reviewed solely by assigned H J Tax Solutions professionals',
      },
      {
        label: 'Zero Third-Party Data Resale',
        note: 'Client records are never shared for external marketing',
      },
      {
        label: 'Organized Multi-Year Archival',
        note: 'Keep acknowledgements and statutory filings ready for future reference',
      },
    ],
  },
  {
    _id: 'why-4',
    key: 'compliance',
    title: 'Simplified Compliance',
    description:
      'Coordinate personal taxes, GST returns, company setup, ROC filings, and trademarks under one responsive Jaipur advisory desk.',
    panelTitle: 'Single-Window Coordination',
    panelSubtitle: 'From first ITR to corporate governance',
    highlights: [
      {
        label: 'GST vs. ITR Turnover Alignment',
        note: 'Prevent automated compliance mismatches across statutory portals',
      },
      {
        label: 'Incorporation to First AGM',
        note: 'Complete handholding from COI & PAN/TAN to Form ADT-1 and annual ROC',
      },
      {
        label: 'Dedicated Direct Support',
        note: 'Reach our team directly via +91 766 515 6000 or info@apkireturn.com',
      },
    ],
  },
];

/* Vakilsearch-inspired 4-category Service Discovery taxonomy populated with verified ApkiReturn services */
export type DiscoveryPillarKey = 'start' | 'run' | 'protect' | 'individual';

export interface DiscoveryService {
  _id: string;
  slug: string;
  pillar: DiscoveryPillarKey;
  title: string;
  shortDesc: string;
  audience: string;
  scope: string[];
  documentsRequired: string[];
}

export interface DiscoveryPillarMeta {
  key: DiscoveryPillarKey;
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  image: StaticImageData;
  imageAlt: string;
}

export const SERVICE_PILLARS: DiscoveryPillarMeta[] = [
  {
    key: 'start',
    label: 'Start',
    eyebrow: 'Business Formation & Launch',
    headline: 'Establish the right legal foundation from day one.',
    summary:
      'Register Private Limited companies, LLPs, OPCs, Partnership firms, and MSME Udyam entities with guided MCA and KYC documentation.',
    image: businessIncorporationImg,
    imageAlt: 'Modern glass and limestone corporate headquarters tower',
  },
  {
    key: 'run',
    label: 'Run & Comply',
    eyebrow: 'Ongoing Tax, GST & ROC',
    headline: 'Stay ahead of monthly GST, annual ROC, and tax mandates.',
    summary:
      'Prevent late fees, protect Input Tax Credit, and keep statutory registers compliant with coordinated CA-led filings.',
    image: gstComplianceImg,
    imageAlt: 'Organized slate blue and ivory corporate compliance archival binders',
  },
  {
    key: 'protect',
    label: 'Protect',
    eyebrow: 'Brand IP, Tax IDs & Legal Drafting',
    headline: 'Safeguard your brand identity and statutory registrations.',
    summary:
      'File trademark applications, manage PAN/TAN registrations, secure FSSAI or IEC licenses, and draft enforceable agreements.',
    image: trademarkBrandImg,
    imageAlt: 'Minimalist brushed brass desk seal and deep navy corporate register',
  },
  {
    key: 'individual',
    label: 'Individual Tax Services',
    eyebrow: 'Personal & Investor ITR Desk',
    headline: 'Accurate personal ITR filing for every income profile.',
    summary:
      'Structured CA-assisted filing for salaried professionals, freelancers, traders, investors with capital gains, and NRIs.',
    image: taxConsultationImg,
    imageAlt: 'Deep navy leather portfolio and financial filing folders in morning light',
  },
];

export const DISCOVERY_SERVICES: DiscoveryService[] = [
  // START
  {
    _id: 'svc-company-reg',
    slug: 'company-registration',
    pillar: 'start',
    title: 'Company Registration',
    shortDesc:
      'End-to-end entity structuring and MCA incorporation with DIN, DSC, MOA, AOA, PAN, and TAN.',
    audience: 'Founders, SMEs, and growing enterprises',
    scope: [
      'Entity structure advisory (Private Limited, OPC, LLP, or Partnership)',
      'Name approval application and MCA incorporation filings',
      'Certificate of Incorporation with PAN and TAN allotment',
      'Post-incorporation compliance roadmap',
    ],
    documentsRequired: [
      'PAN & Aadhaar / Passport of proposed directors',
      'Latest bank statement or utility bill as address proof',
      'Registered office proof and owner NOC',
    ],
  },
  {
    _id: 'svc-pvt-ltd',
    slug: 'private-limited-registration',
    pillar: 'start',
    title: 'Private Limited Registration',
    shortDesc:
      'Limited liability corporate setup preferred by funded startups and scalable businesses.',
    audience: 'High-growth startups and multi-founder ventures',
    scope: [
      'Digital Signature Certificates (DSC) & Director Identification Numbers (DIN)',
      'SPICe+ incorporation drafting including MOA & AOA',
      'Statutory PAN, TAN, and EPFO/ESIC registration integration',
      'Guidance for first board meeting and auditor appointment (ADT-1)',
    ],
    documentsRequired: [
      'KYC documents of minimum 2 directors / shareholders',
      'Registered office utility bill (not older than 2 months)',
      'Proposed company names and main business objectives',
    ],
  },
  {
    _id: 'svc-llp-reg',
    slug: 'llp-registration',
    pillar: 'start',
    title: 'LLP Registration',
    shortDesc:
      'Flexible Limited Liability Partnership incorporation combining partner autonomy with limited liability.',
    audience: 'Consultancies, agencies, and professional partnerships',
    scope: [
      'RUN-LLP name reservation & FiLLiP incorporation filing',
      'Customized LLP Agreement drafting and Form 3 filing',
      'DPIN & DSC issuance for designated partners',
      'PAN & TAN allotment for the registered LLP',
    ],
    documentsRequired: [
      'PAN, Aadhaar & address proof of designated partners',
      'Registered office lease/utility proof and NOC',
      'Capital contribution & profit-sharing ratio details',
    ],
  },
  {
    _id: 'svc-startup-setup',
    slug: 'startup-business-setup',
    pillar: 'start',
    title: 'Startup & Business Setup (OPC, Partnership & MSME Udyam)',
    shortDesc:
      'One Person Company, Partnership Firm, Startup India documentation, and MSME (Udyam) registration.',
    audience: 'Solo founders, family businesses, and MSMEs',
    scope: [
      'One Person Company (OPC) and Partnership Deed registration',
      'Digital MSME (Udyam) certification for credit & scheme benefits',
      'Startup India recognition documentation support',
      'Initial tax registration alignment (PAN, TAN, GST)',
    ],
    documentsRequired: [
      'Promoter / partner PAN and Aadhaar linked to mobile',
      'Business bank account and primary NIC activity details',
      'Office address proof and nominee details (for OPC)',
    ],
  },

  // RUN & COMPLY
  {
    _id: 'svc-gst',
    slug: 'gst-registration-filing',
    pillar: 'run',
    title: 'GST Registration and Filing',
    shortDesc:
      'New GSTIN registration, monthly/quarterly GSTR-1 & GSTR-3B returns, amendments, and refund support.',
    audience: 'Traders, service providers, e-commerce sellers, and MSMEs',
    scope: [
      'New GST registration and core/non-core amendments',
      'Timely GSTR-1 and GSTR-3B monthly or quarterly filings',
      'Input Tax Credit (ITC) reconciliation and compliance reminders',
      'Form GST RFD-01 refund assistance and cancellation guidance',
    ],
    documentsRequired: [
      'PAN & Aadhaar of proprietor, directors, or partners',
      'Business premises proof and bank account statement',
      'Monthly sales and purchase invoice registers',
    ],
  },
  {
    _id: 'svc-itr-business',
    slug: 'income-tax-filing',
    pillar: 'run',
    title: 'Income Tax Filing',
    shortDesc:
      'Comprehensive ITR-1 to ITR-4, business/corporate returns, ITR-U updated returns, and notice handling.',
    audience: 'Individuals, proprietors, firms, and corporate entities',
    scope: [
      'Accurate ITR preparation with Form 26AS, AIS & TIS verification',
      'GST turnover vs. ITR revenue cross-check before submission',
      'Advance tax calculations and quarterly installment planning',
      'Income tax notice review and response preparation',
    ],
    documentsRequired: [
      'PAN, Aadhaar, and previous year ITR acknowledgement',
      'Financial statements / bank statements / Form-16',
      'Tax challan receipts and deduction proofs',
    ],
  },
  {
    _id: 'svc-roc',
    slug: 'roc-compliance',
    pillar: 'run',
    title: 'ROC Compliance',
    shortDesc:
      'Annual MCA filings, Form ADT-1 auditor appointment, DIR-3 KYC, and statutory register upkeep.',
    audience: 'Private Limited Companies, LLPs, and OPCs',
    scope: [
      'Annual ROC filings (AOC-4, MGT-7 / MGT-7A, Form 8 & Form 11)',
      'First AGM compliance and Form ADT-1 auditor filing',
      'Director KYC (DIR-3 KYC) and board change filings',
      'Statutory register maintenance under the Companies Act',
    ],
    documentsRequired: [
      'Certificate of Incorporation, MOA, and AOA',
      'Audited financial statements and board resolutions',
      'Director DIN and active Digital Signature Certificate',
    ],
  },
  {
    _id: 'svc-accounting-tds',
    slug: 'accounting-tax-compliance',
    pillar: 'run',
    title: 'Accounting, Bookkeeping & TDS Compliance',
    shortDesc:
      'Structured bookkeeping support, quarterly TDS return filings, and project funding documentation.',
    audience: 'Startups, growing MSMEs, and employers',
    scope: [
      'Periodic bookkeeping and trial balance preparation',
      'Quarterly TDS return filing (24Q / 26Q) and Form 16/16A guidance',
      'Advance tax estimation and cash-flow compliance schedules',
      'Project report and funding documentation support',
    ],
    documentsRequired: [
      'Bank statements, sales/purchase invoices, and expense vouchers',
      'TAN credentials and TDS challan details',
      'Payroll and vendor deduction summaries',
    ],
  },

  // PROTECT
  {
    _id: 'svc-trademark',
    slug: 'trademark-registration',
    pillar: 'protect',
    title: 'Trademark Registration',
    shortDesc:
      'Brand name and logo search, class selection, TM application drafting, and objection reply support.',
    audience: 'Startups, D2C brands, agencies, and established companies',
    scope: [
      'Comprehensive IP India trademark availability search',
      'Class classification and TM-A application filing',
      'Examination report review and legal objection response',
      'Brand name, logo, and tagline portfolio protection',
    ],
    documentsRequired: [
      'Brand wordmark or high-resolution logo image',
      'Applicant identity & Udyam/incorporation proof',
      'Signed authorization (Form TM-48) and user affidavit (if applicable)',
    ],
  },
  {
    _id: 'svc-pan-tan',
    slug: 'pan-tan-services',
    pillar: 'protect',
    title: 'PAN and TAN Services',
    shortDesc:
      'New PAN card applications, demographic corrections, and TAN allotment for TDS deductors.',
    audience: 'Individuals, NRIs, newly formed firms, and companies',
    scope: [
      'New PAN application for individuals and corporate entities',
      'PAN name, date of birth, or father’s name correction filing',
      'TAN registration for businesses responsible for TDS deduction',
      'PAN-Aadhaar linkage and compliance status assistance',
    ],
    documentsRequired: [
      'Identity and address proof (Aadhaar / Passport / COI)',
      'Existing PAN card copy (for corrections)',
      'Authorized signatory KYC for entity TAN allotment',
    ],
  },
  {
    _id: 'svc-fssai-iec',
    slug: 'fssai-iec-registrations',
    pillar: 'protect',
    title: 'FSSAI & Import Export Code (IEC)',
    shortDesc:
      'Food business licensing (FSSAI) and DGFT Import Export Code (IEC) registration and updates.',
    audience: 'Food brands, hospitality operators, exporters, and importers',
    scope: [
      'FSSAI Basic, State, and Central registration assistance',
      'DGFT Import Export Code (IEC) registration and annual update',
      'Eligibility verification and premises compliance checklist',
    ],
    documentsRequired: [
      'Entity PAN, incorporation proof, and bank cancelled cheque',
      'Business premises proof and product category list',
      'Promoter identity proof and photographs',
    ],
  },
  {
    _id: 'svc-legal-drafting',
    slug: 'legal-drafting-documentation',
    pillar: 'protect',
    title: 'Legal Drafting & Agreements',
    shortDesc:
      'Custom drafting of Partnership Deeds, MOUs, founder agreements, and statutory business documents.',
    audience: 'Partnerships, founders, agencies, and MSMEs',
    scope: [
      'Partnership Deed drafting and amendment deeds',
      'Memorandums of Understanding (MOUs) and vendor agreements',
      'Board resolutions and statutory consent drafts',
    ],
    documentsRequired: [
      'Party KYC details and commercial terms outline',
      'Existing entity registration documents (if applicable)',
    ],
  },

  // INDIVIDUAL TAX SERVICES
  {
    _id: 'svc-salaried-itr',
    slug: 'salaried-individual-itr',
    pillar: 'individual',
    title: 'Salaried Individual ITR',
    shortDesc:
      'Seamless Form-16 processing, AIS/TIS auto-import, house property, and interest income filing.',
    audience: 'First-time filers and salaried professionals',
    scope: [
      'Single or multiple Form-16 reconciliation',
      'Auto-import and verification of Form 26AS, AIS, and TIS',
      'Old vs. New Tax Regime comparison to optimize tax outflow',
      'House property, HRA, and savings interest reporting',
    ],
    documentsRequired: [
      'PAN, Aadhaar, and Form-16 from employer(s)',
      'Bank interest certificates and investment proofs',
    ],
  },
  {
    _id: 'svc-freelancer-itr',
    slug: 'freelancers-creators-itr',
    pillar: 'individual',
    title: 'Freelancers & Digital Creators',
    shortDesc:
      'Presumptive taxation under Section 44ADA, international client receipts, and GST threshold guidance.',
    audience: 'Independent consultants, developers, designers, and creators',
    scope: [
      'Section 44ADA presumptive taxation eligibility evaluation',
      'ITR-3 / ITR-4 preparation for professional receipts',
      'Foreign remittance reporting and export-of-services GST guidance',
      'Advance tax scheduling to avoid Section 234B/234C interest',
    ],
    documentsRequired: [
      'Annual bank statements and client invoice summaries',
      'Form 26AS / AIS and foreign inward remittance advice (if any)',
    ],
  },
  {
    _id: 'svc-business-prof-itr',
    slug: 'business-professional-income-itr',
    pillar: 'individual',
    title: 'Business & Professional Income',
    shortDesc:
      'Dedicated CA preparation for proprietors and professionals filing ITR-3 or ITR-4 with GST checks.',
    audience: 'Proprietors, doctors, architects, traders, and consultants',
    scope: [
      'Profit & Loss and Balance Sheet preparation for ITR-3',
      'Presumptive business filing (Section 44AD / 44ADA) under ITR-4',
      'Cross-verification of GST turnover against declared income',
      'Tax audit readiness and multi-year filing support',
    ],
    documentsRequired: [
      'Books of accounts or annual bank & GST summaries',
      'Business expense bills and asset purchase records',
    ],
  },
  {
    _id: 'svc-capital-gains-nri',
    slug: 'capital-gains-fno-nri-itr',
    pillar: 'individual',
    title: 'Capital Gains, F&O, Crypto (VDA) & NRI Filing',
    shortDesc:
      'Accurate STCG/LTCG schedules for stocks, mutual funds, property, F&O, crypto, and foreign assets.',
    audience: 'Active investors, traders, HNIs, and NRIs',
    scope: [
      'Equity, mutual fund, and real-estate capital gains calculation',
      'Futures & Options (F&O) and Virtual Digital Assets (VDA / Crypto)',
      'Foreign Assets Disclosure (Schedule FA) and DTAA guidance for NRIs',
      'Dedicated CA priority review and tax planning',
    ],
    documentsRequired: [
      'Broker tax P&L / capital gains statements and demat reports',
      'Property sale/purchase deeds (if claiming capital gains exemptions)',
      'Foreign income and overseas asset holding statements (if applicable)',
    ],
  },
];

export interface ProcessStep {
  _id: string;
  number: string;
  title: string;
  description: string;
  deliverableTitle: string;
  deliverableDetail: string;
  checkpoint: string;
}

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    _id: 'step-1',
    number: '01',
    title: 'Choose Your Service',
    description:
      'Select your ITR filing tier or business registration service—or search directly from our catalog to match your exact need.',
    deliverableTitle: 'Scope & Fee Confirmation',
    deliverableDetail:
      'Clear confirmation of applicable ITR plan or compliance scope along with upfront GST-inclusive pricing.',
    checkpoint: 'Basic, Elite, Premium, Ultimate or Business Services',
  },
  {
    _id: 'step-2',
    number: '02',
    title: 'Share Your Details',
    description:
      'Submit your Form-16, AIS/TIS, capital gains statements, or company KYC documents securely with your assigned coordinator.',
    deliverableTitle: 'Document Completeness Check',
    deliverableDetail:
      'Our team verifies all uploaded statements and flags any missing schedules or AIS entries early.',
    checkpoint: 'Role-restricted access within H J Tax Solutions Pvt Ltd',
  },
  {
    _id: 'step-3',
    number: '03',
    title: 'Expert Review',
    description:
      'Qualified Chartered Accountants compute tax liability, verify GST/AIS cross-checks, and share the draft for your review.',
    deliverableTitle: 'Computation Summary & Approval',
    deliverableDetail:
      'Review every schedule, deduction, and regime comparison transparently—nothing is filed without your approval.',
    checkpoint: 'CA-verified precision before statutory submission',
  },
  {
    _id: 'step-4',
    number: '04',
    title: 'Complete Your Filing',
    description:
      'Once approved, we complete your statutory filing, deliver official acknowledgement receipts, and guide e-verification.',
    deliverableTitle: 'Official Acknowledgement & Support',
    deliverableDetail:
      'Receive ITR-V / incorporation certificates and ongoing assistance for future filings or notices.',
    checkpoint: 'Organized records ready for assessments & banking',
  },
];

export interface ITRPlan {
  _id: string;
  id: 'basic' | 'elite' | 'premium' | 'ultimate';
  name: string;
  price: string;
  originalPrice?: string;
  taxNote: string;
  tagline: string;
  incomeLimit: string;
  incomeSources: string;
  features: string[];
}

export const ITR_PLANS: ITRPlan[] = [
  {
    _id: 'itr-basic',
    id: 'basic',
    name: 'Basic',
    price: '₹899',
    originalPrice: '₹1,299',
    taxNote: 'Inclusive of GST',
    tagline: 'Ideal for first-time filers and simple salaried tax cases.',
    incomeLimit: 'Salary up to ₹25 Lakhs',
    incomeSources: 'Salary, House Property & Interest Income',
    features: [
      'Single Form-16 handling & e-filing',
      'Auto-import of Form 26AS, AIS & TIS data',
      'House property & bank interest reporting',
      'Expert chat support during filing',
    ],
  },
  {
    _id: 'itr-elite',
    id: 'elite',
    name: 'Elite',
    price: '₹1,699',
    originalPrice: '₹2,499',
    taxNote: 'Inclusive of GST',
    tagline: 'Built for salaried professionals and growing investment portfolios.',
    incomeLimit: 'Salary up to ₹50 Lakhs',
    incomeSources: 'Everything in Basic + Capital Gains',
    features: [
      'Everything included in Basic plan',
      'Capital gains calculation (stocks, mutual funds & property)',
      'Multiple Form-16 consolidation support',
      'Detailed AIS / TIS & dividend verification',
    ],
  },
  {
    _id: 'itr-premium',
    id: 'premium',
    name: 'Premium',
    price: '₹2,299',
    originalPrice: '₹3,399',
    taxNote: 'Inclusive of GST',
    tagline: 'Designed for businesses, professionals, F&O traders, and crypto.',
    incomeLimit: 'Any total income',
    incomeSources: 'Elite + Business/Profession, F&O & Crypto (VDA)',
    features: [
      'Everything included in Elite plan',
      'Business & profession income (ITR-3 / ITR-4)',
      'Futures & Options (F&O) and Crypto / VDA reporting',
      'Foreign Assets Disclosure & dedicated CA priority review',
    ],
  },
  {
    _id: 'itr-ultimate',
    id: 'ultimate',
    name: 'Ultimate',
    price: '₹3,399',
    taxNote: 'Inclusive of GST',
    tagline: 'Comprehensive advisory for HNIs and global income taxpayers.',
    incomeLimit: 'Unlimited income',
    incomeSources: 'All domestic & Foreign Income sources',
    features: [
      'Everything included in Premium plan',
      'Foreign income reporting & global asset schedules',
      'Dedicated CA support & advanced tax planning',
      'Audit assistance & multi-year tax record management',
    ],
  },
];

export interface ExpertProfile {
  _id: string;
  name: string;
  credentials: string;
  role: string;
  specialties: string[];
  bio: string;
}

export const VERIFIED_EXPERTS: ExpertProfile[] = [
  {
    _id: 'exp-umesh',
    name: 'CA Umesh Kumar Jethani',
    credentials: 'Chartered Accountant · Founder',
    role: 'Founder & Chief Tax Expert',
    specialties: ['Direct Tax & LTCG', 'NRI & OCI Taxation', 'Tax Automation'],
    bio: 'Founder of ApkiReturn (H J Tax Solutions Pvt Ltd). Frequently quoted in The Economic Times on capital gains, clubbing rules, OCI property regulations, and ITR compliance.',
  },
  {
    _id: 'exp-himani',
    name: 'CA Himani Jethani',
    credentials: 'F.C.A.',
    role: 'Senior Chartered Accountant',
    specialties: ['Corporate Governance', 'GST & ROC Review', 'Statutory Compliance'],
    bio: 'Fellow Chartered Accountant overseeing return accuracy, corporate regulatory compliance, and direct-tax review quality across client filings.',
  },
  {
    _id: 'exp-ramesh',
    name: 'Ramesh Jethani',
    credentials: 'B.Com, M.Com, MBA, CFP',
    role: 'Financial & Tax Advisor',
    specialties: ['Personal Finance', 'MSME Structuring', 'Client Advisory'],
    bio: 'Certified Financial Planner bringing multidisciplinary finance, compliance planning, and MSME advisory support to individual and business clients.',
  },
];

export interface ArticleDocument {
  _id: string;
  slug: string;
  category: 'Income Tax' | 'GST' | 'Corporate Compliance' | 'Freelancers';
  readTime: string;
  title: string;
  excerpt: string;
  image: StaticImageData;
  content: string[];
}

export const ARTICLES_COLLECTION: ArticleDocument[] = [
  {
    _id: 'art-ais-gst',
    slug: 'ais-gst-cross-verification',
    category: 'Income Tax',
    readTime: '5 min read',
    title: 'AIS & GST Cross-Verification: Avoiding Automated Tax Mismatches',
    excerpt:
      'How the Income Tax Department’s expanded Annual Information Statement reconciles ITR turnover against GST returns.',
    image: taxConsultationImg,
    content: [
      'The Income Tax Department’s Annual Information Statement (AIS) now aggregates a wider financial footprint—including bank interest, equity and mutual fund transactions, foreign remittances, and business turnover declared under GST.',
      'For GST-registered businesses, professionals, and freelancers, turnover reported across GSTR-1 and GSTR-3B is cross-verified against Income Tax Return filings. Unreconciled differences between GST sales and ITR revenue can trigger automated compliance flags.',
      'Reconciling Form 26AS, AIS, TIS, and annual GST summaries before submission safeguards Input Tax Credit consistency and prevents avoidable statutory follow-ups.',
    ],
  },
  {
    _id: 'art-gst-filing',
    slug: 'timely-gstr-filing-itc-refunds',
    category: 'GST',
    readTime: '4 min read',
    title: 'Timely GSTR-1 & GSTR-3B Filing, Input Tax Credit & Refund Rules',
    excerpt:
      'Why disciplined monthly and quarterly GST compliance protects working capital refunds and prevents automated cancellations.',
    image: gstComplianceImg,
    content: [
      'Consistent GSTR-1 and GSTR-3B filing prevents late fees and interest while ensuring uninterrupted Input Tax Credit (ITC) flow for your B2B customers.',
      'Recent GST rules emphasize system-driven compliance monitoring—including automated registration suspension triggers for prolonged non-filing—alongside streamlined working capital refund workflows via Form GST RFD-01.',
      'Businesses handling Reverse Charge Mechanism (RCM) transactions or import of services should also review e-invoicing and documentation requirements periodically.',
    ],
  },
  {
    _id: 'art-roc-agm',
    slug: 'post-incorporation-first-agm-adt1',
    category: 'Corporate Compliance',
    readTime: '6 min read',
    title: 'Post-Incorporation Essentials: First AGM & Form ADT-1 Filing',
    excerpt:
      'A practical statutory roadmap for newly registered Private Limited Companies under the Companies Act.',
    image: businessIncorporationImg,
    content: [
      'Receiving a Certificate of Incorporation initiates mandatory statutory timelines under the Companies Act for every newly registered Private Limited Company.',
      'Core first-year requirements include appointing the first statutory auditor and filing Form ADT-1 with the Registrar of Companies (ROC), opening a corporate bank account, issuing share certificates, and conducting the First Annual General Meeting (AGM).',
      'Keeping annual ROC returns (AOC-4, MGT-7A) and Director KYC current from day one prevents additional government penalties and ensures investor due-diligence readiness.',
    ],
  },
  {
    _id: 'art-creators-44ada',
    slug: 'tax-planning-creators-freelancers-44ada',
    category: 'Freelancers',
    readTime: '5 min read',
    title: 'Tax Planning for Creators & Freelancers Under Section 44ADA',
    excerpt:
      'How digital creators, bloggers, and independent consultants structure presumptive taxation and GST compliance.',
    image: trademarkBrandImg,
    content: [
      'Independent consultants, designers, developers, and digital creators frequently combine domestic retainers, international invoices, and platform payouts.',
      'Eligible professionals may evaluate Section 44ADA presumptive taxation, declaring 50% of gross receipts as taxable income within statutory limits while keeping compliance straightforward.',
      'Monitoring aggregate turnover thresholds for GST registration and export-of-services documentation ensures smooth scaling without compliance surprises.',
    ],
  },
];

export interface TestimonialRecord {
  _id: string;
  context: string;
  quote: string;
  attribution: string;
  role: string;
}

export const TESTIMONIALS_COLLECTION: TestimonialRecord[] = [
  {
    _id: 'test-founder',
    context: 'Leadership Commitment',
    quote:
      'Our mission at ApkiReturn is simple: deliver Chartered Accountant accuracy and calm clarity across every personal tax return and business compliance filing.',
    attribution: 'CA Umesh Kumar Jethani',
    role: 'Founder & Chief Tax Expert · ApkiReturn (H J Tax Solutions Pvt Ltd)',
  },
  {
    _id: 'test-itr',
    context: 'Verified Client Feedback Theme · Individual Taxation',
    quote:
      'Across public customer reviews, clients highlight responsive CA guidance on ITR filing, thorough Form 26AS and capital gains verification, and clear communication throughout.',
    attribution: 'ApkiReturn Tax Practice Feedback',
    role: 'Salaried, Investor & NRI Filing Clients',
  },
  {
    _id: 'test-biz',
    context: 'Verified Client Feedback Theme · Business Compliance',
    quote:
      'Founders and MSMEs value having company incorporation, GST registration, and ongoing ROC compliances coordinated transparently under one dedicated professional team.',
    attribution: 'ApkiReturn Business Advisory Feedback',
    role: 'Startup, LLP & MSME Clients',
  },
];

export const SECURITY_SAFEGUARDS = [
  {
    _id: 'sec-1',
    title: 'Strict Document Confidentiality',
    description:
      'PAN, Aadhaar, Form-16, AIS/TIS, bank statements, and corporate KYC files are collected strictly to deliver the statutory engagement you request.',
  },
  {
    _id: 'sec-2',
    title: 'Controlled Advisory Access',
    description:
      'Client records remain restricted to assigned Chartered Accountants and compliance specialists at H J Tax Solutions Pvt Ltd, with zero third-party data resale.',
  },
  {
    _id: 'sec-3',
    title: 'Transparent Review & Consent',
    description:
      'Every tax computation and statutory draft is shared for your approval before filing, backed by explicit private-consultancy disclosures.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Which ApkiReturn ITR plan fits my income profile?',
    a: 'Basic (₹899 incl. GST) covers salaried income up to ₹25 Lakhs with house property and interest income. Elite (₹1,699) adds capital gains and multiple Form-16s up to ₹50 Lakhs. Premium (₹2,299) covers any income including business/profession, F&O, crypto/VDA, and foreign assets disclosure. Ultimate (₹3,399) serves HNIs and foreign income earners with advanced planning, audit assistance, and multi-year records.',
  },
  {
    q: 'Is ApkiReturn affiliated with the Income Tax Department or MCA?',
    a: 'No. www.apkireturn.com is owned and operated by H J Tax Solutions Pvt Ltd as an independent private consultancy platform and is not affiliated with or endorsed by any Government of India agency.',
  },
  {
    q: 'Can ApkiReturn handle both my company registration and ongoing GST/ROC filings?',
    a: 'Yes. Our Jaipur advisory desk supports Private Limited, LLP, OPC, and Partnership setup along with GST registration, GSTR-1/3B filings, annual ROC compliances, MSME Udyam, PAN/TAN, and Trademark registration.',
  },
];
