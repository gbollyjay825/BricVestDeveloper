export type DevProject = {
  id: string;
  title: string;
  code: string;
  location: string;
  type: string;
  img: string | null;
  status: 'live' | 'funded' | 'kyc_pending' | 'draft' | 'completed';
  targetNgn: number;
  raisedNgn: number;
  investors: number;
  areaSqm: number;
  soldSqm: number;
  daysToClose: number | null;
  completion: string;
  currentPhase: string;
};

export const DEV_PROFILE = {
  companyName: 'Aldgate Congress',
  rcNumber: 'RC-1284773',
  type: 'Private Limited',
  founded: 2014,
  state: 'Lagos',
  tin: '21847362-0001',
  rating: 4.8,
  completed: 12,
  active: 4,
  totalRaised: 38_412_900_000,
  totalInvestors: 1_847,
  distributionsPaid: 2_104_500_000,
  devKycStatus: 'approved',
  lead: { name: 'Tunde Aluko', role: 'CFO & Director', email: 'tunde@aldgate.ng', phone: '+234 802 411 9020' },
  bank: { name: 'GTBank', acc: '••••4218', holder: 'Aldgate Congress Limited' },
};

export const DEV_PROJECTS: DevProject[] = [
  {
    id: 'lkw-01',
    title: 'Lekki Waterfront Residences',
    code: 'LKW',
    location: 'Lekki Phase 1, Lagos',
    type: 'Residential',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    status: 'live',
    targetNgn: 6_090_000_000,
    raisedNgn: 4_252_320_000,
    investors: 287,
    areaSqm: 4200,
    soldSqm: 3020,
    daysToClose: 41,
    completion: 'Q3 2027',
    currentPhase: 'Funding · 70%',
  },
  {
    id: 'ikt-02',
    title: 'Ikoyi Tower 88',
    code: 'IKT',
    location: 'Glover Road, Ikoyi',
    type: 'Commercial',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    status: 'funded',
    targetNgn: 18_920_000_000,
    raisedNgn: 18_404_000_000,
    investors: 612,
    areaSqm: 8800,
    soldSqm: 8560,
    daysToClose: 4,
    completion: 'Operational',
    currentPhase: 'Closing · 97%',
  },
  {
    id: 'vic-03',
    title: 'Victoria Mews Boutique',
    code: 'VIC',
    location: 'Akin Adesola, V.I.',
    type: 'Mixed Use',
    img: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80',
    status: 'live',
    targetNgn: 5_518_000_000,
    raisedNgn: 1_103_600_000,
    investors: 94,
    areaSqm: 3100,
    soldSqm: 620,
    daysToClose: 89,
    completion: 'Q1 2028',
    currentPhase: 'Funding · 20%',
  },
  {
    id: 'oni-04',
    title: 'Oniru Pavilion Block C',
    code: 'ONI',
    location: 'Oniru, Lagos',
    type: 'Residential',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    status: 'kyc_pending',
    targetNgn: 8_240_000_000,
    raisedNgn: 0,
    investors: 0,
    areaSqm: 5400,
    soldSqm: 0,
    daysToClose: null,
    completion: 'Q2 2028',
    currentPhase: 'BricVest compliance review',
  },
  {
    id: 'drf-05',
    title: 'Banana Island Villa',
    code: 'DRF',
    location: 'Banana Island, Lagos',
    type: 'Residential',
    img: null,
    status: 'draft',
    targetNgn: 12_000_000_000,
    raisedNgn: 0,
    investors: 0,
    areaSqm: 0,
    soldSqm: 0,
    daysToClose: null,
    completion: '—',
    currentPhase: 'Draft · 3 / 6 sections',
  },
  {
    id: 'cpd-06',
    title: 'Ajah Garden City Phase 1',
    code: 'CPD',
    location: 'Ajah, Lagos',
    type: 'Mixed Use',
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    status: 'completed',
    targetNgn: 4_200_000_000,
    raisedNgn: 4_200_000_000,
    investors: 342,
    areaSqm: 2800,
    soldSqm: 2800,
    daysToClose: 0,
    completion: 'Delivered Mar 2025',
    currentPhase: 'Yielding · H1 2026 payout due',
  },
];

