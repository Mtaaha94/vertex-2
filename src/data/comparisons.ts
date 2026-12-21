export interface ComparisonRow {
  dimension: string;
  optionA: string;
  optionB: string;
}

export interface ComparisonTableData {
  id: string;
  eyebrow: string;
  title: string;
  directAnswer: string;
  optionALabel: string;
  optionBLabel: string;
  rows: ComparisonRow[];
  whenOptionAFits: string[];
  whenOptionBFits: string[];
  relatedLinks: Array<{ label: string; to: string }>;
}

export const CUSTOM_SOFTWARE_VS_SAAS: ComparisonTableData = {
  id: 'custom-software-vs-saas',
  eyebrow: 'Build vs. Buy Evaluation',
  title: 'Custom Software vs. Off-the-Shelf SaaS',
  directAnswer:
    'Off-the-shelf SaaS works best for standardized commodity functions such as payroll or general email, whereas custom software is more effective when proprietary workflows, multi-system integration, regulatory data control, or long-term intellectual property ownership drive business differentiation.',
  optionALabel: 'Custom Software',
  optionBLabel: 'Off-the-Shelf SaaS',
  rows: [
    {
      dimension: 'Ownership & Control',
      optionA: 'Full source-code ownership, roadmap priority, and vendor independence after delivery.',
      optionB: 'Subscription license only; feature roadmap, pricing changes, and deprecation rest with the vendor.',
    },
    {
      dimension: 'Customization Depth',
      optionA: 'Modeled around exact operational rules, approval chains, and domain-specific interfaces.',
      optionB: 'Constrained to vendor configuration toggles, rigid templates, or paid enterprise tier add-ons.',
    },
    {
      dimension: 'Integration Requirements',
      optionA: 'Built with native connectors for legacy ERPs, proprietary databases, and specialized APIs.',
      optionB: 'Relies on generic webhooks, third-party middleware, or manual CSV synchronization.',
    },
    {
      dimension: 'Maintenance Responsibilities',
      optionA: 'Managed by your internal team or dedicated engineering partner under agreed governance.',
      optionB: 'Handled by the SaaS vendor, though breaking vendor updates can still affect workflows.',
    },
    {
      dimension: 'Scalability Considerations',
      optionA: 'Infrastructure, database partitioning, and tenancy scale directly with actual usage patterns.',
      optionB: 'Rate limits, API quotas, and per-seat pricing often escalate sharply as user counts grow.',
    },
    {
      dimension: 'Cost Factors',
      optionA: 'Higher upfront engineering investment with predictable infrastructure and evolution costs over time.',
      optionB: 'Low initial setup cost, paired with recurring per-user or usage-tiered subscription fees.',
    },
  ],
  whenOptionAFits: [
    'Your core competitive advantage depends on proprietary workflows or specialized domain logic.',
    'Teams currently stitch multiple SaaS tools together with spreadsheets and manual data re-entry.',
    'Strict compliance, data residency, or per-seat licensing costs make generic SaaS unsustainable.',
  ],
  whenOptionBFits: [
    'The workflow is standardized across industries (such as basic CRM, HR, or accounting ledgers).',
    'Immediate deployment with minimal upfront capital matters more than tailored user workflows.',
    'Existing vendor integrations already cover your upstream and downstream data requirements.',
  ],
  relatedLinks: [
    { label: 'Explore Custom Software Development', to: '/services/custom-software' },
    { label: 'View Engagement Models & Cost Drivers', to: '/pricing' },
    { label: 'Scope a Custom Software Initiative', to: '/start-a-project?service=custom-software' },
  ],
};

