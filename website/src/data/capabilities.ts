import { LocalizedText, Locale } from './i18n';

export interface CapabilityPillar {
  id: string;
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: Record<Locale, string[]>;
  stack: string[];
  flowNodes: {
    step: string;
    label: LocalizedText;
    detail: LocalizedText;
  }[];
}

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'system-analysis',
    index: '01',
    title: {
      en: 'System Analysis',
      id: 'Analisis Sistem',
    },
    summary: {
      en: 'Translating complex business rules into unambiguous data schemas, entity-relationship models, and fault-tolerant technical specifications.',
      id: 'Menerjemahkan aturan bisnis kompleks menjadi skema data yang jelas, pemodelan relasi entitas, dan spesifikasi teknis yang tahan kesalahan.',
    },
    deliverables: {
      en: [
        'Business process mapping & bottleneck discovery',
        'Normalized ERD & domain boundary modeling',
        'OpenAPI contracts & edge-case verification',
      ],
      id: [
        'Pemetaan proses bisnis & identifikasi hambatan',
        'Perancangan ERD ternormalisasi & batasan domain',
        'Kontrak OpenAPI & verifikasi skenario kasus batas',
      ],
    },
    stack: ['UML / ERD', 'OpenAPI', 'PostgreSQL', 'Domain Modeling'],
    flowNodes: [
      {
        step: 'IN',
        label: { en: 'Requirements', id: 'Kebutuhan Bisnis' },
        detail: { en: 'Stakeholder & workflow audit', id: 'Audit alur kerja & aturan' },
      },
      {
        step: 'SPEC',
        label: { en: 'Data & Domain', id: 'Model Data & Domain' },
        detail: { en: 'Normalized schema & contracts', id: 'Skema ternormalisasi & kontrak' },
      },
      {
        step: 'OUT',
        label: { en: 'Architecture Blueprint', id: 'Cetak Biru Arsitektur' },
        detail: { en: 'Validated engineering plan', id: 'Rencana teknis tervalidasi' },
      },
    ],
  },
  {
    id: 'backend-api',
    index: '02',
    title: {
      en: 'Backend & API Architecture',
      id: 'Arsitektur Backend & API',
    },
    summary: {
      en: 'Engineering high-concurrency REST and event-driven services with strict validation, predictable latency, and clean service isolation.',
      id: 'Membangun layanan REST dan event-driven berkonkurensi tinggi dengan validasi ketat, latensi terukur, dan isolasi layanan yang bersih.',
    },
    deliverables: {
      en: [
        'Multi-tenant APIs & role-based access control',
        'Async job queues, caching & rate-limiting',
        'High-throughput workers in Rust & Java',
      ],
      id: [
        'API multi-tenant & kontrol akses berbasis peran',
        'Antrean tugas asinkron, caching & pembatasan trafik',
        'Worker berkinerja tinggi dengan Rust & Java',
      ],
    },
    stack: ['Laravel', 'PHP', 'Python', 'Rust', 'Java', 'Docker'],
    flowNodes: [
      {
        step: 'REQ',
        label: { en: 'API Gateway', id: 'Gateway API' },
        detail: { en: 'Auth, RBAC & schema guard', id: 'Autentikasi, RBAC & validasi' },
      },
      {
        step: 'CORE',
        label: { en: 'Service Layer', id: 'Lapisan Layanan' },
        detail: { en: 'Laravel / Java / Rust workers', id: 'Worker Laravel / Java / Rust' },
      },
      {
        step: 'DATA',
        label: { en: 'Persistence', id: 'Penyimpanan' },
        detail: { en: 'PostgreSQL + Redis cache', id: 'PostgreSQL + cache Redis' },
      },
    ],
  },
  {
    id: 'frontend-ui',
    index: '03',
    title: {
      en: 'Frontend & Interactive UI',
      id: 'Frontend & UI Interaktif',
    },
    summary: {
      en: 'Crafting accessible, component-driven interfaces and 60fps choreographed motion systems that respect WCAG contrast and device budgets.',
      id: 'Merancang antarmuka berbasis komponen yang mudah diakses serta sistem gerak 60fps yang memenuhi standar kontras WCAG dan efisiensi perangkat.',
    },
    deliverables: {
      en: [
        'Token-driven design systems & strict TypeScript',
        'GSAP ScrollTrigger & lightweight Three.js / SVG',
        'WCAG AA contrast & reduced-motion support',
      ],
      id: [
        'Design system berbasis token & TypeScript ketat',
        'GSAP ScrollTrigger & visual Three.js / SVG ringan',
        'Kontras WCAG AA & dukungan reduced-motion',
      ],
    },
    stack: ['Vue.js', 'React', 'TypeScript', 'GSAP', 'Three.js'],
    flowNodes: [
      {
        step: 'TOK',
        label: { en: 'Design Tokens', id: 'Design Token' },
        detail: { en: 'Type-safe spacing & contrast', id: 'Spasi & kontras terstandar' },
      },
      {
        step: 'UI',
        label: { en: 'Reactive Views', id: 'Tampilan Reaktif' },
        detail: { en: 'Vue.js / React primitives', id: 'Komponen Vue.js / React' },
      },
      {
        step: 'FPS',
        label: { en: 'Motion Engine', id: 'Mesin Gerak' },
        detail: { en: '60fps GSAP & GPU compositing', id: 'GSAP 60fps & kompositing GPU' },
      },
    ],
  },
  {
    id: 'infra-reliability',
    index: '04',
    title: {
      en: 'Infrastructure & Reliability',
      id: 'Infrastruktur & Keandalan',
    },
    summary: {
      en: 'Standardizing reproducible builds, containerized deployments, and low-overhead observability from local Linux workstations to production.',
      id: 'Menstandarkan build yang konsisten, deployment terkontainerisasi, dan observabilitas ringan dari lingkungan Linux lokal hingga produksi.',
    },
    deliverables: {
      en: [
        'Multi-stage Docker images & zero-downtime rollout',
        'Arch Linux system tuning & reproducible dotfiles',
        'Structured telemetry, health checks & alerting',
      ],
      id: [
        'Build Docker multi-stage & rilis tanpa downtime',
        'Konfigurasi sistem Arch Linux & otomasi skrip',
        'Telemetri terstruktur, pemeriksaan kesehatan & peringatan sistem',
      ],
    },
    stack: ['Arch Linux', 'Docker', 'Nginx', 'CI/CD', 'Telemetry'],
    flowNodes: [
      {
        step: 'ENV',
        label: { en: 'Container Build', id: 'Build Kontainer' },
        detail: { en: 'Deterministic multi-stage image', id: 'Build multi-stage yang konsisten' },
      },
      {
        step: 'RUN',
        label: { en: 'Orchestration', id: 'Orkestrasi' },
        detail: { en: 'Zero-downtime health probes', id: 'Pemantauan kesehatan tanpa downtime' },
      },
      {
        step: 'OBS',
        label: { en: 'Observability', id: 'Observabilitas' },
        detail: { en: 'Bounded-memory trace logs', id: 'Log pelacakan bermemori terukur' },
      },
    ],
  },
];
