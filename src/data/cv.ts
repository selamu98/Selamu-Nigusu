export type ExperienceTrack = 'all' | 'partnerships' | 'leadership' | 'field';

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  orgAcronym?: string;
  location: string;
  period: string;
  track: Exclude<ExperienceTrack, 'all'>[];
  summary?: string;
  highlights: string[];
  sectors: string[];
  donors: string[];
}

export interface CompetencyItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface DonorGroup {
  category: string;
  description: string;
  partners: { code: string; name: string; focus: string }[];
}

export interface SectorItem {
  index: string;
  name: string;
  acronym: string;
  scope: string;
  context: string;
}

export const CV_PDF_URL =
  '/assets/aistudio/Selamu_Nigusu_Wondimu_updated_CV-NRC-Grants_manager_dca41e3a.pdf';

export const PROFILE = {
  fullName: 'Selamu Nigusu Wondimu',
  shortName: 'Selamu Nigusu Portfolio',
  monogram: 'SNW',
  headlineTitle: 'Grant Management, Programme Development & Partnership Leader',
  location: 'Addis Ababa, Ethiopia',
  mobility: 'Available for 20%–50% travel across operational areas',
  linkedinDisplay: 'linkedin.com/in/selamu-nigusu-84aba02b3',
  linkedinUrl: 'https://www.linkedin.com/in/selamu-nigusu-84aba02b3',
  emails: ['selamunigusu@gmail.com', 'Selamunigusu98@gmail.com'],
  phones: ['+251 910 983 372', '+251 913 705 032'],
  executiveProfile:
    'Humanitarian and development leader with over 13 years of hands-on experience, including 8+ years in senior managerial roles, managing grants, Partnership, Programs management, developing multi-donor proposals, and rolling out Project Cycle Management (PCM) systems across Ethiopia. Well-versed in institutional donor rules and compliance standards, including EU/ECHO, Sida, Norad, FCDO, UN agencies, & others donors, with extensive experience working in complex, displacement-affected contexts. Proven ability to bridge technical teams, finance, and field operations across Education, Protection, Livelihoods & Food Security (LFS) and WASH while mentoring staff under tight emergency timelines.',
  languages: [
    { language: 'English', proficiency: 'Fluent' },
    { language: 'Amharic', proficiency: 'Native' },
    { language: 'Afaan Oromo', proficiency: 'Native' },
  ],
  software: [
    'Grants Management Trackers',
    'Advanced MS Excel (Budgeting/Analysis)',
    'MS Word',
    'PCM Tools',
  ],
  relevantSkills: [
    'Team management',
    'Excellent personal organizational skills',
    'Strong communication, coordination & analytical skills both data and financial',
    'Working under pressure',
    'Excellent understanding of rules & regulations and context of Ethiopia',
  ],
};

