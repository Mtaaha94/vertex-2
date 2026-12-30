export interface EngagementModel {
  id: string;
  code: string;
  title: string;
  bestFor: string;
  description: string;
  includes: string[];
  ctaLabel: string;
}

export interface CostDriverItem {
  code: string;
  title: string;
  detail: string;
}

export interface TimelineFactorItem {
  code: string;
  title: string;
  detail: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'discovery',
    code: '01',
    title: 'Discovery & Consultation',
    bestFor: 'Validating technical feasibility, architecture, and scope before committing build capital',
    description:
      'A focused technical and product discovery engagement that clarifies system requirements, risks, integration constraints, and a realistic delivery roadmap.',
    includes: [
      'Stakeholder workshops and domain workflow mapping',
      'System architecture and technology stack recommendations',
      'Core UX wireframes and milestone breakdown',
      'Detailed implementation scope and delivery estimate',
    ],
    ctaLabel: 'Schedule Discovery Consultation',
  },
  {
    id: 'fixed-scope',
    code: '02',
    title: 'Fixed-Scope Projects',
    bestFor: 'Well-defined MVP launches, customer portals, and bounded system modernizations',
    description:
      'Milestone-driven engineering delivery against an agreed specification, timeline, and acceptance criteria—ideal when requirements and launch targets are clearly established.',
    includes: [
      'Dedicated product design and full-stack delivery',
      'Defined milestone deliverables and sprint demos',
      'Automated QA, security checks, and deployment pipeline',
      'Structured warranty and technical documentation handoff',
    ],
    ctaLabel: 'Request Scope Proposal',
  },
  {
    id: 'dedicated-team',
    code: '03',
    title: 'Dedicated Engineering Teams',
    bestFor: 'Growing software companies and enterprises scaling active product roadmaps',
    description:
      'Cross-functional engineers, architects, and designers integrated directly into your product workflow with full backlog agility and continuous delivery cadence.',
    includes: [
      'Senior frontend, backend, mobile, or AI specialists',
      'Direct integration with your product and CTO leadership',
      'Flexible sprint prioritization as market feedback evolves',
      'Consistent engineering standards and architectural oversight',
    ],
    ctaLabel: 'Discuss Team Structure',
  },
  {
    id: 'ongoing-partnership',
    code: '04',
    title: 'Ongoing Development Partnerships',
    bestFor: 'Long-term platform evolution, infrastructure stewardship, and continuous optimization',
    description:
      'Post-launch engineering continuity covering feature iterations, cloud optimization, dependency upgrades, and proactive system reliability improvements.',
    includes: [
      'Scheduled release cycles and technical debt prevention',
      'Performance tuning, security patching, and cloud monitoring',
      'Rapid response for operational enhancements',
      'Quarterly architecture and roadmap alignment reviews',
    ],
    ctaLabel: 'Explore Ongoing Partnership',
  },
];

export const ESTIMATION_DIRECT_ANSWER =
  'Software engineering costs and delivery timelines are never one-size-fits-all. Because every system differs in workflow complexity, integration dependencies, security controls, and team composition, The Apps Vertex provides tailored milestone estimates after reviewing your documented project requirements rather than publishing arbitrary flat-rate packages or guaranteed dates.';

export const COST_DRIVERS: CostDriverItem[] = [
  {
    code: '01',
    title: 'Project Scope & Complexity',
    detail:
      'Multi-tenant platforms, domain-specific state machines, real-time telemetry, or AI pipelines require deeper architectural design than straightforward CRUD workflows.',
  },
  {
    code: '02',
    title: 'Number of Features & User Roles',
    detail:
      'Each additional user portal, permission matrix, reporting view, and approval step expands frontend, API, and test-surface coverage.',
  },
  {
    code: '03',
    title: 'Third-Party Integrations',
    detail:
      'Connecting legacy ERPs, payment providers, identity directories (SSO), hardware devices, or regional compliance APIs adds adapter and contract-testing effort.',
  },
  {
    code: '04',
    title: 'UI/UX Design Requirements',
    detail:
      'Custom design systems, complex data-dense dashboards, interactive prototypes, and WCAG accessibility compliance shape design and frontend engineering scope.',
  },
  {
    code: '05',
    title: 'Security & Compliance Controls',
    detail:
      'Role-scoped authorization, encryption boundaries, immutable audit logs, regional data residency, and AI output verification require dedicated hardening.',
  },
  {
    code: '06',
    title: 'Infrastructure & Hosting Topology',
    detail:
      'High-availability clustering, Terraform infrastructure-as-code, container orchestration, and observability instrumentation affect setup and operating costs.',
  },
  {
    code: '07',
    title: 'Testing & Quality Assurance',
    detail:
      'Automated unit, API contract, end-to-end browser, load, and physical mobile device matrix testing directly influence release confidence and effort.',
  },
  {
    code: '08',
    title: 'Ongoing Maintenance & Evolution',
    detail:
      'Post-launch dependency patching, cloud monitoring, SLA support windows, and iterative feature roadmaps determine long-term stewardship requirements.',
  },
  {
    code: '09',
    title: 'Delivery & Engagement Model',
    detail:
      'Choosing a discovery workshop, milestone-based fixed scope, or embedded dedicated engineering team aligns resource commitment with how fixed or fluid your roadmap is.',
  },
];

