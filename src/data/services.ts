import { BRAND } from '../config/brand.ts';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export type ServiceComparisonId = 'custom-software-vs-saas' | 'web-vs-mobile-application';

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  h1Title: string;
  category: string;
  featuredOnHome: boolean;
  summary: string;
  heroStatement: string;
  directAnswer: string;
  description: string;
  approachOverview: string;
  challenges: string[];
  deliverables: string[];
  useCases: string[];
  whenToConsider: string[];
  implementationConsiderations: string[];
  technologies: string[];
  process: Array<{ step: string; title: string; detail: string }>;
  faqs: ServiceFaq[];
  comparisonId?: ServiceComparisonId;
  relatedSlugs: string[];
  relatedInsightSlugs: string[];
  relatedProjectSlugs: string[];
  iconName:
    | 'Globe'
    | 'Code2'
    | 'Smartphone'
    | 'BrainCircuit'
    | 'Eye'
    | 'Building2'
    | 'Layers'
    | 'Server'
    | 'Database'
    | 'Cloud'
    | 'Blocks';
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-development',
    title: 'Web Application Development',
    shortTitle: 'Web Applications',
    seoTitle: `Web Application Development Services & SaaS Platforms | ${BRAND.name}`,
    seoDescription:
      'Web application development services for React, Next.js, and Angular SaaS products, B2B portals, and enterprise platforms.',
    h1Title: 'Web Application Development for SaaS & Enterprise Portals',
    category: 'Product Engineering',
    featuredOnHome: true,
    summary:
      'Responsive SaaS platforms and B2B portals engineered with typed APIs, accessible interfaces, and maintainable frontend architecture.',
    heroStatement: 'Resilient Web Platforms Built for Complex Workflows',
    directAnswer: `${BRAND.name} provides web application development services for companies that need secure SaaS products, customer portals, or operational dashboards. Our teams build with React, Next.js, Angular, and TypeScript, combining responsive interfaces with typed APIs, role-based access, accessibility, and performance budgets. The result is web software designed for your workflows, existing integrations, and long-term maintenance rather than a generic off-the-shelf interface.`,
    description:
      'We architect modern web applications using modular frontend frameworks, strongly typed APIs, and responsive interfaces tailored to demanding B2B and consumer workflows.',
    approachOverview:
      'Our web engineering approach prioritizes predictable component architecture, strict TypeScript contract enforcement between frontend and backend tiers, and measurable Core Web Vitals budgets from initial sprint to production.',
    challenges: [
      'Legacy monolithic frontends that slow down feature releases and degrade browser performance.',
      'Inconsistent UI architecture across multiple product modules and user roles.',
      'Accessibility, SEO, and internationalization gaps across global markets.',
    ],
    deliverables: [
      'Component-driven React, Next.js, or Angular application architecture',
      'Role-based portals with accessible, WCAG-aligned interfaces',
      'End-to-end automated testing and performance budgeting',
      'Technical documentation and clean handoff workflows',
    ],
    useCases: [
      'Multi-tenant B2B SaaS platforms with role-based dashboards and tenant isolation',
      'Customer, partner, and vendor self-service portals integrated with backend ERPs',
      'Real-time operational consoles for logistics, finance, and marketplace workflows',
      'Legacy web portal re-architectures into modern React or Next.js ecosystems',
    ],
    whenToConsider: [
      'Users need instant access across desktop and mobile browsers without app-store installation steps.',
      'Operational staff rely on data-dense tables, multi-pane consoles, filtering, and reporting workflows.',
      'An aging frontend slows down sprint velocity or fails modern Core Web Vitals and accessibility standards.',
    ],
    implementationConsiderations: [
      'Select rendering strategy early (SPA behind authentication vs. Next.js SSR/SSG for public discovery).',
      'Separate server-fetched cache state from UI interaction state to prevent synchronization bugs.',
      'Enforce route-level code splitting, strict TypeScript contracts, and keyboard/screen-reader semantics from sprint one.',
    ],
    technologies: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    process: [
      {
        step: '01',
        title: 'Product & Workflow Mapping',
        detail: 'Audit user journeys, latency targets, and browser compatibility requirements.',
      },
      {
        step: '02',
        title: 'Design System & State Architecture',
        detail: 'Establish reusable UI primitives, routing patterns, and predictable client state.',
      },
      {
        step: '03',
        title: 'Iterative Delivery & QA',
        detail: 'Build modular views integrated with typed APIs, automated tests, and accessibility checks.',
      },
      {
        step: '04',
        title: 'Deployment & Observability',
        detail: 'Ship to edge/CDN infrastructure with Core Web Vitals telemetry and error tracking.',
      },
    ],
    faqs: [
      {
        question: 'When should we choose React SPA vs. Next.js or Angular for a web application?',
        answer:
          'We recommend Next.js when public SEO, hybrid server rendering, or edge caching directly impacts growth; React SPAs when building dense authenticated SaaS consoles with dedicated API backends; and Angular for large teams standardizing on opinionated enterprise conventions.',
      },
      {
        question: 'Can you modernize an existing legacy frontend without halting product releases?',
        answer:
          'Yes. We introduce modular boundaries and route-by-route migration patterns so high-value workflows move onto modern TypeScript components incrementally without disrupting active users.',
      },
      {
        question: 'How do you maintain web performance and accessibility as features expand?',
        answer:
          'We enforce route-level code splitting, semantic HTML landmarks, keyboard navigation verification, and automated linting/build checks in CI pipelines before changes reach production.',
      },
    ],
    comparisonId: 'web-vs-mobile-application',
    relatedSlugs: ['ui-ux-design', 'backend-api-development', 'cloud-devops'],
    relatedInsightSlugs: ['building-scalable-web-applications', 'react-vs-angular-vs-nextjs'],
    relatedProjectSlugs: ['agritrade', 'fleetpulse'],
    iconName: 'Globe',
  },
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    seoTitle: `Custom Software Development Company | ${BRAND.name}`,
    seoDescription:
      'Bespoke custom software engineering tailored to your domain rules, legacy migrations, and multi-system integrations across global enterprises.',
    h1Title: 'Custom Software Development for Complex Operations',
    category: 'Core Engineering',
    featuredOnHome: true,
    summary:
      'Bespoke operational software and domain-specific platforms designed around your exact business rules rather than rigid off-the-shelf templates.',
    heroStatement: 'Purpose-Built Software Aligned With Your Operational Reality',
    directAnswer: `The Apps Vertex provides custom software development for organizations whose operational rules or integrations are not supported effectively by packaged applications. We create domain-specific web and backend systems, often replacing spreadsheet processes or connecting disconnected tools, with defined data ownership, API boundaries, and maintainable source repositories. Third-party products, reusable components, and open-source libraries remain subject to their applicable licenses or contractual terms.`,
    description:
      'When packaged tools create manual workarounds and fragmented spreadsheets, we engineer custom software systems modeled directly on your domain logic, compliance rules, and growth roadmap.',
    approachOverview:
      'Rather than forcing your operations into generic SaaS templates, we begin with domain discovery—modeling bounded contexts, clean database schemas, and modular vertical slices that your internal teams can own and evolve.',
    challenges: [
      'Off-the-shelf SaaS platforms forcing teams into disconnected manual processes.',
      'Vendor lock-in and inflexible licensing models as operational complexity grows.',
      'Data silos between internal operations, finance, and customer-facing portals.',
    ],
    deliverables: [
      'Domain-driven software architecture and technical specifications',
      'Modular full-stack application with clean API boundaries',
      'Legacy data migration and third-party system integrations',
      'Automated test suites and maintainable source repositories',
    ],
    useCases: [
      'Bespoke trading, procurement, and contract workflow engines with custom approval rules',
      'Replacing spreadsheet-heavy operational processes with auditable internal platforms',
      'Multi-system middleware unifying accounting, warehouse, and partner portals',
      'Greenfield proprietary software products built for commercial differentiation',
    ],
    whenToConsider: [
      'Packaged SaaS tools fail to support specialized pricing, approval, compliance, or industry rules.',
      'Staff spend hours reconciling exported CSVs between disconnected internal and vendor systems.',
      'Your organization wants contractual clarity over software roadmap control, project assets, source ownership, and data residency.',
    ],
    implementationConsiderations: [
      'Begin with bounded-context discovery to distinguish core proprietary workflows from commodity utilities.',
      'Design relational database schemas and state transitions cleanly before locking UI screens.',
      'Plan legacy data cleansing, parallel validation runs, and incremental user rollout schedules upfront.',
    ],
    technologies: ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Docker'],
    process: [
      {
        step: '01',
        title: 'Domain Discovery',
        detail: 'Interview operational stakeholders to map bottlenecks, edge cases, and business rules.',
      },
      {
        step: '02',
        title: 'Architecture Blueprint',
        detail: 'Define bounded contexts, database schemas, and security controls before coding.',
      },
      {
        step: '03',
        title: 'Phased Engineering',
        detail: 'Deliver working vertical slices in regular sprint cycles with transparent demos.',
      },
      {
        step: '04',
        title: 'Rollout & Evolution',
        detail: 'Support structured user onboarding, monitoring, and continuous feature expansion.',
      },
    ],
    faqs: [
      {
        question: 'How do we decide between custom software and buying an off-the-shelf SaaS tool?',
        answer:
          'Commodity workflows like standard payroll or email marketing usually belong in off-the-shelf SaaS. Custom software makes strong economic sense when proprietary workflows, specialized compliance rules, or fragmented multi-tool integrations create daily operational friction.',
      },
      {
        question: 'Who owns the source code and architectural documentation after delivery?',
        answer:
          'Ownership is governed by the signed engagement agreement. Under the engagement terms, clients retain ownership of agreed custom deliverables, including source code, database schemas, and project documentation, upon milestone settlement. Pre-existing tools, reusable libraries, open-source dependencies, and third-party software remain subject to their underlying licenses or agreement terms.',
      },
      {
        question: 'Can you integrate custom software with our existing databases and third-party APIs?',
        answer:
          'Yes. We design clean integration adapters, idempotent webhooks, and staged data migration scripts so new custom software coexists smoothly with your established systems.',
      },
    ],
    comparisonId: 'custom-software-vs-saas',
    relatedSlugs: ['enterprise-software', 'backend-api-development', 'web-development'],
    relatedInsightSlugs: ['modern-enterprise-software-architecture', 'designing-reliable-nodejs-apis'],
    relatedProjectSlugs: ['agritrade'],
    iconName: 'Code2',
  },
  {
    slug: 'mobile-development',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    seoTitle: `Mobile App Development Services: iOS & Android | ${BRAND.name}`,
    seoDescription:
      'Mobile app development services using React Native, Flutter, Kotlin, and Swift for iOS, Android, offline workflows, and secure API integration.',
    h1Title: 'iOS & Android Mobile Application Development',
    category: 'Mobile Engineering',
    featuredOnHome: true,
    summary:
      'Native and cross-platform iOS and Android applications engineered for offline resilience, fluid responsiveness, and secure device integration.',
    heroStatement: 'Reliable Mobile Experiences for Field Teams and End Users',
    directAnswer: `The Apps Vertex provides iOS and Android mobile app development for customer-facing and field-service products. We use native Swift or Kotlin and cross-platform React Native or Flutter when appropriate, integrating authentication, secure local data, mobile APIs, push notifications, GPS or camera features, and offline synchronization. Platform, device, and hardware requirements determine the recommended architecture and release approach.`,
    description:
      'From cross-platform React Native and Flutter applications to native Kotlin and Swift builds, we create mobile software designed for real-world network conditions and hardware capabilities.',
    approachOverview:
      'Mobile engineering requires designing for intermittent connectivity, battery budgets, and OS release cycles. We pair resilient local persistence and deterministic sync queues with clean native hardware bridges.',
    challenges: [
      'Maintaining feature parity and consistent UX across iOS and Android release cycles.',
      'Supporting field personnel in low-connectivity environments without data loss.',
      'Integrating biometrics, geolocation, camera capture, and secure token storage.',
      'Keeping push notification, real-time synchronization, and mobile API behavior reliable across network conditions.',
    ],
    deliverables: [
      'iOS and Android applications (React Native, Flutter, Kotlin, or Swift)',
      'Offline-first local persistence and background synchronization',
      'Encrypted authentication and push notification pipelines',
      'Secure mobile API integration, real-time features, and scalable client architecture',
      'App Store and Google Play release preparation',
    ],
    useCases: [
      'Offline-capable field inspection, safety audit, and technician dispatch mobile apps',
      'Customer-facing iOS and Android companion applications connected to SaaS backends',
      'Real-time logistics delivery, barcode scanning, and proof-of-capture workflows',
      'Cross-platform mobile rewrites unifying fragmented legacy native codebases',
      'FinTech account and transaction experiences with secure data handling',
      'Healthcare, logistics, retail, and education workflows for field or customer use',
    ],
    whenToConsider: [
      'Field crews, drivers, or inspectors work on job sites where cellular or Wi-Fi signals drop.',
      'Workflows depend directly on device camera capture, barcode/NFC scanning, GPS telemetry, or biometrics.',
      'Customer engagement depends on persistent native sessions and reliable push notifications.',
    ],
    implementationConsiderations: [
      'Evaluate React Native or Flutter vs. native Swift/Kotlin based on hardware depth and shared code velocity.',
      'Design idempotent sync endpoints with client-generated UUIDs so retries never create duplicate records.',
      'Account for Apple App Store and Google Play review requirements, privacy manifests, and OS upgrade testing.',
    ],
    technologies: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'REST APIs', 'GraphQL'],
    process: [
      {
        step: '01',
        title: 'Platform & Device Strategy',
        detail: 'Select native or cross-platform stack based on hardware, offline, and team needs.',
      },
      {
        step: '02',
        title: 'Mobile UX & Prototyping',
        detail: 'Design thumb-friendly flows, offline states, and platform-appropriate navigation.',
      },
      {
        step: '03',
        title: 'App Engineering & Device Testing',
        detail: 'Implement business logic, native bridges, and test across physical device tiers.',
      },
      {
        step: '04',
        title: 'Store Submission & Telemetry',
        detail: 'Configure crash reporting, staged rollouts, and continuous OS compatibility updates.',
      },
    ],
    faqs: [
      {
        question: 'Should we build with React Native / Flutter or native Swift and Kotlin?',
        answer:
          'React Native and Flutter deliver strong feature parity and shared velocity for most business and SaaS mobile products. Native Swift and Kotlin fit best when deep OS-level APIs, intensive media processing, or specialized hardware integrations dominate.',
      },
      {
        question: 'How do you prevent data loss when field workers lose internet connectivity?',
        answer:
          'We store queued actions and media references locally using encrypted device storage paired with idempotent client UUIDs and conflict-resolution sync handlers when connectivity resumes.',
      },
      {
        question: 'Do you support App Store and Google Play compliance and release setup?',
        answer:
          'Yes. We prepare release builds, provisioning profiles, privacy manifests, and crash telemetry pipelines to support smooth Apple App Store and Google Play submissions.',
      },
    ],
    comparisonId: 'web-vs-mobile-application',
    relatedSlugs: ['ui-ux-design', 'backend-api-development', 'web-development'],
    relatedInsightSlugs: ['building-scalable-web-applications', 'designing-reliable-nodejs-apis'],
    relatedProjectSlugs: ['apexsafety', 'fleetpulse'],
    iconName: 'Smartphone',
  },
  {
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & Machine Learning',
    seoTitle: `AI & Machine Learning Development Services | ${BRAND.name}`,
    seoDescription:
      'Applied AI and machine learning engineering: production LLM workflows, document automation, retrieval pipelines, and human-in-the-loop guardrails.',
    h1Title: 'Applied AI & Machine Learning Systems Engineering',
    category: 'Intelligent Systems',
    featuredOnHome: true,
    summary:
      'Practical machine learning pipelines, LLM workflow integration, computer vision, and document automation grounded in measurable utility.',
    heroStatement: 'Applied AI Engineering With Clear Operational Guardrails',
    directAnswer: `The Apps Vertex provides AI and machine learning development services for organizations automating document, knowledge, or operational workflows. Typical capabilities include grounded LLM integrations, retrieval pipelines, structured extraction, forecasting, anomaly detection, and human-review controls. We evaluate the data and feasibility first, then validate accuracy, latency, cost, fallback behavior, and downstream integration before deploying a probabilistic model in a production process.`,
    description:
      'We integrate large language models, retrieval architectures, predictive models, and computer vision into production software with strict evaluation, latency control, and human-in-the-loop verification.',
    approachOverview:
      'Every AI engagement begins with feasibility verification and evaluation baselines before writing production inference code—ensuring structured outputs, deterministic fallbacks, and transparent cost governance.',
    challenges: [
      'Unreliable AI prototypes that fail under production data variance or latency constraints.',
      'Lack of data governance, prompt versioning, or deterministic fallback paths.',
      'Manual document processing, triage, and visual inspection slowing operational teams.',
    ],
    deliverables: [
      'Production LLM integration with structured outputs and retrieval grounding',
      'Computer vision inspection and classification pipelines',
      'Automated evaluation harnesses and human-review workflows',
      'Secure model-serving APIs with cost and latency telemetry',
    ],
    useCases: [
      'Automated invoice, contract, and intake document extraction into structured schemas',
      'Internal knowledge retrieval systems grounded in verified company documentation',
      'Intelligent ticket classification, support triage, and routing workflows',
      'Forecasting, anomaly detection, and decision-support pipelines over warehouse data',
    ],
    whenToConsider: [
      'Staff process high volumes of unstructured PDFs, emails, contracts, or support tickets manually.',
      'Internal teams struggle to locate verified answers across fragmented enterprise documentation.',
      'Classical forecasting or anomaly detection over clean operational datasets can improve planning accuracy.',
    ],
    implementationConsiderations: [
      'Verify whether deterministic rules solve the problem more reliably before introducing probabilistic AI models.',
      'Establish golden evaluation datasets and schema validation before deploying model endpoints to users.',
      'Design confidence thresholds, citation checks, and human escalation queues to protect downstream data integrity.',
    ],
    technologies: ['Python', 'FastAPI', 'Machine Learning', 'LLM Integration', 'Computer Vision', 'PostgreSQL'],
    process: [
      {
        step: '01',
        title: 'Feasibility & Data Audit',
        detail: 'Validate whether AI adds measurable value and inspect available training or context data.',
      },
      {
        step: '02',
        title: 'Evaluation Baseline',
        detail: 'Define accuracy, latency, and safety benchmarks before building production pipelines.',
      },
      {
        step: '03',
        title: 'Pipeline & Guardrail Build',
        detail: 'Integrate model inference, validation schemas, and fallback logic into your app.',
      },
      {
        step: '04',
        title: 'Monitoring & Calibration',
        detail: 'Track output quality, drift, and token/compute efficiency in live operations.',
      },
    ],
    faqs: [
      {
        question: 'How do you keep LLM outputs reliable enough for business operations?',
        answer:
          'We enforce strict output schemas, retrieval grounding over verified sources, confidence thresholds, and human-in-the-loop review queues whenever an extraction falls below threshold.',
      },
      {
        question: 'Do we always need custom model training, or are foundation models sufficient?',
        answer:
          'Most operational document, triage, and retrieval workflows succeed faster with foundation models combined with structured prompting and domain indexing. Custom fine-tuning or classical ML is reserved for specialized forecasting or tight latency budgets.',
      },
      {
        question: 'How do you manage AI API costs and latency in production?',
        answer:
          'We log token consumption and response times per workflow, apply semantic or deterministic caching where valid, and route simpler classification tasks to lighter, faster model tiers.',
      },
    ],
    relatedSlugs: ['data-engineering', 'custom-software', 'backend-api-development'],
    relatedInsightSlugs: [
      'practical-ai-automation-for-businesses',
      'data-engineering-and-business-intelligence',
    ],
    relatedProjectSlugs: ['apexsafety'],
    iconName: 'BrainCircuit',
  },
  {
    slug: 'enterprise-software',
    title: 'Enterprise Software & ERP',
    shortTitle: 'Enterprise & ERP',
    seoTitle: `Enterprise Software & ERP Development Services | ${BRAND.name}`,
    seoDescription:
      'Modular enterprise software and custom ERP engineering with granular RBAC, audit logs, legacy integration bridges, and multi-entity governance.',
    h1Title: 'Enterprise Software & Custom ERP Platform Engineering',
    category: 'Enterprise Systems',
    featuredOnHome: true,
    summary:
      'Modular ERP, procurement, inventory, and multi-entity operational platforms built for governance, auditability, and cross-department scale.',
    heroStatement: 'Enterprise Platforms Engineered for Governance and Scale',
    directAnswer: `The Apps Vertex develops enterprise software and custom ERP systems for organizations that need to coordinate procurement, inventory, approvals, reporting, or multi-entity operations. Work typically includes role-based access, SSO, audit trails, database modeling, and integration with existing applications. We use modular modules and incremental migration patterns where replacing a legacy ERP all at once would create unacceptable operational risk.`,
    description:
      'We design and modernize multi-organization enterprise systems featuring fine-grained access control, approval workflows, immutable audit trails, and seamless integration with financial and logistics tools.',
    approachOverview:
      'We structure enterprise software around modular domain boundaries, strict ledger integrity, role-based access control, and incremental strangler-pattern migrations that avoid disruptive cutovers.',
    challenges: [
      'Fragmented legacy ERP modules requiring costly manual reconciliation.',
      'Complex multi-currency, multi-branch, and compliance audit requirements.',
      'Performance degradation as transaction volume and concurrent users expand.',
    ],
    deliverables: [
      'Custom ERP modules for inventory, procurement, and operations',
      'Granular RBAC, SSO integration, and comprehensive audit logging',
      'Legacy ERP integration bridges and ETL synchronization',
      'High-availability database modeling and disaster recovery architecture',
    ],
    useCases: [
      'Custom procurement, multi-warehouse inventory, and vendor approval platforms',
      'Multi-entity operational consolidation portals with branch-level permissions',
      'Incremental modernization of legacy monolithic ERP systems without downtime',
      'Compliance-ready audit trails and enterprise SSO/identity federation',
    ],
    whenToConsider: [
      'Multi-branch operations outgrow rigid legacy ERP modules or require heavy spreadsheet reconciliation.',
      'Compliance mandates verifiable audit trails, entity-scoped permissions, and enterprise SSO.',
      'Replacing an entire legacy ERP at once poses unacceptable operational cutover risk.',
    ],
    implementationConsiderations: [
      'Use strangler-pattern API and ETL bridges to replace painful modules incrementally without downtime.',
      'Model multi-entity tenant boundaries, currency precision, and append-only audit logs in the core database.',
      'Coordinate UAT and role permission matrices closely across finance, warehouse, and compliance stakeholders.',
    ],
    technologies: ['NestJS', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    process: [
      {
        step: '01',
        title: 'Enterprise Architecture Review',
        detail: 'Map organizational entities, compliance mandates, and upstream/downstream systems.',
      },
      {
        step: '02',
        title: 'Data & Permission Modeling',
        detail: 'Structure multi-tenant schemas, ledger integrity, and role-based policies.',
      },
      {
        step: '03',
        title: 'Modular Implementation',
        detail: 'Roll out core operational modules incrementally to minimize organizational disruption.',
      },
      {
        step: '04',
        title: 'Governance & Long-Term Support',
        detail: 'Maintain SLA-aligned observability, security patching, and roadmap upgrades.',
      },
    ],
    faqs: [
      {
        question: 'Can you modernize parts of an existing ERP without replacing the entire system at once?',
        answer:
          'Yes. Using incremental strangler patterns and clean API/ETL bridges, we modernize high-pain modules such as procurement, reporting, or field portals while keeping core accounting stable.',
      },
      {
        question: 'How do you handle multi-branch permissions and compliance audit trails?',
        answer:
          'We design relational permission models scoped by entity, branch, and role, paired with append-only audit logs capturing actor, timestamp, and before/after state transitions.',
      },
      {
        question: 'Do your enterprise builds support SSO and corporate identity providers?',
        answer:
          'Yes. We regularly integrate enterprise SAML 2.0, OpenID Connect, and OAuth 2.0 directory providers alongside least-privilege session controls.',
      },
    ],
    relatedSlugs: ['custom-software', 'data-engineering', 'cloud-devops'],
    relatedInsightSlugs: [
      'modern-enterprise-software-architecture',
      'data-engineering-and-business-intelligence',
    ],
    relatedProjectSlugs: ['agritrade', 'apexsafety'],
    iconName: 'Building2',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    seoTitle: `B2B Product UI/UX Design Services | ${BRAND.name}`,
    seoDescription:
      'Research-led UI/UX design, complex workflow prototyping, WCAG-aligned interfaces, and token-driven design systems built for web and mobile apps.',
    h1Title: 'Product UI/UX Design & Scalable Design Systems',
    category: 'Product Design',
    featuredOnHome: true,
    summary:
      'Research-backed product interfaces, information architecture, and scalable design systems crafted for clarity in complex digital products.',
    heroStatement: 'Systematic Product Design Built for Clarity and Adoption',
    directAnswer: `The Apps Vertex provides UI/UX design services for complex web and mobile products. Our process combines user and task analysis, information architecture, prototypes, accessibility-focused interaction design, and token-based design systems. It helps product teams validate workflows and edge states with stakeholders before implementation, while giving React, Angular, and mobile engineers clear responsive and interaction specifications.`,
    description:
      'Our design practice bridges user research and frontend engineering. We create clear information hierarchies, interactive prototypes, and token-driven design systems that translate directly into clean production code.',
    approachOverview:
      'We design around real operational tasks rather than decorative screens—pairing clear information architecture and interactive edge-state prototypes with component tokens built directly for engineering handoff.',
    challenges: [
      'Complex enterprise workflows overwhelming users with cluttered screens.',
      'Disconnected design handoffs that break down during frontend implementation.',
      'Inconsistent visual patterns across web and mobile product surfaces.',
    ],
    deliverables: [
      'User journey mapping, wireframes, and interactive prototypes',
      'Accessible multi-platform design systems and component specs',
      'Usability validation across primary personas and edge states',
      'Developer-ready tokens and interaction specifications',
    ],
    useCases: [
      'Redesigning dense B2B dashboards and multi-step operational workflows for clarity',
      'Establishing unified token-based design systems across web and mobile suites',
      'Interactive clickable prototypes to validate product direction prior to engineering build',
      'Accessibility and responsive layout remediation for enterprise portals',
    ],
    whenToConsider: [
      'Complex software workflows create high training overhead, user errors, or low feature adoption.',
      'Multiple product teams ship inconsistent buttons, forms, tables, and navigation patterns.',
      'Product leaders want interactive clickable validation before committing full-stack engineering budget.',
    ],
    implementationConsiderations: [
      'Specify empty, loading, validation-error, and restricted-permission states alongside ideal happy paths.',
      'Map design tokens (spacing, typography, contrast) directly to Tailwind or component-library variables.',
      'Validate keyboard tab order, color contrast, and touch targets against WCAG accessibility criteria.',
    ],
    technologies: ['Design Systems', 'WCAG Accessibility', 'Interactive Prototyping', 'Tailwind CSS', 'React'],
    process: [
      {
        step: '01',
        title: 'User & Task Analysis',
        detail: 'Clarify core user goals, mental models, and high-frequency operational tasks.',
      },
      {
        step: '02',
        title: 'Information Architecture',
        detail: 'Organize navigation, data density, and progressive disclosure across screens.',
      },
      {
        step: '03',
        title: 'Visual System & Prototyping',
        detail: 'Craft typography, contrast, component states, and interactive user flows.',
      },
      {
        step: '04',
        title: 'Engineering Collaboration',
        detail: 'Pair directly with frontend engineers to validate responsive and motion fidelity.',
      },
    ],
    faqs: [
      {
        question: 'Can we engage your UI/UX team for product discovery and prototyping before full development?',
        answer:
          'Yes. Discovery design sprints produce validated user flows, interactive prototypes, and component specifications that eliminate ambiguity before engineering commitments.',
      },
      {
        question: 'How do you ensure designs translate cleanly into React, Angular, or mobile code?',
        answer:
          'Our designers work alongside frontend engineers using shared design tokens, responsive grid rules, and documented empty, loading, error, and permission states.',
      },
      {
        question: 'Do your UI/UX deliverables account for accessibility standards?',
        answer:
          'Yes. We design contrast ratios, focus states, readable typographic scales, and form error patterns aligned with WCAG accessibility guidelines.',
      },
    ],
    relatedSlugs: ['web-development', 'mobile-development', 'custom-software'],
    relatedInsightSlugs: ['building-scalable-web-applications', 'react-vs-angular-vs-nextjs'],
    relatedProjectSlugs: ['agritrade'],
    iconName: 'Layers',
  },
  {
    slug: 'backend-api-development',
    title: 'Backend & API Engineering',
    shortTitle: 'Backend & APIs',
    seoTitle: `Backend & API Development Services | Node.js & FastAPI | ${BRAND.name}`,
    seoDescription:
      'Fault-tolerant Node.js, NestJS, and FastAPI backend engineering, versioned REST and GraphQL APIs, event queues, and secure third-party integrations.',
    h1Title: 'Backend Systems & High-Reliability API Engineering',
    category: 'Systems Architecture',
    featuredOnHome: true,
    summary:
      'Fault-tolerant backend services, REST and GraphQL APIs, event-driven pipelines, and secure third-party integrations built for high reliability.',
    heroStatement: 'Dependable Server Architecture and High-Throughput APIs',
    directAnswer: `The Apps Vertex provides backend and API engineering for web, mobile, SaaS, and partner integrations. We build Node.js, NestJS, Python, FastAPI, REST, and GraphQL services with runtime validation, authentication, authorization, idempotency, queues, caching, and observable failure handling. Architecture decisions account for expected concurrency, database limits, external dependencies, and the integration patterns already used by an organization.`,
    description:
      'We build the foundational services powering web, mobile, and partner ecosystems—prioritizing predictable latency, idempotent integrations, schema discipline, and thorough observability.',
    approachOverview:
      'Reliable backends depend on contract-first runtime validation, bounded database pooling, idempotent write handling, and structured request tracing across synchronous APIs and background workers.',
    challenges: [
      'Brittle API endpoints causing cascading failures across dependent clients.',
      'Unindexed database queries and unbuffered spikes under peak traffic.',
      'Lack of automated contract testing, rate limiting, and structured logging.',
    ],
    deliverables: [
      'Node.js, Express, NestJS, FastAPI, or Django service architectures',
      'Versioned REST/GraphQL APIs with OpenAPI documentation',
      'Asynchronous job queues, webhooks, and caching layers',
      'Automated integration tests, rate limiting, and structured telemetry',
    ],
    useCases: [
      'Public and partner-facing REST or GraphQL API platforms with OpenAPI specs',
      'High-concurrency webhook ingestion, async worker queues, and payment/ERP integrations',
      'Decomposing slow database bottlenecks through indexing and Redis caching layers',
      'Unified API gateways serving web, mobile, and external enterprise consumers',
    ],
    whenToConsider: [
      'Multiple web, mobile, and B2B partner clients need a unified, well-documented API layer.',
      'Traffic spikes, slow queries, or webhook retries cause duplicate writes or cascading downtime.',
      'Backend business logic needs stronger authorization checks, validation contracts, and tracing.',
    ],
    implementationConsiderations: [
      'Validate ingress payloads at runtime, sanitize queries with parameterization, and enforce least-privilege RBAC.',
      'Use idempotency keys, explicit downstream timeouts, and worker queues for slow or external network calls.',
      'Pair database query plans and connection pooling with Redis caching only after profiling real bottlenecks.',
    ],
    technologies: ['Node.js', 'Express.js', 'NestJS', 'Python', 'FastAPI', 'Django', 'PostgreSQL', 'Redis'],
    process: [
      {
        step: '01',
        title: 'Contract & Throughput Design',
        detail: 'Define API schemas, concurrency expectations, and failure-isolation boundaries.',
      },
      {
        step: '02',
        title: 'Storage & Caching Architecture',
        detail: 'Model relational or document stores with indexing and Redis caching strategies.',
      },
      {
        step: '03',
        title: 'Service Build & Security Hardening',
        detail: 'Implement input validation, auth middleware, idempotency, and automated tests.',
      },
      {
        step: '04',
        title: 'Load Testing & Monitoring',
        detail: 'Verify latency under load and instrument tracing, metrics, and alert thresholds.',
      },
    ],
    faqs: [
      {
        question: 'When do you recommend Node.js/NestJS versus Python/FastAPI for backend services?',
        answer:
          'Node.js and NestJS pair naturally with TypeScript full-stack teams and high-concurrency I/O services. Python with FastAPI or Django excels when backends closely integrate with data pipelines, scientific computing, or ML model serving.',
      },
      {
        question: 'How do you protect APIs against duplicate writes, bursts, and invalid payloads?',
        answer:
          'We implement strict runtime schema validation, rate limiting, explicit timeouts, idempotency keys on mutating endpoints, and queue-backed retry policies.',
      },
      {
        question: 'Do you provide API documentation and automated integration test coverage?',
        answer:
          'Yes. Every service ships with structured OpenAPI/Swagger or typed schema specs alongside automated integration tests covering authentication, permissions, and failure paths.',
      },
    ],
    relatedSlugs: ['cloud-devops', 'enterprise-software', 'web-development'],
    relatedInsightSlugs: ['designing-reliable-nodejs-apis', 'modern-enterprise-software-architecture'],
    relatedProjectSlugs: ['agritrade', 'fleetpulse'],
    iconName: 'Server',
  },
  {
    slug: 'data-engineering',
    title: 'Data Engineering & Analytics',
    shortTitle: 'Data & Analytics',
    seoTitle: `Data Engineering & Analytics Services | ${BRAND.name}`,
    seoDescription:
      'Automated ETL pipelines, analytical PostgreSQL data warehouses, semantic modeling, and Power BI dashboards engineered for trusted decisions.',
    h1Title: 'Data Engineering, Warehousing & Business Intelligence',
    category: 'Data Systems',
    featuredOnHome: true,
    summary:
      'Reliable ETL/ELT pipelines, unified data warehouses, and executive business intelligence dashboards turning raw operational data into clarity.',
    heroStatement: 'Clean Data Pipelines and Actionable Decision Intelligence',
    directAnswer: `The Apps Vertex provides data engineering and analytics services for organizations with disconnected operational sources and inconsistent reporting. We build ETL or ELT pipelines, analytical database models, data-quality checks, and Power BI semantic layers, with attention to source freshness, KPI definitions, and lineage. The objective is a governed, testable reporting foundation rather than a collection of isolated dashboards or fragile spreadsheet exports.`,
    description:
      'We design automated ingestion, transformation, and warehousing pipelines alongside semantic reporting layers and Power BI dashboards so leadership teams work from a single trusted source of truth.',
    approachOverview:
      'We treat data pipelines like production software—enforcing schema contracts, incremental syncs, automated freshness tests, and versioned KPI models so executive analytics never drift from operational truth.',
    challenges: [
      'Conflicting operational metrics across disconnected SaaS and database silos.',
      'Fragile manual CSV exports delaying weekly and monthly executive reporting.',
      'Untested data transformations eroding stakeholder trust in analytics.',
    ],
    deliverables: [
      'Automated batch and streaming ingestion pipelines',
      'Normalized analytical warehouses with data quality checks',
      'Executive BI dashboards and self-serve reporting models',
      'Data lineage documentation and access governance',
    ],
    useCases: [
      'Consolidating CRM, ERP, billing, and product telemetry into one analytical warehouse',
      'Executive Power BI dashboards with governed department-level KPIs',
      'High-volume event and telematics time-series pipelines for fleet or IoT analytics',
      'Preparing clean, structured datasets for downstream machine learning workflows',
    ],
    whenToConsider: [
      'Finance, operations, and sales report conflicting numbers from manual spreadsheet exports.',
      'Heavy reporting queries slow down production application databases.',
      'Leadership needs reliable cross-system dashboards or clean historical datasets for AI.',
    ],
    implementationConsiderations: [
      'Isolate analytical reporting from production OLTP databases via read replicas or scheduled incremental syncs.',
      'Agree on canonical KPI formulas and version them inside tested SQL/ELT transformations.',
      'Add schema-drift checks, row-count assertions, and freshness alerting to catch upstream breakage early.',
    ],
    technologies: ['Python', 'PostgreSQL', 'MongoDB', 'Power BI', 'Data Engineering', 'Analytics'],
    process: [
      {
        step: '01',
        title: 'Source & KPI Alignment',
        detail: 'Audit upstream databases and align metric definitions across business units.',
      },
      {
        step: '02',
        title: 'Warehouse Modeling',
        detail: 'Design clean dimensional schemas built for query speed and historical accuracy.',
      },
      {
        step: '03',
        title: 'Pipeline Automation & Testing',
        detail: 'Implement incremental syncs with schema validation and anomaly alerts.',
      },
      {
        step: '04',
        title: 'BI Layer & Enablement',
        detail: 'Deliver clear executive dashboards and train internal analysts on the semantic model.',
      },
    ],
    faqs: [
      {
        question: 'How do you prevent reporting queries from slowing down our production app database?',
        answer:
          'We isolate analytical workloads from OLTP application databases using incremental extraction or read replicas feeding dedicated dimensional tables optimized for reporting.',
      },
      {
        question: 'Can you reconcile conflicting KPIs reported by finance and operations teams?',
        answer:
          'Yes. During discovery we align on canonical metric definitions and codify them in a shared semantic transformation layer powering tools such as Power BI.',
      },
      {
        question: 'How are pipeline failures or upstream schema changes detected?',
        answer:
          'We implement schema validation gates, row-count and freshness assertions, and automated alert routing so broken upstream feeds are caught before corrupting executive dashboards.',
      },
    ],
    relatedSlugs: ['ai-machine-learning', 'enterprise-software', 'cloud-devops'],
    relatedInsightSlugs: [
      'data-engineering-and-business-intelligence',
      'practical-ai-automation-for-businesses',
    ],
    relatedProjectSlugs: ['fleetpulse'],
    iconName: 'Database',
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud & DevOps Engineering',
    shortTitle: 'Cloud & DevOps',
    seoTitle: `Cloud & DevOps Engineering Services | AWS & CI/CD | ${BRAND.name}`,
    seoDescription:
      'AWS cloud architecture, Terraform infrastructure-as-code, Docker and Kubernetes orchestration, and automated zero-downtime CI/CD delivery pipelines.',
    h1Title: 'Cloud Infrastructure & DevOps Automation Engineering',
    category: 'Infrastructure',
    featuredOnHome: true,
    summary:
      'Infrastructure-as-code, automated CI/CD pipelines, containerized workloads, and resilient cloud architecture on AWS and modern platforms.',
    heroStatement: 'Automated Cloud Foundations for Predictable Releases',
    directAnswer: `The Apps Vertex provides cloud and DevOps engineering for teams that need reproducible infrastructure and dependable release workflows. We work with AWS, Terraform, Docker, Kubernetes, CI/CD, logging, and backup processes, selecting managed or orchestrated services based on operational complexity. Implementation includes infrastructure review, least-privilege boundaries, automated testing or promotion, rollback, and observability appropriate to the environment.`,
    description:
      'We eliminate manual deployment bottlenecks and fragile server configurations by standardizing infrastructure-as-code, container orchestration, zero-downtime CI/CD workflows, and security posture controls.',
    approachOverview:
      'Everything from VPC networking and IAM boundaries to container scaling and rollback pipelines is codified declaratively—giving engineering teams repeatable staging parity, fast deployments, and clear cost visibility.',
    challenges: [
      'Manual server provisioning causing environment drift between staging and production.',
      'Risky deployments with slow rollback paths and limited visibility into system health.',
      'Unoptimized cloud compute spending and unclear backup or failover procedures.',
    ],
    deliverables: [
      'Terraform infrastructure-as-code modules for repeatable environments',
      'Containerization and orchestration with Docker and Kubernetes',
      'Automated CI/CD build, test, and security-scanning pipelines',
      'Centralized logging, metrics, alerting, and cost-optimization reviews',
    ],
    useCases: [
      'Migrating manually configured servers to versioned Terraform modules on AWS',
      'Containerizing multi-service platforms with Docker and Kubernetes autoscaling',
      'Implementing zero-downtime CI/CD pipelines with automated tests and security scans',
      'Cloud cost rightsizing, backup verification, and multi-AZ disaster recovery hardening',
    ],
    whenToConsider: [
      'Production releases require risky manual SSH steps or cause unpredictable downtime.',
      'Staging and production environments behave differently due to unversioned configuration drift.',
      'Cloud compute bills rise faster than user traffic, or backup recovery has never been tested.',
    ],
    implementationConsiderations: [
      'Right-size orchestration complexity—managed containers often beat Kubernetes for lean product teams.',
      'Codify IAM least-privilege boundaries, secrets rotation, and VPC isolation in reviewed Terraform modules.',
      'Automate rollback triggers, health checks, and backup restore drills alongside CI/CD deployments.',
    ],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Linux'],
    process: [
      {
        step: '01',
        title: 'Infrastructure & Risk Assessment',
        detail: 'Review current workloads, compliance needs, recovery objectives, and cloud spend.',
      },
      {
        step: '02',
        title: 'IaC & Network Blueprint',
        detail: 'Codify VPCs, IAM boundaries, secrets management, and container topologies.',
      },
      {
        step: '03',
        title: 'CI/CD Pipeline Automation',
        detail: 'Automate testing, artifact signing, staging promotion, and zero-downtime deploys.',
      },
      {
        step: '04',
        title: 'Observability & Hardening',
        detail: 'Establish dashboards, automated backups, and incident-ready runbooks.',
      },
    ],
    faqs: [
      {
        question: 'Do small or mid-size engineering teams always need Kubernetes?',
        answer:
          'Not always. We right-size infrastructure—recommending managed containers or PaaS deployments when operational simplicity wins, and Kubernetes when multi-service orchestration or workload isolation genuinely requires it.',
      },
      {
        question: 'How does Infrastructure-as-Code improve reliability and compliance?',
        answer:
          'Terraform templates make network rules, permissions, and compute environments reproducible and peer-reviewed in Git, eliminating manual configuration drift between staging and production.',
      },
      {
        question: 'Can you audit and optimize our existing AWS spend without disrupting uptime?',
        answer:
          'Yes. We profile compute utilization, database sizing, storage lifecycle policies, and network egress to identify safe savings alongside resilience improvements.',
      },
    ],
    relatedSlugs: ['backend-api-development', 'enterprise-software', 'custom-software'],
    relatedInsightSlugs: ['designing-reliable-nodejs-apis', 'building-scalable-web-applications'],
    relatedProjectSlugs: ['fleetpulse'],
    iconName: 'Cloud',
  },
  {
    slug: 'blockchain-development',
    title: 'Blockchain Development',
    shortTitle: 'Blockchain',
    seoTitle: `Blockchain & Smart Contract Systems | ${BRAND.name}`,
    seoDescription:
      'Pragmatic blockchain engineering, Solidity smart contract development, off-chain PostgreSQL indexers, and verifiable audit trails for workflows.',
    h1Title: 'Blockchain Architecture & Smart Contract Engineering',
    category: 'Distributed Systems',
    featuredOnHome: false,
    summary:
      'Pragmatic distributed ledger architecture, verifiable audit trails, smart contract engineering, and tokenization workflows where trustless verification is required.',
    heroStatement: 'Verifiable Ledger Systems Engineered With Security Discipline',
    directAnswer: `The Apps Vertex provides blockchain development services for narrowly defined use cases where independent parties need shared verification or cryptographic auditability. Depending on the requirement, we assess smart contracts, off-chain indexing, API bridges, wallet workflows, and conventional database alternatives. Sensitive or high-volume records are kept in appropriate off-chain systems, and on-chain logic is limited to information or processes that genuinely require shared, immutable validation.`,
    description:
      'Where multi-party settlement, provenance tracking, or cryptographic auditability brings genuine operational benefit, we engineer security-review-ready smart contracts, wallet integrations, and off-chain indexing services.',
    approachOverview:
      'We start with honest architectural validation—keeping minimal verifiable state on-chain while pairing smart contracts with fast off-chain PostgreSQL indexers, strict invariant tests, and approachable web UX.',
    challenges: [
      'Determining whether a distributed ledger genuinely outperforms conventional relational databases.',
      'Smart contract security vulnerabilities and irreversible deployment risks.',
      'Complex key custody and poor end-user onboarding across Web3 interfaces.',
    ],
    deliverables: [
      'Feasibility and architecture assessment for ledger vs. database trade-offs',
      'Modular smart contracts with comprehensive unit and invariant testing',
      'Off-chain event indexers and enterprise API bridges',
      'Intuitive web interfaces abstracting cryptographic complexity',
    ],
    useCases: [
      'Multi-party supply chain provenance and cryptographic certificate verification',
      'Milestone-gated escrow and automated settlement smart contract logic',
      'Off-chain event indexing pipelines syncing blockchain state into PostgreSQL portals',
      'Enterprise key-custody and Web3 wallet UX abstractions for non-technical users',
    ],
    whenToConsider: [
      'Independent organizations must share and verify settlement or provenance state without trusting a single operator.',
      'Immutable cryptographic attestation of milestones, escrow release, or certificates is legally or commercially needed.',
      'Existing smart-contract ecosystems need fast off-chain indexing and standard enterprise web APIs.',
    ],
    implementationConsiderations: [
      'Store only minimal cryptographic commitments on-chain; keep PII and heavy relational records off-chain.',
      'Pair thorough invariant and fuzz testing with independent third-party smart contract security audits before mainnet release.',
      'Abstract wallet signing, gas sponsorship, and finality delays so business users experience familiar web UX.',
    ],
    technologies: ['Solidity', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    process: [
      {
        step: '01',
        title: 'Use-Case Validation',
        detail: 'Confirm where cryptographic verification or multi-party consensus adds tangible value.',
      },
      {
        step: '02',
        title: 'Contract & State Architecture',
        detail: 'Design minimal on-chain state paired with fast off-chain indexing.',
      },
      {
        step: '03',
        title: 'Engineering & Security Verification',
        detail: 'Write thoroughly tested contracts and prepare codebases for external security audits.',
      },
      {
        step: '04',
        title: 'Deployment & Monitoring',
        detail: 'Configure node reliability, event monitoring, and key governance controls.',
      },
    ],
    faqs: [
      {
        question: 'When does a blockchain architecture make sense compared to a standard database?',
        answer:
          'Distributed ledgers add real value when independent organizations must verify shared state or settlement logic without relying on one party’s mutable database. For single-organization workflows, a relational ledger with audit logs is usually simpler and faster.',
      },
      {
        question: 'How do you approach smart contract security before mainnet deployment?',
        answer:
          'We isolate minimal on-chain logic, write exhaustive unit and invariant test suites, test on public testnets, and structure clean repositories ready for independent third-party security audits.',
      },
      {
        question: 'Can blockchain workflows connect cleanly with conventional enterprise web apps?',
        answer:
          'Yes. Off-chain event indexers stream verified contract events into PostgreSQL and REST APIs so operational dashboards query historical records at standard web speeds.',
      },
    ],
    relatedSlugs: ['backend-api-development', 'custom-software', 'cloud-devops'],
    relatedInsightSlugs: ['designing-reliable-nodejs-apis', 'modern-enterprise-software-architecture'],
    relatedProjectSlugs: ['agritrade'],
    iconName: 'Blocks',
  },
  {
    slug: 'computer-vision',
    title: 'Computer Vision Systems',
    shortTitle: 'Computer Vision',
    seoTitle: `Computer Vision Development Services | Object Detection & OCR | ${BRAND.name}`,
    seoDescription:
      'Production computer vision pipelines for automated visual inspection, safety compliance monitoring, OCR extraction, and edge-to-cloud inference.',
    h1Title: 'Computer Vision Systems for Visual & Field Operations',
    category: 'Intelligent Systems',
    featuredOnHome: false,
    summary:
      'Visual inspection pipelines, safety compliance detection, and automated image/video classification built for edge and cloud environments.',
    heroStatement: 'Reliable Visual Intelligence for Industrial & Field Operations',
    directAnswer: `The Apps Vertex provides computer vision development for organizations that inspect images, video, or documents at operational scale. Services can include object detection, image classification, OCR, visual quality checks, video analytics, and edge or cloud inference. Pipelines are designed around representative test data, confidence thresholds, latency, privacy, and integration with existing APIs and review workflows rather than raw model accuracy alone.`,
    description:
      'We design end-to-end computer vision pipelines covering dataset curation, model training or fine-tuning, edge-to-cloud inference APIs, and human-in-the-loop verification interfaces.',
    approachOverview:
      'Real-world visual environments involve variable lighting, camera angles, and bandwidth limits. We engineer calibrated detection services paired with operator review queues and privacy-conscious media handling.',
    challenges: [
      'Model accuracy degradation caused by lighting variation, camera angles, or occlusion.',
      'High false-positive alert fatigue without structured confidence calibration.',
      'Bandwidth constraints when streaming imagery from remote field or industrial sites.',
    ],
    deliverables: [
      'Custom object detection, segmentation, and OCR extraction pipelines',
      'Edge-optimized or containerized GPU inference services',
      'Human-review annotation queues and confidence threshold tooling',
      'Structured telemetry logging and privacy-safe media redaction',
    ],
    useCases: [
      'Industrial PPE and worksite safety compliance verification from field imagery',
      'Automated product defect detection and quality grading on production lines',
      'High-accuracy OCR and layout parsing for scanned operational paperwork',
      'Bandwidth-aware edge inference pipelines sending structured events to cloud APIs',
    ],
    whenToConsider: [
      'Inspectors or supervisors manually review large volumes of site photos, camera feeds, or scanned forms.',
      'Automated defect spotting or PPE compliance alerting can accelerate safety and quality reviews.',
      'Remote sites lack sufficient uplink bandwidth for continuous cloud video streaming and require edge inference.',
    ],
    implementationConsiderations: [
      'Collect training and evaluation samples across real lighting conditions, weather, and camera placements.',
      'Apply temporal frame debouncing and confidence calibration so supervisors are not flooded by false positives.',
      'Build privacy blurring, retention limits, and signed media storage into field-imagery pipelines from day one.',
    ],
    technologies: ['Python', 'Computer Vision', 'Object Detection', 'Image Recognition', 'Video Analytics', 'FastAPI', 'Docker', 'AWS', 'PostgreSQL'],
    process: [
      {
        step: '01',
        title: 'Visual Data & Environment Audit',
        detail: 'Assess camera hardware, lighting conditions, frame rates, and edge-case classes.',
      },
      {
        step: '02',
        title: 'Baseline Detection & Evaluation',
        detail: 'Establish precision/recall targets on representative annotated test sets.',
      },
      {
        step: '03',
        title: 'Inference & Workflow Integration',
        detail: 'Connect detections to alert routing, reporting ledgers, and operator review UIs.',
      },
      {
        step: '04',
        title: 'Drift Monitoring & Retraining',
        detail: 'Continuously sample verified edge cases to maintain operational accuracy.',
      },
    ],
    faqs: [
      {
        question: 'How do you prevent false-positive alerts from overwhelming field supervisors?',
        answer:
          'We calibrate confidence thresholds against representative field footage, group temporal frames before alerting, and route borderline detections to lightweight human-review queues.',
      },
      {
        question: 'Can computer vision models run on-site or only in the cloud?',
        answer:
          'Both are supported. Where bandwidth or privacy restricts continuous video streaming, we deploy quantized inference on local edge nodes and transmit only structured metadata or flagged frames.',
      },
      {
        question: 'What kind of imagery dataset do we need to get started?',
        answer:
          'During discovery we audit existing camera footage or sample images, define class labels, and establish clear annotation and evaluation baselines before committing to full training cycles.',
      },
    ],
    relatedSlugs: ['ai-machine-learning', 'data-engineering', 'cloud-devops'],
    relatedInsightSlugs: [
      'practical-ai-automation-for-businesses',
      'data-engineering-and-business-intelligence',
    ],
    relatedProjectSlugs: ['apexsafety'],
    iconName: 'Eye',
  },
];

export const HOME_SERVICES = SERVICES.filter((s) => s.featuredOnHome);

export const TECHNOLOGIES_BY_DOMAIN = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['React', 'Next.js', 'Angular', 'HTML5', 'CSS3', 'Tailwind CSS'],
    summary: 'Modular interfaces engineered for fast rendering, accessibility, and multi-device precision.',
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'NestJS', 'Python', 'FastAPI', 'Django'],
    summary: 'Resilient API layers and domain services designed around clean contracts and predictable throughput.',
  },
  {
    id: 'mobile',
    label: 'Mobile',
    items: ['React Native', 'Flutter', 'Android', 'iOS', 'Cross-platform mobile development', 'Kotlin', 'Swift'],
    summary: 'Cross-platform and native mobile applications built for responsive UX and offline durability.',
  },
  {
    id: 'databases',
    label: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
    summary: 'Structured relational ledgers, document stores, and low-latency in-memory caching tiers.',
  },
  {
    id: 'ai',
    label: 'AI',
    items: ['Computer Vision', 'Object Detection', 'Image Recognition', 'Video Analytics', 'AI Model Integration', 'Machine Learning'],
    summary: 'Applied intelligence integrated safely into operational workflows with deterministic guardrails.',
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Cloud Infrastructure', 'Terraform'],
    summary: 'Repeatable infrastructure-as-code and automated release pipelines built for zero-downtime delivery.',
  },
  {
    id: 'data',
    label: 'Data',
    items: ['Data Engineering', 'Analytics', 'Power BI'],
    summary: 'Unified ingestion workflows and executive analytics transforming raw events into clarity.',
  },
] as const;