export const KEY_FIGURES = [
  {
    value: '13+ yrs',
    label: 'Humanitarian & development experience across Ethiopia',
  },
  {
    value: '8+ yrs',
    label: 'Senior managerial & director-level leadership',
  },
  {
    value: '14',
    label: 'Institutional & UN partners actively engaged at PICDO',
  },
  {
    value: '30,800+',
    label: 'Vulnerable people reached through multi-year grants',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'eagle-consulting',
    index: '01',
    role: 'Senior Partnership Leader (Remote)',
    organization: 'Eagle Consulting Service Plc',
    location: 'Addis Ababa',
    period: 'Nov 01, 2026 – Present',
    track: ['partnerships'],
    highlights: [
      'Build strategic alliances and structure multi-partner consortia across humanitarian, development, and public institutions.',
      'Draft and negotiate teaming agreements, Memoranda of Understanding (MoUs), and joint programme frameworks.',
      'Advise senior leadership on donor alignment, institutional positioning, and partnership compliance.',
    ],
    sectors: ['Consortia', 'Institutional Positioning'],
    donors: ['Humanitarian', 'Development', 'Public Institutions'],
  },
  {
    id: 'picdo',
    index: '02',
    role: 'Partnership and Grants Manager',
    organization: 'Progress Integrated Community Development Organization',
    orgAcronym: 'PICDO',
    location: 'Addis Ababa',
    period: 'Nov 2025 – Present',
    track: ['partnerships', 'leadership'],
    highlights: [
      'Manage donor mapping, opportunity tracking, and end-to-end preparation of concept notes, grant proposals, and budgets.',
      'Coordinate cross-departmental proposal workflows to ensure compliance with donor guidelines and strict deadlines.',
      'Maintain grant tracking tools and capability profiles while advancing engagement with 14 institutional and UN partners.',
    ],
    sectors: ['Grants Management', 'Business Development'],
    donors: ['UN Agencies', 'Institutional Donors'],
  },
  {
    id: 'mis',
    index: '03',
    role: 'Programme Director',
    organization: 'Multi Integrated Support',
    orgAcronym: 'MIS',
    location: 'Addis Ababa',
    period: 'Jun 2024 – Nov 2025',
    track: ['leadership', 'partnerships'],
    highlights: [
      'Directed full-cycle grants management, humanitarian programme design, and narrative/financial donor reporting across complex emergency and recovery operations.',
      'Customized, rolled out, and socialized standardized PCM tools, grant trackers, and M&E frameworks across headquarters and field teams.',
      'Aligned internal financial, procurement, and reporting systems with institutional donor rules and national regulations.',
      'Led multidisciplinary teams, mediating competing operational priorities in high-stress emergency environments.',
      'Contributed to donor mapping, opportunity tracking, and end-to-end preparation of concept notes, grant proposals, and budgets.',
    ],
    sectors: ['Emergency Response', 'PCM Systems', 'M&E'],
    donors: ['Institutional Donors', 'National Regulations'],
  },
  {
    id: 'nexus-ethiopia',
    index: '04',
    role: 'Business Development and Partnership Advisor (Part-Time)',
    organization: 'Nexus Ethiopia',
    location: 'Addis Ababa',
    period: 'Jun 2024 – Oct 2025',
    track: ['partnerships'],
    highlights: [
      'Authored competitive multi-donor proposals, concept notes, and financial budgets tailored to EU, UN, and bilateral priorities.',
      'Mapped humanitarian-development-peace (HDP) nexus opportunities for displacement-affected and vulnerable communities.',
      'Coordinated multi-partner inputs and compiled comprehensive donor narrative and financial reports.',
    ],
    sectors: ['HDP Nexus', 'Displacement Response'],
    donors: ['EU', 'UN', 'Bilateral Donors'],
  },
  {
    id: 'aacfsa',
    index: '05',
    role: 'Program Manager / Deputy Director',
    organization: 'Almaz Ashene Children and Family Support Organization',
    orgAcronym: 'AACFSA',
    location: 'Addis Ababa',
    period: 'Mar 15, 2023 – Jun 2024',
    track: ['leadership', 'partnerships'],
    highlights: [
      'Managed child protection, ES/NFI, education, and family resilience grants, overseeing work plans, budget execution, and donor compliance.',
      'Led grant proposal writing and resource mobilization, translating community protection needs into structured donor applications.',
      'Supervised project staff, strengthened internal monitoring tools, and represented the organization in partner coordination forums.',
    ],
    sectors: ['Child Protection', 'ES/NFI', 'Education', 'Family Resilience'],
    donors: ['Institutional Donors'],
  },
  {
    id: 'bright-future-director',
    index: '06',
    role: 'Director',
    organization: 'Bright Future Ethiopia',
    location: 'Oromia',
    period: 'Jan 08, 2020 – Dec 2022',
    track: ['leadership'],
    highlights: [
      'Provided executive oversight for multi-year grants in WASH, Education, and Livelihoods & Food Security (LFS) reaching over 30,800 vulnerable people.',
      'Managed institutional donor relationships, financial accountability, and compliance reporting for European funding partners.',
      'Conducted regular field missions to operational areas to coach area teams and resolve implementation bottlenecks.',
    ],
    sectors: ['WASH', 'Education', 'Livelihoods & Food Security'],
    donors: ['European Funding Partners'],
  },
  {
    id: 'bright-future-area-manager',
    index: '07',
    role: 'Area Manager',
    organization: 'Bright Future Ethiopia',
    location: 'Oromia',
    period: 'Jan 08, 2018 – Jan 07, 2020',
    track: ['field', 'leadership'],
    highlights: [
      'Directed field-level resilience, WASH infrastructure, school construction, and VSLA livelihood programmes.',
      'Led joint planning, budget tracking, and reporting with zonal and woreda Disaster Risk Management, Education, and Finance bureaus.',
    ],
    sectors: ['WASH Infrastructure', 'Education', 'VSLA Livelihoods'],
    donors: ['Regional & Zonal Government Bureaus'],
  },
  {
    id: 'bright-future-social-worker',
    index: '08',
    role: 'Project Social Worker',
    organization: 'Bright Future Ethiopia',
    location: 'Oromia',
    period: 'Sep 2016 – Jan 07, 2018',
    track: ['field'],
    summary:
      'Frontline social work supporting vulnerable children, families, and community protection programming in Oromia prior to promotion to Area Manager.',
    highlights: [],
    sectors: ['Protection', 'Community Support'],
    donors: ['Bright Future Ethiopia Programmes'],
  },
  {
    id: 'world-vision',
    index: '09',
    role: 'Community Development Worker',
    organization: 'World Vision Ethiopia',
    location: 'Ethiopia',
    period: '2011 – March 2014',
    track: ['field'],
    highlights: [
      'Delivered grassroots protection, resilience, and multisectoral community programmes, managing field data collection, local committee capacity building, and stakeholder reporting.',
    ],
    sectors: ['Protection', 'Resilience', 'Multisectoral Programmes'],
    donors: ['World Vision Ethiopia'],
  },
];