export const TIMELINE_FACTORS: TimelineFactorItem[] = [
  {
    code: '01',
    title: 'Requirements Clarity',
    detail:
      'Well-documented user flows, edge cases, and acceptance criteria allow engineering sprints to begin immediately without mid-build architectural rework.',
  },
  {
    code: '02',
    title: 'Technical Complexity',
    detail:
      'Data migrations, offline mobile synchronization, real-time event processing, or AI evaluation benchmarks require structured engineering and validation cycles.',
  },
  {
    code: '03',
    title: 'Integration Dependencies',
    detail:
      'External vendor sandbox availability, legacy database documentation, and partner API rate limits or review gates often pace end-to-end verification.',
  },
  {
    code: '04',
    title: 'Team Capacity & Parallel Tracks',
    detail:
      'Running UI/UX, backend APIs, frontend, and mobile development in parallel—within coordination limits—affects overall calendar duration.',
  },
  {
    code: '05',
    title: 'Testing & Security Verification',
    detail:
      'User acceptance testing (UAT), load benchmarking, security reviews, and App Store / Google Play approval cycles add essential pre-release lead time.',
  },
  {
    code: '06',
    title: 'Client Feedback & Approval Cycles',
    detail:
      'Consistent stakeholder availability for sprint demos, design sign-offs, and domain edge-case clarifications keeps iteration velocity steady.',
  },
];

export interface FaqItem {
  id: string;
  category:
    | 'Software Development'
    | 'Timelines'
    | 'Engagement Models'
    | 'Technologies'
    | 'Security'
    | 'Support'
    | 'Collaboration';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Software Development',
    question: 'How do you approach greenfield product builds versus modernizing legacy software?',
    answer:
      'For greenfield builds, we start with domain modeling, architecture design, and a focused initial release scope. For legacy modernization, we map existing dependencies and data flows first, introducing modular replacements incrementally (strangler patterns) so daily business operations continue uninterrupted.',
  },
  {
    id: 'faq-2',
    category: 'Timelines',
    question: 'How are project timelines estimated before development begins?',
    answer:
      'We break initiatives down into concrete functional modules, third-party integration risks, and compliance requirements during discovery. Rather than giving arbitrary dates, we provide milestone-based estimates tied directly to defined deliverables.',
  },
  {
    id: 'faq-3',
    category: 'Engagement Models',
    question: 'Should we choose a fixed-scope project or a dedicated engineering team?',
    answer:
      'Fixed-scope engagements fit well when requirements, user flows, and integrations are well defined upfront. Dedicated engineering teams are better suited for evolving digital products where priorities shift based on customer adoption and ongoing roadmap experimentation.',
  },
  {
    id: 'faq-4',
    category: 'Technologies',
    question: 'How do you decide which technology stack to use for a project?',
    answer:
      'Stack recommendations depend on your performance profile, team hiring plans, regulatory environment, and existing infrastructure—not passing trends. We work across proven ecosystems including React, Next.js, Angular, Node.js, NestJS, Python, FastAPI, PostgreSQL, MongoDB, AWS, and Kubernetes.',
  },
  {
    id: 'faq-5',
    category: 'Security',
    question: 'What security practices are built into your engineering workflow?',
    answer:
      'We apply input schema validation, least-privilege access controls, encrypted transport and secrets management, dependency vulnerability checks in CI, and audit logging for sensitive actions. Who retains intellectual property and repository access is clearly defined in every agreement.',
  },
  {
    id: 'faq-6',
    category: 'Support',
    question: 'Do you provide post-launch support and long-term maintenance?',
    answer:
      'Yes. Following launch, clients can transition to an ongoing engineering partnership for continuous feature delivery, dependency updates, cloud reliability monitoring, and performance optimization—or receive complete documentation for an internal team handoff.',
  },
  {
    id: 'faq-7',
    category: 'Collaboration',
    question:
      'How do you collaborate with clients across the USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, and Oman?',
    answer:
      'We structure overlapping communication windows for live sprint reviews and architecture sessions, paired with asynchronous written updates, shared issue trackers, and clean repository visibility so stakeholders always know exact build status.',
  },
  {
    id: 'faq-8',
    category: 'Collaboration',
    question: 'Who owns the source code and intellectual property created during an engagement?',
    answer:
      'Ownership is defined by the signed engagement agreement. Agreed custom source code, architectural documentation, and project deliverables are assigned to the client upon milestone settlement. Pre-existing tools, reusable libraries, open-source dependencies, and third-party commercial software remain subject to their underlying licenses or agreement terms.',
  },
];

