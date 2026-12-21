import { BRAND } from '../config/brand.ts';

export interface ShowcaseProject {
  slug: string;
  name: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  category: 'Commerce & Trading' | 'Field Operations' | 'Logistics & Telematics';
  classification: string;
  shortDescription: string;
  overview: string;
  architecturalGoals: string[];
  systemModules: Array<{ title: string; description: string }>;
  technicalDecisions: string[];
  technologies: string[];
  relatedServiceSlugs: string[];
  relatedInsightSlugs: string[];
  mediaKey: 'agritrade' | 'apexsafety' | 'fleetpulse';
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    slug: 'agritrade',
    name: 'AgriTrade',
    subtitle: 'B2B Agricultural Trading Platform',
    seoTitle: `AgriTrade Commodity Platform Concept | ${BRAND.name}`,
    seoDescription:
      'Illustrative B2B agricultural commodities marketplace architecture prototype demonstrating RFQ workflows, quality ledgers, and settlement tracking.',
    category: 'Commerce & Trading',
    classification: 'Illustrative Concept · Architecture Prototype',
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
    relatedServiceSlugs: ['custom-software', 'web-development', 'backend-api-development'],
    relatedInsightSlugs: [
      'modern-enterprise-software-architecture',
      'designing-reliable-nodejs-apis',
    ],
    mediaKey: 'agritrade',
  },
  {
    slug: 'apexsafety',
    name: 'ApexSafety',
    subtitle: 'Field Operations and Compliance Platform',
    seoTitle: `ApexSafety Field Compliance Concept | ${BRAND.name}`,
    seoDescription:
      'Illustrative field operations and industrial safety compliance prototype featuring offline-first mobile checklists, schema builders, and audit logs.',
    category: 'Field Operations',
    classification: 'Illustrative Concept · Architecture Prototype',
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
    technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Tailwind CSS'],
    relatedServiceSlugs: ['mobile-development', 'enterprise-software', 'computer-vision'],
    relatedInsightSlugs: [
      'practical-ai-automation-for-businesses',
      'modern-enterprise-software-architecture',
    ],
    mediaKey: 'apexsafety',
  },
  {
    slug: 'fleetpulse',
    name: 'FleetPulse',
    subtitle: 'Fleet Management and Telematics Platform',
    seoTitle: `FleetPulse Telematics Architecture | ${BRAND.name}`,
    seoDescription:
      'Illustrative fleet telematics and maintenance platform prototype modeling high-volume GPS ingestion, anomaly alerts, and dispatch analytics.',
    category: 'Logistics & Telematics',
    classification: 'Illustrative Concept · Architecture Prototype',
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
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Kubernetes'],
    relatedServiceSlugs: ['data-engineering', 'cloud-devops', 'backend-api-development'],
    relatedInsightSlugs: [
      'data-engineering-and-business-intelligence',
      'building-scalable-web-applications',
    ],
    mediaKey: 'fleetpulse',
  },
];