export const MILESTONES = {
  'lkw-01': [
    { id: 'm1', title: 'Site clearance & geotech', date: '12 May 2025', status: 'complete', verified: true, photos: 6, desc: 'Vegetation cleared, geotech report submitted to LASBCA. SCC structural review approved.' },
    { id: 'm2', title: 'Foundation & piling works', date: '04 Sep 2025', status: 'complete', verified: true, photos: 12, desc: '184 deep-bore piles cast to 28m depth. CCTV pile inspection complete.' },
    { id: 'm3', title: 'Pile cap & raft foundation', date: '18 Dec 2025', status: 'complete', verified: true, photos: 9, desc: 'Raft foundation poured with 35MPa concrete. Curing complete.' },
    { id: 'm4', title: 'Superstructure · floors 1–8', date: '22 May 2026', status: 'in_progress', verified: false, photos: 4, desc: 'Currently casting floor 6. On schedule. Steel delivery confirmed for upper floors.' },
    { id: 'm5', title: 'Superstructure · floors 9–16', date: '15 Oct 2026', status: 'scheduled', verified: false, photos: 0, desc: 'Awaiting completion of floors 1–8.' },
    { id: 'm6', title: 'External works & curtain wall', date: 'Feb 2027', status: 'scheduled', verified: false, photos: 0, desc: 'Curtain wall sub-contractor: SchucoSA. Materials in port.' },
    { id: 'm7', title: 'Practical completion & handover', date: 'Q3 2027', status: 'scheduled', verified: false, photos: 0, desc: 'PC certificate target. C of O regularisation submitted.' },
  ],
};

export const DIRECTORS = [
  { id: 'd1', name: 'Tunde Aluko', role: 'CFO & Managing Director', share: 38, status: 'verified', bvn: 'verified', selfie: 'verified' },
  { id: 'd2', name: 'Folake Adebayo', role: 'Executive Director', share: 24, status: 'verified', bvn: 'verified', selfie: 'verified' },
  { id: 'd3', name: 'Chidi Okwuosa', role: 'Director (Operations)', share: 18, status: 'verified', bvn: 'verified', selfie: 'verified' },
  { id: 'd4', name: 'Babatunde Sowole', role: 'Non-Executive Director', share: 12, status: 'pending', bvn: 'verified', selfie: 'pending' },
  { id: 'd5', name: 'Emeka Iwu', role: 'Non-Executive Director', share: 8, status: 'verified', bvn: 'verified', selfie: 'verified' },
];

export const DEV_DOCUMENTS = [
  { id: 'cac', name: 'CAC Certificate of Incorporation', status: 'verified', date: '14 Mar 2026', size: '2.4 MB' },
  { id: 'mem', name: 'Memorandum & Articles (MEMART)', status: 'verified', date: '14 Mar 2026', size: '4.1 MB' },
  { id: 'red', name: 'REDAN Developer Licence', status: 'verified', date: '14 Mar 2026', size: '1.8 MB' },
  { id: 'tcc1', name: 'Tax Clearance 2025', status: 'verified', date: '02 Apr 2026', size: '0.9 MB' },
  { id: 'tcc2', name: 'Tax Clearance 2024', status: 'verified', date: '02 Apr 2026', size: '0.9 MB' },
  { id: 'tcc3', name: 'Tax Clearance 2023', status: 'verified', date: '02 Apr 2026', size: '0.8 MB' },
  { id: 'aml', name: 'EFCC / AML Declaration', status: 'verified', date: '02 Apr 2026', size: '0.4 MB' },
  { id: 'a25', name: 'Audited Accounts 2025', status: 'action_required', date: 'Due 31 May', size: '—' },
  { id: 'a24', name: 'Audited Accounts 2024', status: 'verified', date: '14 Mar 2026', size: '6.2 MB' },
];