export interface DirectAnswerQa {
  id: string;
  question: string;
  answer: string;
  linkLabel: string;
  linkTo: string;
}

export const HOME_DIRECT_ANSWERS: DirectAnswerQa[] = [
  {
    id: 'home-qa-1',
    question: 'What is The Apps Vertex?',
    answer:
      'The Apps Vertex is an international software engineering and digital product development partner working with CTOs, CIOs, founders, and enterprise leaders across the USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, Oman, and global markets.',
    linkLabel: 'About The Apps Vertex',
    linkTo: '/about',
  },
  {
    id: 'home-qa-2',
    question: 'What software engineering services does The Apps Vertex offer?',
    answer:
      'The Apps Vertex provides 11 specialized capabilities: Web Application Development, Custom Software Development, Mobile Application Development, AI & Machine Learning, Enterprise Software & ERP, UI/UX Design, Backend & API Engineering, Data Engineering & Analytics, Cloud & DevOps Engineering, Blockchain Development, and Computer Vision Systems.',
    linkLabel: 'Explore All 11 Services',
    linkTo: '/services',
  },
  {
    id: 'home-qa-3',
    question: 'What business problems does The Apps Vertex solve?',
    answer:
      'We replace rigid spreadsheets and disconnected SaaS tools with tailored operational software, modernize aging monolithic ERP modules incrementally without downtime, connect field workers via offline-capable mobile apps, and automate manual document review with grounded AI pipelines.',
    linkLabel: 'View Architecture Prototypes',
    linkTo: '/projects',
  },
  {
    id: 'home-qa-4',
    question: 'Which technologies and cloud stacks do you support?',
    answer:
      'Our engineering teams deliver production systems across React, Next.js, Angular, TypeScript, Node.js, NestJS, Python, FastAPI, Django, React Native, Flutter, Kotlin, Swift, PostgreSQL, MongoDB, Redis, AWS, Docker, Kubernetes, Terraform, and Power BI.',
    linkLabel: 'Review Engineering FAQ',
    linkTo: '/faq',
  },
  {
    id: 'home-qa-5',
    question: 'How do businesses start a software project with The Apps Vertex?',
    answer:
      'Submit your scope, target capabilities, engagement model preference, and timeline through the Start a Project brief or Contact page. After reviewing your requirements, our technical leads schedule an architecture discovery session and deliver a milestone-based proposal.',
    linkLabel: 'Start a Project Brief',
    linkTo: '/start-a-project',
  },
  {
    id: 'home-qa-6',
    question: 'Which types of organizations does The Apps Vertex work with?',
    answer:
      'We partner with startup founders building validated MVPs, small and mid-market businesses (SMBs) replacing manual spreadsheets or fragmented SaaS tools, and enterprise CTOs, CIOs, and product leaders modernizing legacy platforms and cloud infrastructure.',
    linkLabel: 'Explore Engagement Models',
    linkTo: '/pricing',
  },
  {
    id: 'home-qa-7',
    question: 'How does The Apps Vertex differ from general software agencies?',
    answer:
      'Clients collaborate directly with senior architects from discovery through release, receive modular open-stack codebases with full client IP ownership upon milestone settlement, receive scope-validated milestone estimates instead of flat-rate guesswork, and see conceptual architecture prototypes clearly separated from verified production claims.',
    linkLabel: 'Review Delivery Principles',
    linkTo: '/about',
  },
  {
    id: 'home-qa-8',
    question: 'Where is The Apps Vertex located?',
    answer:
      'The Apps Vertex works remotely with businesses across the USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, Oman, and other global markets. A public office address is not currently listed. For company location and business inquiries, contact info@theappsvertex.com.',
    linkLabel: 'Contact The Apps Vertex',
    linkTo: '/contact',
  },
  {
    id: 'home-qa-9',
    question: 'How can I contact The Apps Vertex?',
    answer:
      'You can contact The Apps Vertex through the official website at https://theappsvertex.com or email info@theappsvertex.com. Use the Contact page or Start a Project form to share your requirements.',
    linkLabel: 'Contact Us',
    linkTo: '/contact',
  },
];