export const FIXED_SCOPE_VS_DEDICATED_TEAM: ComparisonTableData = {
  id: 'fixed-scope-vs-dedicated-team',
  eyebrow: 'Delivery Model Comparison',
  title: 'Fixed-Scope Projects vs. Dedicated Engineering Teams',
  directAnswer:
    'Fixed-scope engagements fit well when functional requirements, integrations, and acceptance criteria are clearly defined before engineering starts, while dedicated development teams suit evolving products and enterprise roadmaps that require continuous iteration and direct backlog control.',
  optionALabel: 'Fixed-Scope Projects',
  optionBLabel: 'Dedicated Engineering Teams',
  rows: [
    {
      dimension: 'Engagement Structure',
      optionA: 'Bounded statement of work organized around predefined deliverables and milestone acceptance.',
      optionB: 'Ongoing cross-functional engineering squad embedded into your sprint cadence and roadmap.',
    },
    {
      dimension: 'Scope Flexibility',
      optionA: 'Scope changes follow formal change-request reviews to protect schedule and milestone clarity.',
      optionB: 'Backlog priorities can shift between sprints based on user feedback and business needs.',
    },
    {
      dimension: 'Resource Allocation',
      optionA: 'Sized around defined specification milestones across design, engineering, and QA.',
      optionB: 'Consistent senior capacity dedicated exclusively to your product ecosystem over time.',
    },
    {
      dimension: 'Delivery Management',
      optionA: 'Milestone-based tracking coordinated through scheduled sprint demos and sign-offs.',
      optionB: 'Direct collaboration with your CTO, VP of Engineering, or Product Manager in daily/weekly rituals.',
    },
    {
      dimension: 'Budget Considerations',
      optionA: 'Total investment is tied directly to an agreed upfront specification and feature boundary.',
      optionB: 'Predictable recurring team capacity scaled by squad composition and engineering duration.',
    },
  ],
  whenOptionAFits: [
    'Launching a clearly bounded MVP, customer portal, or legacy module replacement.',
    'Requirements, third-party APIs, and user journeys have already been validated in discovery.',
    'Governance requires milestone-gated procurement against a fixed specification.',
  ],
  whenOptionBFits: [
    'Scaling an active SaaS platform or enterprise suite with evolving quarterly priorities.',
    'Integrating external engineering talent directly alongside internal product and architecture leads.',
    'Running multi-quarter modernization where discovery and build evolve iteratively.',
  ],
  relatedLinks: [
    { label: 'Start With a Discovery Consultation', to: '/start-a-project?model=Discovery%20%26%20Consultation' },
    { label: 'Read Engineering & Estimation FAQ', to: '/faq' },
    { label: 'Explore Core Software Services', to: '/services' },
  ],
};

export const WEB_VS_MOBILE_APPLICATION: ComparisonTableData = {
  id: 'web-vs-mobile-application',
  eyebrow: 'Platform Architecture Comparison',
  title: 'Web Application vs. Mobile Application',
  directAnswer:
    'Web applications maximize cross-device reach and rapid deployment through browsers without app-store distribution delays, while native or cross-platform mobile applications provide superior offline reliability, device hardware integration, and persistent field-worker workflows.',
  optionALabel: 'Web Application',
  optionBLabel: 'Mobile Application (iOS & Android)',
  rows: [
    {
      dimension: 'Platform & Distribution',
      optionA: 'Runs across desktop and mobile browsers via a single URL with instant server-side updates.',
      optionB: 'Installed via Apple App Store, Google Play, or enterprise MDM with store review cycles.',
    },
    {
      dimension: 'User Experience',
      optionA: 'Ideal for dense data tables, multi-pane operational consoles, and desktop keyboard workflows.',
      optionB: 'Optimized for touch ergonomics, one-handed field capture, push notifications, and biometrics.',
    },
    {
      dimension: 'Development Considerations',
      optionA: 'Unified React, Next.js, or Angular codebase targeting responsive viewports and browser standards.',
      optionB: 'Requires cross-platform frameworks (React Native, Flutter) or native Kotlin/Swift OS testing.',
    },
    {
      dimension: 'Hardware & Offline Access',
      optionA: 'Limited offline persistence and restricted access to low-level sensors or background GPS.',
      optionB: 'Full local encrypted storage, reliable offline queues, camera/NFC/GPS, and background sync.',
    },
    {
      dimension: 'Maintenance & Releases',
      optionA: 'Continuous deployment updates all active sessions simultaneously upon release.',
      optionB: 'Requires ongoing OS version compatibility updates and phased user adoption across app versions.',
    },
  ],
  whenOptionAFits: [
    'B2B SaaS dashboards, administrative portals, analytics consoles, and multi-entity ERP workflows.',
    'Products prioritizing instant onboarding via links, search engine discoverability, and zero install friction.',
    'Desktop-heavy operations requiring side-by-side tables, exports, and complex reporting views.',
  ],
  whenOptionBFits: [
    'Field inspections, logistics dispatch, warehouse scanning, and low-connectivity site operations.',
    'High-frequency consumer or workforce interactions reliant on push alerts, camera, or biometrics.',
    'Workflows demanding deterministic offline data capture with background conflict resolution.',
  ],
  relatedLinks: [
    { label: 'Web Application Development', to: '/services/web-development' },
    { label: 'Mobile Application Development', to: '/services/mobile-development' },
    { label: 'Backend & API Engineering', to: '/services/backend-api-development' },
  ],
};

