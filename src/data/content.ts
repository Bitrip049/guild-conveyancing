// All long-form site copy lives here so pages stay presentational.

export type Service = {
  slug: string
  to: string
  title: string
  short: string
  hero: string
  summary: string
  features: string[]
  included: string[]
}

export const services: Service[] = [
  {
    slug: 'buying-property',
    to: '/conveyancing/buying-property',
    title: 'Buying Property',
    short: 'Expert guidance for residential purchases across SA & VIC. Fixed fee, no surprises.',
    hero: 'Buying Property in SA & VIC',
    summary:
      'First home buyer or seasoned investor — we guide you through every step of the purchase process with fixed-fee certainty. From contract review to settlement, every detail is handled with precision.',
    features: [
      'Expert contract and Form 1 / Section 32 review before you sign',
      'Comprehensive title, council, and certificate searches included',
      'Stamp duty and grant guidance for first home buyers',
      'Full settlement management through PEXA',
    ],
    included: [
      'Contract of Sale review',
      'Title & encumbrance searches',
      'Council & water rate certificates',
      'Settlement adjustments & coordination',
    ],
  },
  {
    slug: 'selling-property',
    to: '/conveyancing/selling-property',
    title: 'Selling Property',
    short: 'Bulletproof contracts and constant communication — from listing to settlement.',
    hero: 'Selling Property in SA & VIC',
    summary:
      'We draft bulletproof contracts, prepare your Section 7 or Section 32 statement, and manage your sale through to a smooth settlement — keeping you informed at every stage.',
    features: [
      'Expert contract drafting and vendor statement preparation',
      'Form 1 (SA) and Section 32 (VIC) prepared correctly the first time',
      'Coordination with agents, banks, and the buyer’s conveyancer',
      'Smooth, on-time settlement managed end to end',
    ],
    included: [
      'Contract of Sale drafting',
      'Form 1 / Section 32 statement',
      'Discharge of mortgage coordination',
      'Final settlement adjustments',
    ],
  },
  {
    slug: 'contract-review',
    to: '/conveyancing/contract-review',
    title: 'Contract Review',
    short: 'Comprehensive title, council, and certificate searches — all included in your fixed fee.',
    hero: 'Contract of Sale Review',
    summary:
      'Before you sign, have a licensed conveyancer review your Contract of Sale. We identify risks, special conditions, and obligations so you can proceed with complete confidence.',
    features: [
      'Detailed review of the Contract of Sale and all annexures',
      'Plain-English explanation of special conditions and obligations',
      'Identification of risks, easements, and encumbrances',
      'Advice before the cooling-off period expires',
    ],
    included: [
      'Full contract review',
      'Special conditions explained',
      'Cooling-off period advice',
      'Written summary of findings',
    ],
  },
  {
    slug: 'off-the-plan',
    to: '/conveyancing/off-the-plan',
    title: 'Off the Plan',
    short: 'Specialist guidance for off-the-plan purchases — sunset clauses, deposits, and more.',
    hero: 'Off the Plan Purchases',
    summary:
      'Off-the-plan purchases carry unique risks. We review developer contracts, explain sunset clauses and deposit protections, and guide you through to a confident settlement.',
    features: [
      'Review of developer contracts and disclosure statements',
      'Sunset clause and variation provisions explained',
      'Deposit and progress-payment protections reviewed',
      'Settlement managed when the property is complete',
    ],
    included: [
      'Developer contract review',
      'Sunset clause analysis',
      'Deposit protection check',
      'Settlement on completion',
    ],
  },
  {
    slug: 'property-transfers',
    to: '/conveyancing/property-transfers',
    title: 'Property Transfers',
    short: 'Family transfers, matrimonial transfers, and related-party transactions handled with care.',
    hero: 'Property Transfers',
    summary:
      'Whether transferring property between family members, following a separation, or restructuring ownership, we manage the legal process and registration with discretion and care.',
    features: [
      'Family and related-party transfers',
      'Matrimonial and separation transfers',
      'Change of ownership and trust restructures',
      'Title registration with Land Services SA / Land Use Victoria',
    ],
    included: [
      'Transfer documentation',
      'Stamp duty assessment',
      'Title searches',
      'Registration of transfer',
    ],
  },
]