export const CORE_COMPETENCIES: CompetencyItem[] = [
  {
    id: 'grants-compliance',
    index: '01',
    title: 'Grants & Compliance',
    description:
      'Command of institutional donor regulations, full-cycle grant trackers, financial accountability, and audit readiness across emergency and multi-year awards.',
    deliverables: [
      'EU/ECHO, Sida, Norad & FCDO compliance',
      'UN Agencies (UNHCR, IOM, UNICEF, WFP, OCHA/EHF, UN Women)',
      'Grant trackers & audit readiness',
    ],
  },
  {
    id: 'proposal-budgeting',
    index: '02',
    title: 'Proposal & Budgeting',
    description:
      'End-to-end stewardship of competitive funding applications linking community needs to defensible results frameworks, consortium agreements, and financial forecasts.',
    deliverables: [
      'Multi-donor proposals & concept notes',
      'Financial forecasting & Advanced Excel budgeting',
      'Logframes & consortium / teaming agreements',
    ],
  },
  {
    id: 'pcm-operations',
    index: '03',
    title: 'PCM & Operations',
    description:
      'Design, customization, and rollout of standardized Project Cycle Management systems bridging headquarters compliance with IDP and refugee field operations.',
    deliverables: [
      'PCM tool customization & roll-out',
      'IDP & refugee displacement contexts',
      'Education, ES/NFI, Protection, LFS & WASH',
    ],
  },
  {
    id: 'leadership-mediation',
    index: '04',
    title: 'Leadership & Mediation',
    description:
      'Steady cross-functional leadership aligning technical, finance, procurement, and field staff while mentoring teams under demanding emergency deadlines.',
    deliverables: [
      'Cross-team leadership & staff mentoring',
      'High-stress operational mediation',
      'Deadline management & capacity building',
    ],
  },
];