export const DEV_INVESTORS = [
  { id: 'i1', initials: 'C.O.', loc: 'Lagos, NG', sqm: 18, share: 0.43, amt: 26_100_000, ccy: 'NGN', date: '12 Apr 2025', status: 'active' },
  { id: 'i2', initials: 'A.E.', loc: 'London, UK', sqm: 12, share: 0.29, amt: 17_400_000, ccy: 'GBP', date: '03 May 2025', status: 'active' },
  { id: 'i3', initials: 'O.N.', loc: 'Abuja, NG', sqm: 24, share: 0.57, amt: 34_800_000, ccy: 'NGN', date: '18 May 2025', status: 'active' },
  { id: 'i4', initials: 'F.A.', loc: 'Houston, US', sqm: 8, share: 0.19, amt: 11_600_000, ccy: 'USD', date: '24 Jun 2025', status: 'active' },
  { id: 'i5', initials: 'K.B.', loc: 'Lagos, NG', sqm: 6, share: 0.14, amt: 8_700_000, ccy: 'NGN', date: '01 Jul 2025', status: 'active' },
  { id: 'i6', initials: 'M.O.', loc: 'Toronto, CA', sqm: 14, share: 0.33, amt: 20_300_000, ccy: 'USD', date: '15 Jul 2025', status: 'active' },
  { id: 'i7', initials: 'S.E.', loc: 'Port Harcourt', sqm: 4, share: 0.10, amt: 5_800_000, ccy: 'NGN', date: '28 Jul 2025', status: 'pending' },
  { id: 'i8', initials: 'D.A.', loc: 'Dubai, AE', sqm: 22, share: 0.52, amt: 31_900_000, ccy: 'USD', date: '12 Aug 2025', status: 'active' },
];

export const DISTRIBUTIONS = [
  { id: 'p1', property: 'Lekki Waterfront Residences', period: 'H1 2026', amount: 882_900_000, perSqmNgn: 210_214, investors: 287, status: 'approved', date: '15 Jun 2026', evidence: 'rent_roll_h1_2026.pdf' },
  { id: 'p2', property: 'Ikoyi Tower 88', period: 'H1 2026', amount: 1_210_500_000, perSqmNgn: 137_557, investors: 612, status: 'processing', date: '15 Jun 2026', evidence: 'rent_roll_h1_2026.pdf' },
  { id: 'p3', property: 'Ajah Garden City Phase 1', period: 'H1 2026', amount: 220_500_000, perSqmNgn: 78_750, investors: 342, status: 'docs_required', date: '15 Jun 2026', evidence: null },
  { id: 'p4', property: 'Lekki Waterfront Residences', period: 'H2 2025', amount: 786_400_000, perSqmNgn: 187_238, investors: 244, status: 'completed', date: '15 Dec 2025', evidence: 'rent_roll_h2_2025.pdf' },
  { id: 'p5', property: 'Ikoyi Tower 88', period: 'H2 2025', amount: 1_087_300_000, perSqmNgn: 123_557, investors: 587, status: 'completed', date: '15 Dec 2025', evidence: 'rent_roll_h2_2025.pdf' },
];

export const DEV_NOTIFS = [
  { id: 'n1', type: 'review', title: 'Oniru Pavilion Block C', body: 'BricVest compliance has 2 questions on your title document.', ago: '2h', unread: true, tone: 'warn' },
  { id: 'n2', type: 'funding', title: 'Ikoyi Tower 88 · 97% raised', body: 'Closing in 4 days. ₦516M remaining across the wait-list.', ago: '5h', unread: true, tone: 'brand' },
  { id: 'n3', type: 'milestone', title: 'Action needed · Lekki', body: 'Upload photo evidence for "Superstructure · floors 1-8".', ago: '1d', unread: true, tone: 'warn' },
  { id: 'n4', type: 'payout', title: 'H1 2026 distribution approved', body: '₦882.9M for Lekki Waterfront released into escrow.', ago: '1d', unread: false, tone: 'success' },
  { id: 'n5', type: 'kyc', title: '2025 audited accounts due', body: 'Upload your 2025 audit before 31 May.', ago: '3d', unread: false, tone: 'warn' },
  { id: 'n6', type: 'investor', title: 'New investor · D.A.', body: 'Invested ₦31.9M (22 sqm) in Lekki Waterfront from Dubai.', ago: '1w', unread: false, tone: 'success' },
];

export const PROPERTY_KYC_STEPS = [
  { id: 'title', label: 'Land title', status: 'complete', desc: 'C of O · Deed of Assignment' },
  { id: 'survey', label: 'Survey & valuation', status: 'complete', desc: 'Surveyor report · NIESV valuation' },
  { id: 'plan', label: 'Approved building plan', status: 'complete', desc: 'LASBCA-approved drawings' },
  { id: 'fin', label: 'Financial model', status: 'current', desc: 'ROI projection & comparables' },
  { id: 'escrow', label: 'Escrow setup', status: 'pending', desc: 'Paystack / Flutterwave escrow' },
  { id: 'review', label: 'BricVest review', status: 'pending', desc: 'Compliance audit · 3–5 business days' },
];