export const processSteps = [
  {
    num: '01',
    title: 'Get Your Free Quote',
    desc: 'Complete our quick online form and receive a detailed fixed-fee quote within 30 seconds.',
  },
  {
    num: '02',
    title: 'Instruct Us',
    desc: "Accept your quote and we'll send your client agreement. No paperwork visits required.",
  },
  {
    num: '03',
    title: 'Contract & Searches',
    desc: 'We review or draft your contract, conduct all required searches, and advise you every step.',
  },
  {
    num: '04',
    title: 'Settlement',
    desc: 'We coordinate with all parties and manage your settlement through PEXA for a seamless result.',
  },
] as const

export const values = [
  {
    title: 'Precision',
    desc: 'Every document, every search, every deadline — handled with meticulous attention to detail.',
  },
  {
    title: 'Transparency',
    desc: "Fixed fees, clear communication, and no surprises. You'll always know where your matter stands.",
  },
  {
    title: 'Integrity',
    desc: 'We act in your best interests, always. Our loyalty is to our clients, not to agents or developers.',
  },
  {
    title: 'Care',
    desc: 'Buying or selling is one of life’s biggest moments. We guide you through it with genuine care.',
  },
] as const

export const whyGuild = [
  {
    title: 'Fixed Fee Guarantee',
    desc: 'Know your full conveyancing costs upfront. Searches and certificates passed on at cost with zero mark-up — no hidden charges, ever.',
  },
  {
    title: 'SA & VIC Specialists',
    desc: 'Deep expertise in South Australian and Victorian conveyancing law, from Form 1 to Section 32 and beyond. Dual-state, dual-licensed.',
  },
  {
    title: 'Licensed & Insured',
    desc: 'Licensed by Consumer & Business Services SA and the Business Licensing Authority of Victoria, with full professional indemnity insurance.',
  },
  {
    title: 'Transparent Communication',
    desc: "Guaranteed prompt responses. You'll always know exactly where your matter stands — no chasing, no silence.",
  },
  {
    title: 'Digital-First Convenience',
    desc: 'Digital settlements through PEXA, Australia’s leading e-conveyancing platform. No office visits required.',
  },
  {
    title: '30-Second Quote',
    desc: 'Complete our quick online form and receive a detailed, fixed-fee quote emailed to you in under 30 seconds.',
  },
] as const

export const testimonials = [
  {
    quote:
      'Guild Conveyancing made buying our first home completely stress-free. Every question was answered promptly and the fixed fee meant no nasty surprises at settlement.',
    name: 'Sarah M.',
    location: 'Norwood, SA',
  },
  {
    quote:
      'Professional, thorough, and genuinely caring. The team at Guild guided us through a complex property transfer with patience and expertise.',
    name: 'David K.',
    location: 'Melbourne, VIC',
  },
  {
    quote:
      'Clear pricing, fast responses, and a smooth settlement. We knew exactly where things stood the whole way through. Highly recommended.',
    name: 'Priya & Tom',
    location: 'Adelaide, SA',
  },
] as const

export type Faq = { q: string; a: string; category: string }