export const DONOR_GROUPS: DonorGroup[] = [
  {
    category: 'European & Bilateral Donors',
    description:
      'Direct experience aligning proposal design, financial accountability, procurement controls, and compliance reporting with European and bilateral rules.',
    partners: [
      { code: 'EU / ECHO', name: 'European Union & Civil Protection', focus: 'Emergency, recovery & multi-sector compliance' },
      { code: 'Sida', name: 'Swedish International Development Cooperation', focus: 'Long-term resilience & institutional reporting' },
      { code: 'Norad', name: 'Norwegian Agency for Development Cooperation', focus: 'Partnership frameworks & grant accountability' },
      { code: 'FCDO', name: 'Foreign, Commonwealth & Development Office', focus: 'Results-based budgeting & audit readiness' },
    ],
  },
  {
    category: 'United Nations Agencies & Pooled Funds',
    description:
      'Active engagement, capability profiling, donor mapping, and compliance alignment across humanitarian and development UN partners.',
    partners: [
      { code: 'UNHCR', name: 'UN Refugee Agency', focus: 'Refugee & displacement-affected contexts' },
      { code: 'IOM', name: 'International Organization for Migration', focus: 'IDP contexts, ES/NFI & emergency response' },
      { code: 'UNICEF', name: 'United Nations Children’s Fund', focus: 'Education, child protection & WASH' },
      { code: 'WFP', name: 'World Food Programme', focus: 'Livelihoods & food security (LFS)' },
      { code: 'OCHA / EHF', name: 'Ethiopia Humanitarian Fund', focus: 'Emergency proposals & rapid compliance' },
      { code: 'UN Women', name: 'UN Entity for Gender Equality', focus: 'Gender mainstreaming & rights-based programming' },
    ],
  },
];

export const SECTORS: SectorItem[] = [
  {
    index: '01',
    name: 'Education',
    acronym: 'EDU',
    scope: 'Multi-year grants, school construction, and education programming for vulnerable and displacement-affected children.',
    context: 'Bright Future Ethiopia · AACFSA · Multisectoral portfolios',
  },
  {
    index: '02',
    name: 'Protection & Child Protection',
    acronym: 'PROT',
    scope: 'Child protection, family resilience, community protection committees, rights-based programming, and PSEA.',
    context: 'AACFSA · World Vision Ethiopia · IDP/refugee contexts',
  },
  {
    index: '03',
    name: 'Livelihoods & Food Security',
    acronym: 'LFS',
    scope: 'VSLA livelihood programmes, household resilience, and multi-year food security grant oversight.',
    context: 'Bright Future Ethiopia · Nexus Ethiopia (HDP Nexus)',
  },
  {
    index: '04',
    name: 'Water, Sanitation & Hygiene',
    acronym: 'WASH',
    scope: 'WASH infrastructure delivery, executive oversight of multi-year grants, and joint planning with regional bureaus.',
    context: 'Bright Future Ethiopia · 30,800+ people reached',
  },
  {
    index: '05',
    name: 'Emergency Shelter & Non-Food Items',
    acronym: 'ES/NFI',
    scope: 'Emergency and displacement grant management, work plan execution, and strict donor compliance.',
    context: 'AACFSA · MIS Emergency & Recovery Operations',
  },
];

export const EDUCATION = [
  {
    degree: 'MSc in Project Planning and Management',
    institution: 'Debre Markos University (Joint Program with Yom Post Graduate College)',
    date: 'Nov 2020',
  },
  {
    degree: 'BA in Sociology and Social Anthropology',
    institution: 'Rift Valley University (RVU)',
    date: 'Nov 2010',
  },
];

export const CERTIFICATIONS = [
  'Grant Proposal Writing (ToT)',
  'Resource Mobilization & Fundraising (ToT)',
  'Project Management (ToT)',
  'Monitoring & Evaluation (ToT)',
  'Risk Management (ToT)',
  'Conflict-Sensitive Programming (ToT)',
  'Gender Mainstreaming (ToT)',
  'Rights-Based Approach & PSEA',
];
