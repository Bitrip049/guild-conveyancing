// Central site configuration — contact details, navigation, and brand facts.

export const site = {
  name: 'Guild Conveyancing',
  slogan: 'Mastery in Property Transfers',
  tagline: 'Property Conveyancers in South Australia & Victoria',
  description:
    'Expert, fixed-fee conveyancing across South Australia and Victoria — from contract to settlement with mastery and care.',
  phoneDisplay: '1300 GUILD 1',
  phone: '1300 484 531',
  phoneHref: 'tel:1300484531',
  email: 'info@guildconveyancing.com.au',
  emailHref: 'mailto:info@guildconveyancing.com.au',
  hours: 'Monday – Friday: 9:00am – 5:30pm',
  locations: ['Adelaide & regional SA', 'Melbourne & regional VIC'],
} as const

export type NavChild = { label: string; to: string; desc?: string }
export type NavItem = { label: string; to?: string; children?: NavChild[] }

export const nav: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Services',
    children: [
      {
        label: 'Buying Property',
        to: '/conveyancing/buying-property',
        desc: 'Residential purchases across SA & VIC',
      },
      {
        label: 'Selling Property',
        to: '/conveyancing/selling-property',
        desc: 'Contracts, Section 7 & 32, settlement',
      },
      {
        label: 'Contract Review',
        to: '/conveyancing/contract-review',
        desc: 'Expert review before you sign',
      },
      {
        label: 'Off the Plan',
        to: '/conveyancing/off-the-plan',
        desc: 'Off-the-plan purchase guidance',
      },
      {
        label: 'Property Transfers',
        to: '/conveyancing/property-transfers',
        desc: 'Family & related-party transfers',
      },
    ],
  },
  {
    label: 'Areas',
    children: [
      {
        label: 'South Australia',
        to: '/areas/south-australia',
        desc: 'Adelaide & all of regional SA',
      },
      {
        label: 'Victoria',
        to: '/areas/victoria',
        desc: 'Melbourne & all of regional VIC',
      },
    ],
  },
  {
    label: 'About',
    children: [
      { label: 'Our Story', to: '/about', desc: 'Who we are & our values' },
      { label: 'Why Guild', to: '/why-guild', desc: 'What sets us apart' },
      { label: 'Our Process', to: '/our-process', desc: 'From quote to settlement' },
    ],
  },
  { label: 'Resources', to: '/resources' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export const stats = [
  { num: '500+', label: 'Settlements Completed' },
  { num: 'SA & VIC', label: 'Licensed Jurisdictions' },
  { num: 'Fixed Fee', label: 'No Hidden Charges' },
  { num: '5★', label: 'Client Satisfaction' },
] as const

export const credentials = [
  'Licensed Conveyancer — Consumer & Business Services SA',
  'Licensed Conveyancer — Business Licensing Authority VIC',
  'PEXA Certified e-Conveyancing',
  'Professional Indemnity Insured',
] as const