export const faqs: Faq[] = [
  {
    category: 'General',
    q: 'What is conveyancing?',
    a: 'Conveyancing is the legal process of transferring property ownership from one party to another. It covers contract preparation and review, title and certificate searches, financial adjustments, and the final settlement that legally completes the transaction.',
  },
  {
    category: 'General',
    q: 'Do I need a conveyancer or a solicitor?',
    a: 'For most standard residential property transactions, a licensed conveyancer is all you need — and is typically more cost-effective than a solicitor. For complex legal disputes a solicitor may be required, and we will tell you if that is the case.',
  },
  {
    category: 'General',
    q: 'When should I engage a conveyancer?',
    a: 'Engage a conveyancer as early as possible — ideally before you sign a Contract of Sale. We can review the contract during the cooling-off period (or before you make an offer) so you understand exactly what you are committing to.',
  },
  {
    category: 'Fees',
    q: 'What does fixed-fee conveyancing mean?',
    a: 'Our fixed fee means you know your full professional cost upfront, before you instruct us. Third-party search and certificate costs are passed on at cost with zero mark-up, so there are no surprises at settlement.',
  },
  {
    category: 'Fees',
    q: "What's included in your fixed fee?",
    a: 'Your fixed fee covers all of our professional conveyancing work — contract review or drafting, advice, document preparation, liaising with all parties, and full settlement management through PEXA. Government searches and certificates are passed on at cost.',
  },
  {
    category: 'Fees',
    q: 'Are there any hidden costs?',
    a: 'No. We pride ourselves on transparency. The only additional amounts are third-party disbursements (searches, certificates, and government fees), which we pass on at cost with no mark-up and itemise clearly for you.',
  },
  {
    category: 'Fees',
    q: 'Do I pay stamp duty?',
    a: 'Stamp duty (transfer duty) is a state government tax payable by the buyer on most property purchases. The amount depends on the purchase price and the state. We calculate your liability and any first home buyer concessions or exemptions you may be eligible for.',
  },
  {
    category: 'Process',
    q: 'How long does conveyancing take?',
    a: 'Most residential settlements occur 30 to 90 days after the contract is signed, depending on the agreed settlement date. We manage the timeline and keep you informed of every milestone along the way.',
  },
  {
    category: 'Process',
    q: 'What happens at settlement?',
    a: 'At settlement, the balance of the purchase price is paid, the title is transferred to the buyer, and keys are released. Today this happens digitally through PEXA — we coordinate with your bank and the other party so settlement completes seamlessly.',
  },
  {
    category: 'Process',
    q: 'Do I need to visit your office?',
    a: 'No. Our process is digital-first. We can handle your entire matter by phone, email, and secure online tools, with settlement completed electronically through PEXA. Evening and weekend appointments are available if you prefer to speak with us.',
  },
  {
    category: 'South Australia',
    q: 'What is a Form 1 in South Australia?',
    a: 'A Form 1 (Vendor’s Statement) is a legal disclosure document that sellers of SA property must provide to buyers. It discloses key information about the property and triggers the cooling-off period. We prepare and serve it correctly for vendors and review it for purchasers.',
  },
  {
    category: 'South Australia',
    q: 'What searches are required in SA?',
    a: 'Typical SA searches include the certificate of title, Land Services SA property interest reports, council rates and search certificates, and water and SA Water certificates. We order all the searches relevant to your property and include them in your quote.',
  },
  {
    category: 'Victoria',
    q: 'What is a Section 32 in Victoria?',
    a: 'A Section 32 (Vendor’s Statement) is a legal document that sellers of Victorian property must give to buyers before signing. It discloses title, financial, and planning information about the property. We prepare it for vendors and review it thoroughly for purchasers.',
  },
  {
    category: 'Victoria',
    q: 'What is the cooling-off period in VIC?',
    a: 'In Victoria, private-sale residential buyers generally have a 3-business-day cooling-off period after signing the contract, with some exceptions (such as auction purchases). We advise you on how the cooling-off period applies to your specific purchase.',
  },
  {
    category: 'Victoria',
    q: 'What is an Owners Corporation (Body Corporate) in VIC?',
    a: 'An Owners Corporation manages the common property of subdivided land such as apartments and units. If you are buying a property with an Owners Corporation, we review the owners corporation certificate covering fees, rules, insurance, and any special levies.',
  },
  {
    category: 'Digital',
    q: 'What is PEXA?',
    a: 'PEXA is Australia’s leading electronic conveyancing platform. It enables settlements to be completed digitally and securely, with funds and title transfers exchanged electronically. As a PEXA-certified practice, we settle your matter online for speed and certainty.',
  },
]

export type Resource = {
  title: string
  desc: string
  href?: string
  to?: string
  type: 'guide' | 'tool' | 'link'
}

