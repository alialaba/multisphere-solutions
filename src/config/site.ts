export const site = {
  name: 'Multisphere Solutions',
  legalName: 'Multisphere Solutions Ltd.',
  tagline: 'Knowledge. Solutions. Sustainable Impact.',
  description:
    'Multisphere Solutions Ltd. is a Nigeria-based professional services and consultancy company strengthening institutions, informing decisions and advancing sustainable development through research, consultancy, training and digital communication.',
  locale: 'en_GB',
  lang: 'en-GB',
  contact: {
    email: 'info@multispheresolutions.com',
    /** Display format; links use the digits (+234…). */
    phones: ['+234 803 767 0856', '+234 902 188 8529', '+234 916 118 9401'],
    address: 'Best-One Plaza, No. 1 Helen Ofoegbu Close, Pipeline Road, Ilorin, Kwara State, Nigeria',
    hours: 'Monday to Saturday, 9:00 am – 6:00 pm',
  } as { email: string; phones: string[]; address: string; hours: string },
  /** Profile URLs; empty entries are not rendered. */
  social: {
    linkedin: '',
    x: 'https://x.com/multispheresols',
    facebook: 'https://www.facebook.com/multispheresols',
    instagram: 'https://www.instagram.com/multispheresols',
  } as Record<'linkedin' | 'x' | 'facebook' | 'instagram', string>,
} as const;

/** tel: href for a Nigerian number written locally (0803…) or internationally. */
export const telHref = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('0') ? `+234${digits.slice(1)}` : digits}`;
};

export type ServiceSlug =
  | 'educational-consultancy'
  | 'research-data-policy'
  | 'training-human-capital'
  | 'hr-organisational-development'
  | 'digital-marketing-communication';

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Short label (chips, compact UI). */
  short: string;
  /** Lucide icon name. */
  icon: string;
  /** One line for menus and cards (~6–8 words). */
  tagline: string;
  /** Homepage "What we do" — first paragraph. Also used as meta description. */
  summary: string;
  /** Homepage "What we do" — second paragraph. */
  detail: string;
  /** Services page — introduction for this area. */
  intro: string;
  /** Services page — "Our services include". */
  offerings: ReadonlyArray<string>;
}

/** The five service areas. Peers, not a sequence — never number them. */
export const services: ReadonlyArray<Service> = [
  {
    slug: 'educational-consultancy',
    title: 'Educational Consultancy',
    short: 'Education',
    icon: 'graduation-cap',
    tagline: 'Planning, management and institutional performance.',
    summary:
      'We provide consultancy and advisory support to educational institutions and other organisations seeking to improve planning, management, institutional performance and educational outcomes.',
    detail:
      'Our services are designed to support effective decision-making, institutional development and the implementation of practical improvements.',
    intro:
      'We support educational institutions, education-focused organisations and stakeholders in improving educational planning, administration, teaching, learning and institutional performance.',
    offerings: [
      "Educational planning and policy advisory",
      "School management and administrative consultancy",
      "Curriculum development and instructional support",
      "Educational programme design and evaluation",
      "Institutional assessment and improvement planning",
      "Learning management systems and educational technology support",
      "Higher education systems development",
    ],
  },
  {
    slug: 'research-data-policy',
    title: 'Research, Data and Policy Support',
    short: 'Research & Policy',
    icon: 'chart-no-axes-combined',
    tagline: 'Evidence for informed decision-making.',
    summary:
      'We support organisations in generating, managing, analysing and communicating evidence for informed decision-making.',
    detail:
      'Our services include policy-oriented research, data support, research design, monitoring and evaluation, analytical reporting and knowledge dissemination.',
    intro:
      'We provide research and evidence-generation services that help organisations understand complex issues, evaluate interventions and make informed decisions.',
    offerings: [
      "Research design and methodological support",
      "Data collection, management and analysis",
      "Monitoring, evaluation and learning (MEL)",
      "Policy research and analysis",
      "Literature reviews and evidence synthesis",
      "Research reporting, documentation and communication, such as policy briefs, infographics, etc.",
    ],
  },
  {
    slug: 'training-human-capital',
    title: 'Training and Human Capital Development',
    short: 'Training',
    icon: 'presentation',
    tagline: 'Practical programmes that build lasting capability.',
    summary:
      'We design and deliver training and professional development programmes that strengthen individual competencies, organisational capabilities and institutional effectiveness.',
    detail:
      'Our capacity development approach emphasises practical learning, professional relevance and the application of knowledge to real-world challenges.',
    intro:
      'We design and deliver practical learning experiences that strengthen professional competence, leadership and organisational effectiveness.',
    offerings: [
      "Professional and executive training",
      "Leadership and management development",
      "Capacity-building workshops and seminars",
      "Research and data skills training",
      "Digital literacy and technology skills development",
      "Tailored training programmes for institutions and organisations",
    ],
  },
  {
    slug: 'hr-organisational-development',
    title: 'Human Resource and Organisational Development',
    short: 'People & Organisations',
    icon: 'users-round',
    tagline: 'People, systems and organisational capacity.',
    // NOTE: client copy kept verbatim; suggested edit flagged in Phase 3 notes.
    summary:
      'We support organisations in strengthening their change and people-management practices, and workforce development, performance systems and organisational capacity.',
    detail:
      'Our goal is to help organisations build capable teams, improve operational effectiveness and create conditions for sustainable growth.',
    intro:
      'We help organisations develop effective people-management practices, strengthen internal systems and create environments that support performance and growth.',
    offerings: [
      "Human resource management advisory",
      "Organisational assessment and development",
      "Workforce planning and development",
      "Performance management support",
      "Staff development and engagement",
      "Organisational policies and operational documentation",
    ],
  },
  {
    slug: 'digital-marketing-communication',
    title: 'Digital Marketing and Communication',
    short: 'Digital & Comms',
    icon: 'megaphone',
    tagline: 'Visibility, engagement and strategic communication.',
    summary:
      'We help organisations strengthen their digital presence, communicate their value and engage effectively with their audiences.',
    detail:
      'Our digital marketing services are designed to support visibility, audience engagement and strategic communication through appropriate digital channels, such as Meta platforms (i.e., Facebook, Instagram, WhatsApp), X, TikTok, LinkedIn, among others.',
    intro:
      'We support organisations in building their digital presence, communicating their value and engaging audiences through strategic and creative digital solutions.',
    offerings: [
      "Digital marketing strategy and consultancy",
      "Social media management",
      "Content development and management",
      "Brand communication and positioning",
      "Digital campaign planning and execution",
      "Website content and online visibility support",
    ],
  },
];

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
  /** One line shown in menus. */
  description?: string;
}

export interface NavItem extends NavLink {
  children?: ReadonlyArray<NavLink>;
}

export const nav: ReadonlyArray<NavItem> = [
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'About us', href: '/about', icon: 'compass', description: 'Profile, vision, mission and values.' },
      { label: 'Our team', href: '/about/team', icon: 'users-round', description: 'Board, consultants and associates.' },
      {
        label: 'Who we work with',
        href: '/about/who-we-work-with',
        icon: 'handshake',
        description: 'Sectors and how we partner.',
      },
    ],
  },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Impact', href: '/impact' },
  { label: 'Insights', href: '/insights' },
  { label: 'Media', href: '/media' },
  { label: 'Careers', href: '/careers' },
];
