export type Capability = { title: string; teaser: string; items: string[] };
type Stage = {
  id: string;
  name: string;
  hint: string;
  title: string;
  description: string;
  cards: Capability[];
};
type ServiceExperience = {
  headline: [string, string];
  intro: string;
  action: string;
  journeyTitle: string;
  stages: Stage[];
  cta: string;
  audit?: { anchor: string; question: string; label: string };
};
export const experiences: Record<string, ServiceExperience> = {
  'regulatory-scientific-affairs': {
    headline: ['Complex regulations.', 'Clear direction.'],
    intro:
      'PHAGECON provides regulatory and scientific consultancy throughout the medicinal product lifecycle. From strategic guidance and dossier preparation to Marketing Authorisation submissions, market access and post-authorisation management, we support pharmaceutical companies across national and international markets.',
    action: 'Explore our regulatory activities',
    journeyTitle: 'Where are you in your product’s journey?',
    stages: [
      {
        id: 'plan',
        name: 'Plan',
        hint: 'Regulatory strategy & planning',
        title: 'Regulatory strategy & planning.',
        description:
          'Understand your product, your markets and the requirements ahead. Find the gaps early and define a clear regulatory direction.',
        cards: [
          {
            title: 'Strategic Planning for MA Submission',
            items: [
              'Comprehensive analysis of the product and market environment',
              'Market access advisory for commercial purposes',
              'Full analysis of all regulatory requirements applicable to each target country for the MA',
              'Intellectual property and intelligence gathering',
              'Mid-term strategy for global product growth and market maintenance',
            ],
            teaser: '',
          },
          {
            title: 'Gap Analysis of All Existing Documentation',
            items: [
              'Comprehensive review of all documentation requirements applicable to each target country for the MA submission',
              'Extended expert report and advice covering major and minor findings and all recommendations required for dossier compliance',
            ],
            teaser: '',
          },
        ],
      },
      {
        id: 'develop',
        name: 'Develop',
        hint: 'MA dossiers & documentation',
        title: 'Marketing Authorisation dossier development.',
        description:
          'Connect quality, safety and efficacy in documentation prepared for your procedure and your target authorities.',
        cards: [
          {
            title: 'Preparation of the MA dossier',
            items: [
              'Module 1 – product information texts, ERA, RUT, summary of Pharmacovigilance System, RMP',
              'Modules 2, 3, 4 and 5: expert reports, CMC development and study design consultancy to support quality, safety and efficacy',
              'PHAGECON can act as MAH and QPPV provider for specific procedures',
            ],
            teaser: 'Preparation of all documentation including:',
          },
          {
            title: 'Dossier preparation for submission',
            items: [
              'CTD paper dossier',
              'NeeS format',
              'eCTD format',
              'eCTD publishing expertise through a close partnership with EXTEDO',
            ],
            teaser: 'Documentation prepared in line with each NCA’s and client’s specific requirements:',
          },
        ],
      },
      {
        id: 'submit',
        name: 'Submit',
        hint: 'Submission to approval',
        title: 'Regulatory submissions & approval support.',
        description:
          'Keep your procedure moving with coordinated submissions, authority liaison and responses throughout the evaluation phase.',
        cards: [
          {
            title: 'Submission of MA dossier until approval',
            items: [
              'Dossier submission in different formats in the EU and emerging markets',
              'NCA liaison, slot booking and management of the evaluation phase',
              'Responses to regulatory authority queries and follow-up',
              'National phase management, including all applicable text translations and mock-up preparation',
            ],
            teaser: 'Holistic approach:',
          },
        ],
      },
      {
        id: 'launch',
        name: 'Launch',
        hint: 'Access & market entry',
        title: 'Product launch & market access.',
        description:
          'Bring together the commercial, regulatory and operational requirements that support your product launch.',
        cards: [
          {
            title: 'Product launch',
            items: [
              'Pricing and reimbursement',
              'Mock-up review',
              'Licence for product distribution',
              'Partner search for product distribution',
              'Preparation and review of promotional and educational materials',
              'Third-market entry after approval of MA in an EU country (Africa, Asia and South America)',
            ],
            teaser: '',
          },
        ],
      },
      {
        id: 'maintain',
        name: 'Maintain',
        hint: 'Post-authorisation',
        title: 'Post-authorisation lifecycle management.',
        description:
          'Stay ahead of change with regulatory intelligence, dossier consolidation and lifecycle support after authorisation.',
        cards: [
          {
            title: 'Post-MA maintenance activities',
            items: [
              'Regulatory variations and notifications',
              'MA renewals',
              'Line extension requests',
              'MAH transfers',
              'Sunset clause monitoring and management',
              'MA withdrawals',
              'Submission copies and duplicates for third parties',
            ],
            teaser:
              'We use regulatory intelligence to anticipate long-term variations and keep dossiers consolidated and compliant.',
          },
        ],
      },
    ],
    cta: 'How can we support your regulatory and scientific needs?',
  },
  pharmacovigilance: {
    headline: ['Patient safety.', 'Continuous commitment.'],
    intro:
      'In an increasingly demanding regulatory environment, PHAGECON provides integrated pharmacovigilance solutions to support full compliance across all stages of the product lifecycle. From the implementation of EU-compliant systems to the management of ongoing activities and specific regulatory requirements, we ensure a reliable and efficient approach to pharmacovigilance.',
    action: 'Explore our pharmacovigilance activities',
    journeyTitle: 'Explore our pharmacovigilance activities.',
    stages: [
      {
        id: 'set-up',
        name: 'Set up',
        hint: 'Systems & responsibilities',
        title: 'Build your pharmacovigilance system.',
        description:
          'A robust pharmacovigilance system is built on clearly defined safety roles, up-to-date documentation and procedures, and well-managed technical agreements.',
        cards: [
          {
            title: 'Complete PV system implementation',
            items: [
              'EU QPPV and Deputy and/or Local Contact Person for PV',
              '24/7/365 availability with access to a medical doctor',
              'PSMF preparation and maintenance',
              'SOPs and work instructions, including preparation and maintenance',
              'Preparation and management of technical agreements',
              'Safety Data Exchange Agreements',
            ],
            teaser: '',
          },
        ],
      },
      {
        id: 'monitor',
        name: 'Monitor',
        hint: 'Cases & safety signals',
        title: 'Maintain a clear view of your product’s safety profile.',
        description:
          'Bring together literature monitoring, case management and benefit–risk evaluation in your ongoing safety activities.',
        cards: [
          {
            title: 'PV Maintenance & Monitoring Activities',
            items: [
              'Worldwide/local literature monitoring',
              'Global & local ICSR/AER management',
              'Signal management',
              'Continuous safety profile monitoring and benefit-risk evaluation',
              'Periodic reconciliations',
              'Article 57-xEVMPD',
              'EudraVigilance Management',
            ],
            teaser: '',
          },
        ],
      },
      {
        id: 'support',
        name: 'Support',
        hint: 'Reporting & risk management',
        title: 'Specialised support for demanding situations.',
        description:
          'Access specialised support for aggregate reports, risk management plans and urgent safety measures.',
        cards: [
          {
            title: 'Ad hoc PV support activities',
            items: [
              'Preparation of aggregate reports including PSURs/PBRERs and ACO',
              'RMP and risk minimisation measures',
              'Urgent safety measures',
            ],
            teaser: '',
          },
        ],
      },
    ],
    cta: 'How can we support your pharmacovigilance needs?',
    audit: { anchor: 'pharmacovigilance', question: 'a pharmacovigilance', label: 'pharmacovigilance' },
  },
  'quality-assurance': {
    headline: ['Quality in your systems.', 'Confidence in your operations.'],
    intro:
      'PHAGECON supports organisations through a comprehensive range of quality assurance services, including technical documentation, training, compliance and liaison with competent authorities. Our expertise helps clients achieve certification, maintain compliance, and uphold the highest standards of quality, safety, and operational excellence.',
    action: 'Explore our quality assurance activities',
    journeyTitle: 'Explore our quality assurance activities.',
    stages: [
      {
        id: 'systems',
        name: 'QMS',
        hint: 'Development & improvement',
        title: 'Build quality into your organisation.',
        description:
          'Develop, manage and improve a quality management system that supports the way your organisation works.',
        cards: [
          {
            title: 'Develop your quality system',
            teaser: 'QMS development and implementation following GxP and ISO standards.',
            items: ['Development and implementation of QMS following GxP, ISO 9001 and ISO 13485 standards'],
          },
          {
            title: 'Review & improve',
            teaser: 'Review existing systems and identify opportunities for continuous improvement.',
            items: ['Review and continuous improvement of quality systems'],
          },
        ],
      },
      {
        id: 'authorisations',
        name: 'Licensing & Responsibilities',
        hint: 'Regulatory licensing & registration',
        title: 'Manage your licensing and registration requirements.',
        description:
          'Get support with GxP licensing and certification, product and company registrations, and technical oversight of your wholesale distribution activities.',
        cards: [
          {
            title: 'Responsible Person services',
            items: [
              'Technical Direction for Wholesale Distribution of Human Use and Veterinary Use Medicines',
              'Responsible Person for Medical Devices Wholesale Distribution',
            ],
            teaser: '',
          },
          {
            title: 'Products Registration',
            items: [
              'Registration & Certificates for Food Supplements and Cosmetics',
              'Registration of Food Supplements Companies',
            ],
            teaser: '',
          },
          {
            title: 'GxP licensing & certification',
            teaser: 'Licensing procedures for medicines and medical devices, with GxP certification support.',
            items: [
              'Management of licensing procedures for medicines and medical devices',
              'GxP certification support',
            ],
          },
        ],
      },
      {
        id: 'operations',
        name: 'Operations',
        hint: 'Daily QA support',
        title: 'Manage quality across your daily operations.',
        description:
          'Get practical support with day-to-day quality activities, from managing deviations and batch release to assessing product conformity and reviewing labelling.',
        cards: [
          {
            title: 'Operational quality support',
            items: [
              'Complaints and Deviations Management',
              'CAPA, Change Control and Risk Management',
              'Recalls and returns management',
              'Supplier and Customer Qualification',
              'Batch release and temperature excursion management',
              'Product Quality Review (PQR)',
              'Permitted Daily Exposure Report (PDE)',
            ],
            teaser: '',
          },
          {
            title: 'Conformity assessment',
            items: [
              'Food supplements and biocides: conformity assessment and artwork review',
              'Cosmetics: Product Information File (PIF) and labelling',
            ],
            teaser: '',
          },
        ],
      },
      {
        id: 'products',
        name: 'Medical Devices',
        hint: 'Regulatory compliance, representation & quality support',
        title: 'Meet your medical device compliance requirements.',
        description:
          'Get support with regulatory responsibilities, EU representation, technical documentation and registration for your medical devices.',
        cards: [
          {
            title: 'Regulatory Compliance and Representative Services',
            items: [
              'PRRC for Medical Devices Manufacturers and Authorised Representatives',
              'European Authorised Representative for non-EU Medical Devices Manufacturers',
            ],
            teaser: '',
          },
          {
            title: 'Quality & Regulatory Support',
            items: [
              'Technical Documentation',
              'EC Conformity Assessment & CE Marking',
              'Technical Reports (BEP/BER & CEP/CER)',
              'EUDAMED & SIDM Registration',
              'Risk Management according to ISO 14971',
            ],
            teaser: '',
          },
        ],
      },
    ],
    cta: 'How can we support your quality assurance needs?',
    audit: { anchor: 'quality', question: 'a quality assurance', label: 'quality' },
  },
  'good-manufacturing-practices': {
    headline: ['Quality in manufacturing.', 'Inspection readiness.'],
    intro:
      'PHAGECON supports ongoing GMP compliance through audits, inspection preparation, documentation and technical advice.',
    action: 'Explore our GMP activities',
    journeyTitle: 'Explore our GMP activities.',
    stages: [
      {
        id: 'prepare',
        name: 'EU Certification',
        hint: 'Inspection readiness',
        title: 'Prepare for regulatory inspections.',
        description:
          'PHAGECON supports your team before and during regulatory inspections as part of the EU GMP certification process.',
        cards: [
          {
            title: 'Inspection preparation & support',
            items: [],
            teaser:
              'Comprehensive guidance in preparation and support for inspections conducted by regulatory authorities.',
          },
        ],
      },
      {
        id: 'document',
        name: 'GMP Documentation',
        hint: 'Review & development',
        title: 'Develop and maintain your GMP documentation.',
        description:
          'PHAGECON prepares new GMP documents and reviews existing documentation in line with applicable regulatory requirements.',
        cards: [
          {
            title: 'GMP documentation review and development',
            items: [],
            teaser:
              'Preparation and revision of essential documents in accordance with regulatory requirements.',
          },
        ],
      },
      {
        id: 'validate',
        name: 'Technical & Scientific Support',
        hint: 'Validation & critical processes',
        title: 'Get technical guidance on critical manufacturing processes.',
        description:
          'PHAGECON provides technical and scientific advice on process validation, cleaning validation and other activities critical to GMP compliance.',
        cards: [
          {
            title: 'Validation & critical processes',
            items: [],
            teaser:
              'Expert guidance in specialised areas such as process validation, cleaning validation, and other critical compliance processes.',
          },
        ],
      },
      {
        id: 'importation',
        name: 'EU Importation & Batch Release',
        hint: 'Certification & testing',
        title: 'Manage EU importation and batch release.',
        description:
          'PHAGECON supports EU importation and batch release, from supply chain qualification and analytical method transfer to batch testing and certification by a Qualified Person (QP).',
        cards: [
          {
            title: 'Importation, certification and EU batch release',
            items: [
              'Submission of PHAGECON MIA as EU importation and QP batch certification site',
              'Issue of QP declaration',
              'Preparation of the product technical file',
              'Qualification of supply chain entities',
              'Analytical method transfer',
              'Importation activities',
              'QP batch certification activities',
              'EU/EEA batch testing upon importation',
              'Supply chain requalification activities',
              'Annual Product Quality Review (PQR)',
              'QP service',
            ],
            teaser: '',
          },
        ],
      },
    ],
    cta: 'How can we support your GMP needs?',
    audit: { anchor: 'gmp', question: 'an internal or external GMP', label: 'GMP' },
  },
  translations: {
    headline: ['Scientific precision.', 'Clear communication.'],
    intro:
      'PHAGECON provides clear, accurate translations of scientific and technical pharmaceutical documentation, preserving the intended meaning of the original text.',
    action: 'Explore our translation activities',
    journeyTitle: 'Explore our translation activities.',
    stages: [
      {
        id: 'documents',
        name: 'Documents',
        hint: 'Scientific & technical content',
        title: 'Translate the documents your work depends on.',
        description:
          'From product information to scientific articles, align the translation with its purpose and audience.',
        cards: [
          {
            title: 'Product information, marketing & quality documentation',
            items: [
              'Product information (SmPCs, PILs and labelling) for human and veterinary medicines, covering centralised procedures, the national phases of MRPs and DCPs, and export',
              'Promotional materials, e-details and pharmaceutical marketing documents',
              'Standard operating procedures, work instructions and quality manuals',
            ],
            teaser: '',
          },
          {
            title: 'Educational and scientific documents',
            items: [
              'Educational materials',
              'Reports',
              'Scientific articles',
              'Instructions for use (IFUs) for medical devices',
              'Other documents on request, subject to prior assessment',
            ],
            teaser: '',
          },
        ],
      },
      {
        id: 'terminology',
        name: 'Tools',
        hint: 'Tools & requirements',
        title: 'Keep terminology consistent.',
        description:
          'PHAGECON uses validated translation tools and established terminology resources to ensure accuracy and consistency across all translated documents.',
        cards: [
          {
            title: 'Translation tools & terminology',
            items: [
              'Validated computer-assisted translation (CAT) tools, including SDL Trados Studio, with access to translation memories',
              'Up-to-date access to EDQM Standard Terms',
              'Up-to-date access to MedDRA terminology',
              'Compliance with Blue Box requirements',
              'Compliance with QRD Requirements',
            ],
            teaser: '',
          },
        ],
      },
      {
        id: 'validation',
        name: 'Validation',
        hint: 'Quality & delivery',
        title: 'Support accuracy from source to delivery.',
        description:
          'Our translators have more than 10 years of experience in scientific and technical translation, including back translation.',
        cards: [
          {
            title: 'Scientific & technical validation',
            items: [],
            teaser:
              'Pharmacists and physicians review translations for accuracy and clarity, ensuring that the translated text preserves the meaning of the original.',
          },
          {
            title: 'Cost & delivery',
            items: [],
            teaser:
              'We offer cost-effective translation services and can accommodate tight deadlines, depending on the scope of the project.',
          },
        ],
      },
    ],
    cta: 'How can we support your translation needs?',
  },
  training: {
    headline: ['Specialised training.', 'Knowledge you can apply.'],
    intro:
      'PHAGECON offers training for pharmaceutical professionals and develops tailored programmes around each team’s priorities and the challenges they face in daily practice.',
    action: 'Explore our training programmes',
    journeyTitle: 'Explore our training options.',
    stages: [
      {
        id: 'programmes',
        name: 'Scheduled training',
        hint: 'Dates & registration',
        title: 'Find your next training session.',
        description:
          'Explore training opportunities for pharmaceutical professionals and find a session that matches your interests.',
        cards: [
          {
            title: 'Upcoming training sessions',
            items: [],
            teaser: 'Visit Events & Training for announced topics, dates and registration details.',
          },
        ],
      },
      {
        id: 'needs',
        name: 'Tailored training',
        hint: 'Team programmes',
        title: 'Training built around your team’s priorities.',
        description:
          'PHAGECON works with you to develop a training programme around the topics your team needs to address in its day-to-day work.',
        cards: [
          {
            title: 'Plan your team’s training',
            items: [],
            teaser:
              'Tell us what you want to cover, who will take part and when you would like the training to take place. We’ll discuss the options with you, taking your priorities and budget into account.',
          },
        ],
      },
    ],
    cta: 'Tell us what your team needs to learn.',
  },
  'tailored-services': {
    headline: ['Your specific challenge.', 'Our combined expertise.'],
    intro:
      'Integrated pharmaceutical consulting, shaped around your requirements, guidelines and expectations.',
    action: 'Explore our tailored services',
    journeyTitle: 'Explore our tailored services.',
    stages: [
      {
        id: 'capacity',
        name: 'Capacity',
        hint: 'Experience & flexibility',
        title: 'Bring the right experience to your project.',
        description:
          'Access knowledge built across projects and the flexibility to respond to changing requirements and timelines.',
        cards: [
          {
            title: 'Experience across businesses',
            teaser: 'Knowledge accumulated across project types, client profiles and business environments.',
            items: ['Knowledge accumulated across projects, client profiles and business environments'],
          },
          {
            title: 'Flexible professional capacity',
            teaser:
              'More than 50 professionals with flexibility to respond to changing requirements and tight deadlines.',
            items: [
              'A team of more than 50 professionals with flexibility to respond to changing project requirements and tight deadlines',
            ],
          },
        ],
      },
      {
        id: 'control',
        name: 'Control',
        hint: 'Cost & task management',
        title: 'Keep delivery and costs in view.',
        description:
          'Combine task control with formal reporting and continuing improvement throughout delivery.',
        cards: [
          {
            title: 'Cost-conscious delivery',
            teaser: 'Efficient delivery and strict cost control, including for large projects.',
            items: ['Efficient delivery and strict cost control, including for large projects'],
          },
          {
            title: 'Track tasks & improve',
            teaser: 'Formal, periodic reporting to track tasks and continuously improve efficiency.',
            items: ['Formal, periodic reports to track tasks and continuously improve project efficiency'],
          },
        ],
      },
      {
        id: 'expertise',
        name: 'Expertise',
        hint: 'Knowledge & second opinions',
        title: 'Bridge the expertise gaps in your team.',
        description:
          'Add specialist knowledge and experienced perspectives while keeping your team focused on its priorities.',
        cards: [
          {
            title: 'Extend your expertise',
            teaser:
              'Specialist support without increasing headcount, so your team can focus on development and innovation.',
            items: [
              'Specialist expertise without increasing your headcount',
              'Support that allows your team to focus on development, differentiation and innovation',
            ],
          },
          {
            title: 'Get another perspective',
            teaser: 'Second opinions from experienced consultants and a network of experts.',
            items: ['A second opinion from experienced consultants and a network of experts'],
          },
        ],
      },
      {
        id: 'network',
        name: 'Network',
        hint: 'Connected capabilities',
        title: 'Connect your project with wider capabilities.',
        description:
          'Bring together partners and specialists around the practical and regulatory needs of your project.',
        cards: [
          {
            title: 'A wide range of support',
            teaser: 'From printing DHPC letters to submitting ANDA procedures to the FDA.',
            items: ['Support from printing DHPC letters to submitting ANDA procedures to the FDA'],
          },
          {
            title: 'Expertise around your needs',
            teaser: 'Combine capabilities around the specific requirements of your project.',
            items: ['Expertise combined around the needs of your project'],
          },
        ],
      },
    ],
    cta: 'How can we support your project needs?',
  },
  audits: {
    headline: ['Independent assessment.', 'Practical improvement.'],
    intro:
      'PHAGECON conducts GMP, pharmacovigilance and quality audits to assess compliance, identify gaps and help you prepare for regulatory inspections.',
    action: 'Explore our audit services',
    journeyTitle: 'Explore our audit services.',
    stages: [
      {
        id: 'gmp',
        name: 'GMP Audits',
        hint: 'Manufacturing practices',
        title: 'Assess your manufacturing practices.',
        description:
          'Understand how your manufacturing activities align with Good Manufacturing Practice requirements.',
        cards: [
          {
            title: 'Internal & external GMP audits',
            items: [],
            teaser:
              'PHAGECON conducts internal and external audits to assess compliance with Good Manufacturing Practices (GMP).',
          },
        ],
      },
      {
        id: 'pharmacovigilance',
        name: 'Pharmacovigilance Audits',
        hint: 'Safety systems',
        title: 'Strengthen your pharmacovigilance system.',
        description:
          'Identify where your safety system needs attention through a review of your pharmacovigilance activities.',
        cards: [
          {
            title: 'Pharmacovigilance system audits',
            items: [],
            teaser:
              'PHAGECON assesses compliance with pharmacovigilance requirements and identifies opportunities to strengthen your safety system.',
          },
        ],
      },
      {
        id: 'quality',
        name: 'Quality Audits',
        hint: 'Quality systems',
        title: 'Prepare for your quality audit.',
        description:
          'Identify gaps in your quality system and prepare for an audit against the requirements that apply to your organisation.',
        cards: [
          {
            title: 'Quality audits & preparation',
            items: [
              'GxP audits',
              'ISO 9001 and ISO 13485 audits',
              'Audit preparation and support',
              'Gap analysis',
            ],
            teaser: '',
          },
        ],
      },
    ],
    cta: 'How can we support your audit needs?',
  },
};
export const science = {
  title: 'Scientific affairs. Evidence for market access.',
  description:
    'As demands to demonstrate product value continue to grow, PHAGECON provides technical and toxicological reports, medical writing and pharmacoeconomic support. We help substantiate product claims with consistent bibliographic evidence and support pricing and reimbursement processes that contribute to timely approvals and competitive market positioning.',
  cards: [
    {
      title: 'Technical and toxicological reports & medical writing',
      items: [
        'Environmental Risk Assessment (ERA) Reports',
        'Readability User Testing Reports: complete or bridging reports',
        'Pharmaceutical Non-clinical and Clinical Reports, supported by consistent bibliographic evidence and aligned with current good practices',
        'Expert report signatures',
        'Safety and efficacy reports comparing products',
      ],
      teaser: '',
    },
    {
      title: 'HTA & pharmacoeconomics',
      items: [
        'Advice on pricing and reimbursement procedures and measures applicable to NCAs for generic and non-generic medicines',
        'Annual and Exceptional Price Revision in accordance with the guidelines issued by the NCAs',
        'Pharmacotherapeutic reports',
      ],
      teaser: '',
    },
  ],
};