export const resources: Resource[] = [
  {
    type: 'guide',
    title: "First Home Buyer's Guide to Conveyancing",
    desc: 'Everything a first home buyer needs to know about the conveyancing process in SA and VIC.',
    to: '/conveyancing/buying-property',
  },
  {
    type: 'guide',
    title: 'Preparing Your Property for Sale',
    desc: 'Legal steps to take before listing your property.',
    to: '/conveyancing/selling-property',
  },
  {
    type: 'guide',
    title: 'Off the Plan Purchases Explained',
    desc: 'Understand sunset clauses, deposits, and the risks of buying off the plan.',
    to: '/conveyancing/off-the-plan',
  },
  {
    type: 'tool',
    title: 'RevenueSA — Stamp Duty Calculator',
    desc: 'Estimate your stamp duty liability for a South Australian property purchase.',
    href: 'https://www.revenuesa.sa.gov.au/stampduty/stamp-duty-calculator',
  },
  {
    type: 'tool',
    title: 'State Revenue Office VIC — Duty Calculator',
    desc: 'Estimate your stamp duty liability for a Victorian property purchase.',
    href: 'https://www.sro.vic.gov.au/calculators/land-transfer-calculator',
  },
  {
    type: 'link',
    title: 'First Home Owner Grant — South Australia',
    desc: 'Check your eligibility for the First Home Owner Grant in SA.',
    href: 'https://www.revenuesa.sa.gov.au/grants-and-concessions/first-home-owners-grant',
  },
  {
    type: 'link',
    title: 'First Home Owner Grant — Victoria',
    desc: 'Check your eligibility for the First Home Owner Grant in VIC.',
    href: 'https://www.sro.vic.gov.au/first-home-owner',
  },
  {
    type: 'link',
    title: 'Land Services SA',
    desc: 'South Australia’s Torrens Title registry and property search provider.',
    href: 'https://www.landservices.com.au/',
  },
  {
    type: 'link',
    title: 'Land Use Victoria',
    desc: 'Victoria’s Torrens Title registry for land and property information.',
    href: 'https://www.land.vic.gov.au/',
  },
]

export type Area = {
  slug: string
  to: string
  state: string
  abbr: string
  city: string
  hero: string
  intro: string
  authority: string
  registry: string
  vendorDoc: string
  body: string
  highlights: { title: string; desc: string }[]
}

export const areas: Area[] = [
  {
    slug: 'south-australia',
    to: '/areas/south-australia',
    state: 'South Australia',
    abbr: 'SA',
    city: 'Adelaide',
    hero: 'Conveyancing in South Australia',
    intro:
      'Guild Conveyancing is your trusted SA conveyancing specialist — serving Adelaide and all of regional South Australia with fixed-fee certainty.',
    authority: 'Consumer & Business Services South Australia',
    registry: 'Land Services SA (Torrens Title system)',
    vendorDoc: 'Form 1 (Vendor’s Statement)',
    body: 'Guild Conveyancing is a specialist conveyancing practice licensed by Consumer and Business Services South Australia. We provide expert, fixed-fee conveyancing for buyers and sellers across Adelaide and all of regional SA — from Form 1 preparation to settlement through PEXA.',
    highlights: [
      { title: 'Form 1 Mastery', desc: 'Form 1 prepared, served, and reviewed correctly the first time.' },
      { title: 'Land Services SA', desc: 'All title searches, certificates, and registration managed for you.' },
      { title: 'Local Expertise', desc: 'Adelaide CBD to regional SA — we know South Australian property law.' },
    ],
  },
  {
    slug: 'victoria',
    to: '/areas/victoria',
    state: 'Victoria',
    abbr: 'VIC',
    city: 'Melbourne',
    hero: 'Conveyancing in Victoria',
    intro:
      'Guild Conveyancing is your trusted Victorian conveyancing specialist — serving Melbourne and all of regional Victoria with fixed-fee certainty.',
    authority: 'Business Licensing Authority of Victoria',
    registry: 'Land Use Victoria (Torrens Title system)',
    vendorDoc: 'Section 32 (Vendor’s Statement)',
    body: 'Guild Conveyancing is licensed by the Business Licensing Authority of Victoria. We provide expert, fixed-fee conveyancing for buyers and sellers across Melbourne and all of regional Victoria — from Section 32 statements to Owners Corporation reviews and PEXA settlement.',
    highlights: [
      { title: 'Section 32 Expertise', desc: 'Vendor statements prepared and reviewed with precision.' },
      { title: 'Land Use Victoria', desc: 'Title searches, certificates, and registration handled end to end.' },
      { title: 'Owners Corporation', desc: 'Body corporate certificates reviewed for apartments and units.' },
    ],
  },
]
