
import { BRAND } from '../config/brand.ts';

export interface ShowcaseProject {
  slug: string;
  name: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  classification: string;
  projectType: 'selected-work' | 'illustrative-prototype';
  shortDescription: string;
  overview: string;
  problemStatement?: string;
  keyFeatures?: string[];
  workflow?: string[];
  period?: string;
  location?: string;
  role?: string;
  engagement?: string;
  websiteUrl?: string;
  architecturalGoals: string[];
  systemModules: Array<{ title: string; description: string }>;
  technicalDecisions: string[];
  technologies: string[];
  technologyStack?: Array<{ category: string; items: string[] }>;
  relatedServiceSlugs: string[];
  relatedInsightSlugs: string[];
  mediaKey?: ProjectMediaKey;
  galleryImages?: string[];
}

type ProjectMediaKey =
  | 'agritrade'
  | 'apexsafety'
  | 'fleetpulse'
  | 'rowanVocational'
  | 'oxmotive'
  | 'brooksHub'
  | 'familyHop'
  | 'ptlExchange'
  | 'fashionPass';

const selectedServices = {
  software: ['custom-software', 'web-development', 'backend-api-development'],
  mobile: ['mobile-development', 'custom-software', 'backend-api-development'],
  marketplace: ['web-development', 'mobile-development', 'custom-software'],
  logistics: ['custom-software', 'web-development', 'cloud-devops'],
};

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  // 1. Rowan Vocational
  {
    slug: 'rowan-vocational-warehouse-management-system',
    name: 'Rowan Vocational',
    subtitle: 'Warehouse Management System',
    seoTitle: `Rowan Vocational Warehouse Management System | ${BRAND.name}`,
    seoDescription:
      'Explore a warehouse management system covering inventory, purchase orders, shipments, storage locations, barcode scanning and bill of materials tracking.',
    category: 'Inventory & Operations',
    classification: 'Selected Project Work',
    projectType: 'selected-work',
    shortDescription:
      'A warehouse management platform bringing inventory, purchasing, shipment coordination, storage locations and assembly tracking into one operational system.',
    overview:
      'Rowan Vocational is a warehouse management system designed to bring day-to-day warehouse operations into a connected digital workflow. The platform brings together inventory visibility, purchase orders, shipment handling, storage locations, barcode and QR scanning, and bill of materials tracking.',
    problemStatement:
      'Spreadsheet-based inventory records, paper processes and manual Kanban workflows can make it difficult for warehouse teams to maintain accurate stock information and coordinate purchasing, shipments and assemblies.',
    keyFeatures: [
      'Purchase order management and tracking.',
      'Kanban-based shipment workflows.',
      'Warehouse storage location management.',
      'Barcode and QR code scanning.',
      'Bill of materials tracking with automatic component deduction.',
      'Real-time inventory visibility and reporting.',
      'Administrative controls for warehouse operations.',
    ],
    workflow: [
      'Create and manage purchase orders.',
      'Track incoming and outgoing shipments.',
      'Organise inventory across warehouse storage locations.',
      'Scan items using barcode or QR workflows.',
      'Track assemblies and automatically deduct required components.',
      'Review inventory status and operational reports.',
    ],
    period: 'Completed April 2026',
    role: 'Software Development',
    architecturalGoals: [],
    systemModules: [],
    technicalDecisions: [],
    technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Azure'],
    technologyStack: [
      { category: 'Frontend', items: ['React', 'Next.js'] },
      { category: 'Backend', items: ['Node.js'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Cloud', items: ['Microsoft Azure'] },
    ],
    relatedServiceSlugs: selectedServices.software,
    relatedInsightSlugs: ['modern-enterprise-software-architecture'],
    mediaKey: 'rowanVocational',
    galleryImages: ['/images/projects/rowan-vocational/gallery-01.webp'],
  },

  // 2. OxMotive
  {
    slug: 'oxmotive-auto-shop-crm',
    name: 'OxMotive',
    subtitle: 'Automotive Repair Shop CRM',
    seoTitle: `OxMotive Auto Shop CRM Platform | ${BRAND.name}`,
    seoDescription:
      'Explore an automotive shop CRM for repair, tire, detailing and customisation businesses, with job tracking, customer records, media, SMS updates and invoicing.',
    category: 'Automotive Software',
    classification: 'Selected Project Work',
    projectType: 'selected-work',
    shortDescription:
      'A mobile-first automotive shop management platform connecting customer and vehicle records, job workflows, media updates, messaging and invoicing.',
    overview:
      'OxMotive is an automotive shop CRM built around the operational needs of repair shops, tire businesses, detailing services and vehicle customisation teams. Its mobile and web experiences bring customer records, vehicle information, job progress, media and billing workflows together.',
    problemStatement:
      'Paper records, spreadsheets and disconnected messaging can make it difficult for automotive businesses to track jobs, keep customers informed and manage repeat service interactions.',
    keyFeatures: [
      'Job creation and configurable job statuses.',
      'Customer and vehicle records.',
      'Before-and-after photo and video attachments.',
      'SMS customer updates.',
      'Mobile and web invoicing workflows.',
      'Operational reporting and Excel/CSV exports.',
      'Role-based access controls.',
      'Multi-location business support.',
    ],
    workflow: [
      'Create a customer and register their vehicle.',
      'Open a service job and assign its workflow status.',
      'Attach job-related photos and videos.',
      'Keep customers updated through SMS notifications.',
      'Manage invoices through mobile and web interfaces.',
      'Review reports and export operational data.',
    ],
    period: 'Completed June 2026',
    location: 'Canada',
    role: 'Software Development',
    websiteUrl: 'https://www.oxmotive.co/',
    architecturalGoals: [],
    systemModules: [],
    technicalDecisions: [],
    technologies: [
      'React Native (iOS & Android)',
      'React',
      'Next.js',
      'Node.js',
      'MongoDB',
      'AWS',
    ],
    technologyStack: [
      { category: 'Mobile App', items: ['React Native', 'iOS', 'Android'] },
      { category: 'Web Dashboard', items: ['React', 'Next.js'] },
      { category: 'Backend', items: ['Node.js'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Cloud', items: ['AWS'] },
    ],
    relatedServiceSlugs: selectedServices.mobile,
    relatedInsightSlugs: [
      'building-scalable-web-applications',
      'designing-reliable-nodejs-apis',
    ],
    mediaKey: 'oxmotive',
    galleryImages: ['/images/projects/oxmotive/gallery-01.png'],
  },

  // 3. Brooks Hub
  {
    slug: 'brooks-hub-digital-training-platform',
    name: 'Brooks Hub',
    subtitle: 'Digital Learning & Training Platform',
    seoTitle: `Brooks Hub Digital Training Platform | ${BRAND.name}`,
    seoDescription:
      'Explore a digital training platform for US Air Force recruiter learning, with self-paced lessons, supervisor course assignments and learner progress monitoring.',
    category: 'Learning & Training',
    classification: 'Selected Project Work',
    projectType: 'selected-work',
    shortDescription:
      'A mobile learning experience and web-based administration platform supporting recruiter training, course assignments and learner progress tracking.',
    overview:
      'Brooks Hub is a digital training platform designed around a recruiter learning workflow. Learners access training through a mobile app, while supervisors and administrators use web dashboards to assign courses, manage learning content and monitor progress.',
    problemStatement:
      'Training programmes need a consistent way to distribute learning material, assign relevant courses and understand whether learners are progressing through their training.',
    keyFeatures: [
      'Mobile learning experience for recruiters.',
      '52 self-paced learning lessons.',
      'Supervisor-led course assignments.',
      'Learner progress and completion tracking.',
      'Web dashboards for supervisors and administrators.',
      'Downloadable learning materials.',
      'External assessment access.',
      'Restricted resources for authorised supervisors.',
      'Central user and content management.',
    ],
    workflow: [
      'A recruiter receives a learning account.',
      'A supervisor assigns relevant courses.',
      'The recruiter accesses and completes self-paced lessons.',
      'The platform tracks learning progress and completion.',
      'Supervisors and administrators review learner progress.',
    ],
    period: 'Completed February 2026',
    role: 'Software Development',
    architecturalGoals: [],
    systemModules: [],
    technicalDecisions: [],
    technologies: [
      'React Native (iOS & Android)',
      'React',
      'Next.js',
      'NestJS',
      'MongoDB',
      'AWS',
    ],
    technologyStack: [
      { category: 'Mobile App', items: ['React Native', 'iOS', 'Android'] },
      { category: 'Web Dashboards', items: ['React', 'Next.js'] },
      { category: 'Backend', items: ['NestJS'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Cloud', items: ['AWS'] },
    ],
    relatedServiceSlugs: selectedServices.mobile,
    relatedInsightSlugs: [
      'building-scalable-web-applications',
      'modern-enterprise-software-architecture',
    ],
    mediaKey: 'brooksHub',
    galleryImages: ['/images/projects/brooks-hub/gallery-01.webp'],
  },

  // 4. FamilyHop
  {
    slug: 'familyhop-kids-activity-marketplace',
    name: 'FamilyHop',
    subtitle: 'Kids Activity Booking Marketplace',
    seoTitle: `FamilyHop Kids Activity Marketplace | ${BRAND.name}`,
    seoDescription:
      'Explore a kids activity marketplace connecting parents with local activities, classes and providers through mobile booking and provider management tools.',
    category: 'Marketplaces',
    classification: 'Selected Project Work',
    projectType: 'selected-work',
    shortDescription:
      'A family activity marketplace where parents discover and book children’s activities while providers manage schedules, availability, pricing and reservations.',
    overview:
      'FamilyHop connects families looking for children’s activities with providers offering classes, sessions and experiences. Parents use mobile apps to discover and book activities, while providers manage their offerings through a web portal.',
    problemStatement:
      'Finding suitable children’s activities and managing bookings can involve searching across disconnected providers, schedules and communication channels.',
    keyFeatures: [
      'Activity discovery by age, location, category and schedule.',
      'Nearby activity discovery using Google Maps.',
      'Support for drop-in sessions, memberships and punch passes.',
      'Seasonal classes and activity listings.',
      'Booking and secure payment workflows.',
      'Provider tools for schedules and availability.',
      'Provider management of pricing and reservations.',
      'Parent-facing mobile applications for iOS and Android.',
    ],
    workflow: [
      'Parents browse activities using category, age and location filters.',
      'They compare available activities and schedules.',
      'Parents select an activity and complete a booking.',
      'Providers manage schedules, pricing and availability through the web portal.',
      'Providers review and manage reservations.',
    ],
    period: 'Completed June 2026',
    role: 'Software Development',
    websiteUrl: 'https://familyhop.com/',
    architecturalGoals: [],
    systemModules: [],
    technicalDecisions: [],
    technologies: [
      'React Native (iOS & Android)',
      'React',
      'Next.js',
      'Node.js',
      'MongoDB',
      'AWS',
      'CI/CD Pipeline',
    ],
    technologyStack: [
      { category: 'Mobile App', items: ['React Native', 'iOS', 'Android'] },
      { category: 'Web Dashboards', items: ['React', 'Next.js'] },
      { category: 'Backend', items: ['Node.js'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Cloud & Delivery', items: ['AWS', 'CI/CD Pipeline'] },
    ],
    relatedServiceSlugs: selectedServices.marketplace,
    relatedInsightSlugs: [
      'building-scalable-web-applications',
      'designing-reliable-nodejs-apis',
    ],
    mediaKey: 'familyHop',
    galleryImages: ['/images/projects/familyhop/gallery-01.webp'],
  },

  // 5. PTL Exchange
  {
    slug: 'ptl-exchange-freight-capacity-marketplace',
    name: 'PTL Exchange',
    subtitle: 'Freight Capacity Marketplace',
    seoTitle: `PTL Exchange Freight Capacity Marketplace | ${BRAND.name}`,
    seoDescription:
      'Explore a partial truckload freight marketplace matching shipper loads with available carrier capacity using route proximity and freight space information.',
    category: 'Logistics & Freight',
    classification: 'Selected Project Work',
    projectType: 'selected-work',
    shortDescription:
      'A freight marketplace connecting shippers with carriers by matching partial truckload requirements to available vehicle capacity and routes.',
    overview:
      'PTL Exchange is a responsive web marketplace designed to connect shippers with carriers that have available truck capacity. The platform supports load listings, carrier capacity listings, route and space matching, dashboards and match management.',
    problemStatement:
      'Shippers seeking partial truckload capacity and carriers with unused trailer space need a structured way to discover compatible opportunities and coordinate potential matches.',
    keyFeatures: [
      'Shipper load listings.',
      'Carrier listings for available linear-foot capacity.',
      'Matching based on available space and route proximity.',
      'Shipper and carrier dashboards.',
      'Match review and acceptance workflows.',
      'Notifications for marketplace activity.',
      'Administrative approvals and controls.',
    ],
    workflow: [
      'Shippers publish freight requirements.',
      'Carriers list available capacity and route information.',
      'The marketplace identifies compatible space and route opportunities.',
      'Participants review and accept suitable matches.',
      'Administrators manage approvals and platform activity.',
    ],
    period: 'Completed November 2025',
    role: 'Software Development',
    architecturalGoals: [],
    systemModules: [],
    technicalDecisions: [],
    technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'AWS'],
    technologyStack: [
      { category: 'Frontend', items: ['React', 'Next.js'] },
      { category: 'Backend', items: ['Node.js'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Cloud', items: ['AWS'] },
    ],
    relatedServiceSlugs: selectedServices.logistics,
    relatedInsightSlugs: [
      'building-scalable-web-applications',
      'modern-enterprise-software-architecture',
    ],
    mediaKey: 'ptlExchange',
    galleryImages: ['/images/projects/ptl-exchange/gallery-01.webp'],
  },

  // 6. FashionPass
  {
    slug: 'fashionpass-fashion-rental-subscription-platform',
    name: 'FashionPass',
    subtitle: 'Fashion Rental & Subscription E-commerce Platform',
    seoTitle: `FashionPass Fashion Rental & Subscription Platform | ${BRAND.name}`,
    seoDescription:
      'An independent freelance end-to-end development project for a fashion rental and subscription e-commerce platform, completed between 2019 and 2021.',
    category: 'Fashion & Commerce',
    classification: 'Independent Freelance Project',
    projectType: 'selected-work',
    shortDescription:
      'Independent end-to-end freelance development for a fashion rental and subscription e-commerce platform.',
    overview:
      'FashionPass was an independent freelance project completed end to end between 2019 and 2021. The work involved full-stack development for a fashion rental and subscription e-commerce platform. This entry presents the confirmed project engagement and technology stack without attributing unverified current website features to the original development work.',
    problemStatement:
      'The project focused on end-to-end software development for a fashion rental and subscription e-commerce product.',
    period: '2019–2021',
    role: 'Full-Stack Development',
    engagement: 'Independent Freelance Project · End-to-End Development',
    websiteUrl: 'https://www.fashionpass.com/',
    architecturalGoals: [],
    systemModules: [],
    technicalDecisions: [],
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'MongoDB',
      'AWS',
      'Apache',
      'Nginx',
    ],
    technologyStack: [
      { category: 'Frontend', items: ['React', 'Next.js'] },
      { category: 'Backend', items: ['Node.js'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Cloud', items: ['AWS'] },
      { category: 'Web Servers', items: ['Apache', 'Nginx'] },
    ],
    relatedServiceSlugs: selectedServices.software,
    relatedInsightSlugs: [
      'building-scalable-web-applications',
      'designing-reliable-nodejs-apis',
    ],
    mediaKey: 'fashionPass',
  
  },

  // 7. Existing illustrative prototype: AgriTrade
  {
    slug: 'agritrade',
    name: 'AgriTrade',
    subtitle: 'B2B Agricultural Trading Platform',
    seoTitle: `AgriTrade Commodity Platform Concept | ${BRAND.name}`,
    seoDescription:
      'Illustrative B2B agricultural commodities marketplace architecture prototype demonstrating RFQ workflows, quality ledgers, and settlement tracking.',
    category: 'Commerce & Trading',
    classification: 'Illustrative Concept · Architecture Prototype',
    projectType: 'illustrative-prototype',
    shortDescription:
      'A conceptual B2B commodity marketplace architecture supporting lot verification, structured RFQ negotiation, escrow-ready settlement workflows, and multi-region logistics tracking.',
    overview:
      'AgriTrade is an illustrative engineering showcase demonstrating how The Apps Vertex architects high-integrity B2B commodity trading systems. Designed to address fragmented supplier discovery and opaque pricing workflows, the prototype models structured bid-ask order books, quality grading attachments, and auditable contract milestones.',
    architecturalGoals: [
      'Enforce deterministic state transitions across RFQ, counter-offer, contract lock, and dispatch milestones.',
      'Separate high-frequency price-discovery reads from transactional settlement ledgers.',
      'Support multi-currency formatting, regional unit conversions, and role-segmented buyer/seller portals.',
    ],
    systemModules: [
      {
        title: 'Structured Bid & RFQ Engine',
        description:
          'Typed negotiation workflows with versioned terms, lot specifications, and automated expiry rules.',
      },
      {
        title: 'Quality & Inspection Ledger',
        description:
          'Immutable attachment references for moisture, grade certifications, and third-party inspection sign-offs.',
      },
      {
        title: 'Settlement & Dispatch Tracking',
        description:
          'Milestone-gated release triggers coupled with shipment checkpoints and invoice reconciliation.',
      },
    ],
    technicalDecisions: [
      'PostgreSQL transactional core paired with Redis caching for active commodity order-book views.',
      'Event-driven notification dispatcher decoupling trade execution from email and webhook alerts.',
      'Strict role-based access control separating trader, inspector, finance, and administrator permissions.',
    ],
    technologies: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker'],
    relatedServiceSlugs: [
      'custom-software',
      'web-development',
      'backend-api-development',
    ],
    relatedInsightSlugs: [
      'modern-enterprise-software-architecture',
      'designing-reliable-nodejs-apis',
    ],
    mediaKey: 'agritrade',
  },

  // 8. Existing illustrative prototype: ApexSafety
  {
    slug: 'apexsafety',
    name: 'ApexSafety',
    subtitle: 'Field Operations and Compliance Platform',
    seoTitle: `ApexSafety Field Compliance Concept | ${BRAND.name}`,
    seoDescription:
      'Illustrative field operations and industrial safety compliance prototype featuring offline-first mobile checklists, schema builders, and audit logs.',
    category: 'Field Operations',
    classification: 'Illustrative Concept · Architecture Prototype',
    projectType: 'illustrative-prototype',
    shortDescription:
      'An architectural prototype for industrial field inspections, offline-capable mobile safety checklists, corrective action tracking, and audit-ready compliance reporting.',
    overview:
      'ApexSafety illustrates The Apps Vertex’s engineering approach to mission-critical field operations software. Built around intermittent connectivity constraints common on industrial sites, the concept pairs a resilient mobile inspection client with a centralized compliance and escalation engine.',
    architecturalGoals: [
      'Guarantee zero data loss during offline inspections with deterministic conflict resolution upon reconnect.',
      'Provide configurable checklist templates without requiring mobile app re-deployments.',
      'Maintain tamper-evident audit logs linking photos, timestamps, and corrective sign-offs.',
    ],
    systemModules: [
      {
        title: 'Offline-First Mobile Checklist Client',
        description:
          'Local encrypted queue storing multi-step inspections, annotated site photos, and digital signatures.',
      },
      {
        title: 'Dynamic Form Schema Builder',
        description:
          'JSON-schema-driven inspection templates supporting conditional logic and severity scoring rules.',
      },
      {
        title: 'Corrective Action & Escalation Hub',
        description:
          'Automated SLA routing for critical hazards with verifiable closure evidence and supervisor review.',
      },
    ],
    technicalDecisions: [
      'Idempotent sync endpoints using client-generated UUIDs to prevent duplicate inspection submissions.',
      'Signed object-storage upload URLs keeping binary media streams off core API application threads.',
      'Time-series audit log table design enabling rapid compliance exports by site, asset, or date range.',
    ],
    technologies: [
      'React Native',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'AWS',
      'Tailwind CSS',
    ],
    relatedServiceSlugs: [
      'mobile-development',
      'enterprise-software',
      'computer-vision',
    ],
    relatedInsightSlugs: [
      'practical-ai-automation-for-businesses',
      'modern-enterprise-software-architecture',
    ],
    mediaKey: 'apexsafety',
  },

  // 9. Existing illustrative prototype: FleetPulse
  {
    slug: 'fleetpulse',
    name: 'FleetPulse',
    subtitle: 'Fleet Management and Telematics Platform',
    seoTitle: `FleetPulse Telematics Architecture | ${BRAND.name}`,
    seoDescription:
      'Illustrative fleet telematics and maintenance platform prototype modeling high-volume GPS ingestion, anomaly alerts, and dispatch analytics.',
    category: 'Logistics & Telematics',
    classification: 'Illustrative Concept · Architecture Prototype',
    projectType: 'illustrative-prototype',
    shortDescription:
      'A conceptual telematics and fleet operations architecture unifying live vehicle telemetry ingestion, preventive maintenance scheduling, route exception alerts, and utilization analytics.',
    overview:
      'FleetPulse demonstrates how The Apps Vertex structures high-ingestion telemetry and operational dispatch platforms. The architecture prototype models continuous GPS/CAN-bus event streams alongside transactional maintenance work orders and fleet utilization reporting.',
    architecturalGoals: [
      'Ingest concurrent telemetry bursts reliably without blocking dispatch dashboard queries.',
      'Detect geofence breaches, idle thresholds, and diagnostic fault codes in near real time.',
      'Unify operational dispatchers, workshop mechanics, and fleet managers in one coherent system.',
    ],
    systemModules: [
      {
        title: 'Telemetry Ingestion Pipeline',
        description:
          'Buffered stream ingestion normalizing heterogeneous GPS and vehicle diagnostic payloads.',
      },
      {
        title: 'Maintenance & Work Order Console',
        description:
          'Odometer- and fault-triggered service schedules tracking parts, downtime windows, and inspections.',
      },
      {
        title: 'Dispatch & Utilization Analytics',
        description:
          'Aggregated route efficiency, fuel/energy consumption trends, and vehicle readiness views.',
      },
    ],
    technicalDecisions: [
      'Partitioned time-series storage separating live vehicle state snapshots from historical breadcrumb trails.',
      'WebSocket pub/sub channel pushing throttled map state updates to active dispatcher sessions.',
      'Containerized worker pools enabling independent scaling of ingestion versus reporting workloads.',
    ],
    technologies: [
      'React',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Kubernetes',
    ],
    relatedServiceSlugs: [
      'data-engineering',
      'cloud-devops',
      'backend-api-development',
    ],
    relatedInsightSlugs: [
      'data-engineering-and-business-intelligence',
      'building-scalable-web-applications',
    ],
    mediaKey: 'fleetpulse',
  },
];