export const MONOLITH_VS_MICROSERVICES: ComparisonTableData = {
  id: 'monolith-vs-microservices',
  eyebrow: 'System Architecture Comparison',
  title: 'Modular Monolith vs. Microservices Architecture',
  directAnswer:
    'A well-structured modular monolith typically delivers faster engineering velocity and lower operational overhead for early-to-mid-scale systems, while microservices become justified when independent scaling profiles, strict fault isolation, or autonomous multi-squad deployment pipelines outweigh distributed systems complexity.',
  optionALabel: 'Modular Monolith',
  optionBLabel: 'Microservices Architecture',
  rows: [
    {
      dimension: 'Architecture Structure',
      optionA: 'Single deployable runtime organized into strongly encapsulated domain modules and clear internal interfaces.',
      optionB: 'Independently deployable services communicating over network boundaries (HTTP, gRPC, or event brokers).',
    },
    {
      dimension: 'Deployment Complexity',
      optionA: 'Single CI/CD pipeline, unified versioning, and atomic rollbacks across modules.',
      optionB: 'Requires orchestrated multi-service deployments, API contract versioning, and distributed tracing.',
    },
    {
      dimension: 'Operational Overhead',
      optionA: 'Lower infrastructure footprint with straightforward local debugging and ACID database transactions.',
      optionB: 'High DevOps maturity needed for service discovery, observability, eventual consistency, and retries.',
    },
    {
      dimension: 'Scaling Considerations',
      optionA: 'Horizontal replication of the application unit paired with database indexing and read replicas.',
      optionB: 'Fine-grained independent scaling for compute-heavy, ingestion-heavy, or GPU-bound workloads.',
    },
    {
      dimension: 'Team & Governance Fit',
      optionA: 'Ideal for cohesive product teams avoiding cross-service coordination tax.',
      optionB: 'Suited for larger engineering organizations with distinct domain teams and mature platform tooling.',
    },
  ],
  whenOptionAFits: [
    'Greenfield B2B SaaS, custom operational software, and enterprise platforms needing rapid early iteration.',
    'Domains requiring strong transactional consistency across adjacent modules.',
    'Organizations without dedicated platform engineering teams to operate complex service meshes.',
  ],
  whenOptionBFits: [
    'High-ingestion telemetry, AI/computer-vision inference, or worker pools with sharply different compute profiles.',
    'Multiple autonomous squads deploying independent business capabilities on separate schedules.',
    'Strict security or compliance boundaries requiring physical runtime isolation between sensitive workloads.',
  ],
  relatedLinks: [
    { label: 'Enterprise Software & ERP', to: '/services/enterprise-software' },
    { label: 'Backend & API Engineering', to: '/services/backend-api-development' },
    { label: 'Cloud & DevOps Engineering', to: '/services/cloud-devops' },
  ],
};

export const FRONTEND_FRAMEWORKS_COMPARISON: ComparisonTableData = {
  id: 'react-angular-nextjs-comparison',
  eyebrow: 'Frontend Stack Evaluation',
  title: 'React SPA vs. Next.js vs. Angular',
  directAnswer:
    'React fits best for tailored interactive applications paired with separate APIs, Next.js fits public-facing or hybrid SSR products requiring strong SEO and edge performance, and Angular fits large enterprise engineering teams seeking standardized full-framework conventions out of the box.',
  optionALabel: 'React / Next.js Ecosystem',
  optionBLabel: 'Angular Enterprise Framework',
  rows: [
    {
      dimension: 'Architectural Philosophy',
      optionA: 'React provides flexible UI composition; Next.js adds opinionated routing, SSR, and edge caching.',
      optionB: 'Batteries-included framework enforcing TypeScript, dependency injection, routing, and forms.',
    },
    {
      dimension: 'Rendering & SEO Fit',
      optionA: 'React SPAs excel behind login walls; Next.js leads for SSR/SSG content, portals, and SEO speed.',
      optionB: 'Supports SSR and hydration, commonly chosen for complex authenticated internal enterprise suites.',
    },
    {
      dimension: 'Team Standardization',
      optionA: 'Requires explicit architectural decisions for state management, data fetching, and folder structure.',
      optionB: 'Uniform conventions reduce architectural drift across large multi-squad enterprise teams.',
    },
    {
      dimension: 'Ecosystem & Maintainability',
      optionA: 'Broad UI library ecosystem and seamless sharing of TypeScript types with Node.js backends.',
      optionB: 'Cohesive CLI tooling and predictable major-version migration schematics.',
    },
  ],
  whenOptionAFits: [
    'SaaS dashboards, custom web tools, or content-driven platforms leveraging Next.js SSR.',
    'Product teams prioritizing lightweight bundle control and modular Tailwind/design-system architecture.',
  ],
  whenOptionBFits: [
    'Large multi-department enterprise portals requiring strict, uniform framework conventions.',
    'Organizations already standardized on Angular and RxJS across internal engineering squads.',
  ],
  relatedLinks: [
    { label: 'Web Application Development Services', to: '/services/web-development' },
    { label: 'UI/UX Design & Design Systems', to: '/services/ui-ux-design' },
  ],
};
