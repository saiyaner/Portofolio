import { Locale, LocalizedText } from './i18n';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  year: string;
  accentColor: string;
  /** Optional: place screenshot in website/public/projects/ and set path e.g. '/projects/materialcraft.png' */
  image?: string;
  /** Optional: set URLs to reveal Live Demo / Source Code buttons in the Case Study Drawer */
  demoUrl?: string;
  repoUrl?: string;
  stack: string[];
  summary: LocalizedText;
  caseStudy: {
    problem: LocalizedText;
    role: LocalizedText;
    architecture: LocalizedText;
    /** Draft metrics — replace with final measured project metrics later */
    impact: Record<Locale, string[]>;
  };
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'material-pipeline',
    index: '01',
    title: 'MaterialCraft PBR Pipeline',
    subtitle: {
      en: 'Procedural Surface Authoring & GLB Export',
      id: 'Pembuatan Material PBR Prosedural & Ekspor GLB',
    },
    year: '2026',
    accentColor: '#2DD4BF',
    image: '',
    demoUrl: '',
    repoUrl: '',
    stack: ['Python', 'Three.js', 'WebGL', 'GLSL'],
    summary: {
      en: 'Automated procedural PBR texture synthesis and watertight contour extrusion pipeline turning 2D brand marks into web-ready 3D assets.',
      id: 'Pipeline otomatis sintesis tekstur PBR prosedural dan ekstrusi kontur 3D yang mengubah logo 2D menjadi aset glTF siap-web.',
    },
    caseStudy: {
      problem: {
        en: 'High-resolution 16-bit PBR maps and unoptimized meshes often stall browser rendering on modest hardware, while manual Blender prep slows down iteration.',
        id: 'Peta PBR 16-bit resolusi tinggi dan mesh yang belum teroptimasi sering membebani browser pada perangkat standar, sedangkan persiapan manual memperlambat iterasi.',
      },
      role: {
        en: 'System Analyst & Creative Technologist — designed the contour-extraction algorithm, ORM texture packing spec, and modular Three.js runtime loader.',
        id: 'System Analyst & Creative Technologist — merancang algoritma ekstraksi kontur sub-piksel, spesifikasi packing tekstur ORM, serta loader runtime Three.js.',
      },
      architecture: {
        en: 'Sub-pixel Marching Squares extracts smooth outlines from reference marks, followed by creased-normal beveling in Three.js and 512px ORM (AO/Roughness/Metallic) glTF binary packing.',
        id: 'Marching Squares sub-piksel mengekstrak kontur halus dari gambar referensi, dilanjutkan beveling creased-normal di Three.js dan packing biner glTF dengan tekstur ORM 512px.',
      },
      impact: {
        en: [
          'Reduced per-asset texture payload by ~65% via RGB ORM channel packing.',
          'Maintained smooth 60fps rendering with capped DPR and lazy asset loading.',
          'Delivered 8 independently editable procedural material presets.',
        ],
        id: [
          'Menekan ukuran aset tekstur sekitar ~65% melalui pengemasan kanal RGB ORM.',
          'Menjaga rendering 60fps yang mulus dengan pembatasan DPR dan pemuatan aset bertahap.',
          'Menghasilkan 8 preset material prosedural yang dapat diedit secara independen.',
        ],
      },
    },
  },
  {
    id: 'distributed-api',
    index: '02',
    title: 'Aether Core API',
    subtitle: {
      en: 'High-Concurrency Service Mesh & Domain API',
      id: 'Arsitektur API Skalabel & Service Mesh',
    },
    year: '2026',
    accentColor: '#38BDF8',
    image: '',
    demoUrl: '',
    repoUrl: '',
    stack: ['Laravel', 'PHP', 'Docker', 'PostgreSQL'],
    summary: {
      en: 'Multi-tenant backend platform engineered with strict domain boundaries, containerized worker queues, and sub-20ms edge caching.',
      id: 'Platform backend multi-tenant dengan batasan domain terstruktur, antrean worker terkontainerisasi, dan caching respons di bawah 20ms.',
    },
    caseStudy: {
      problem: {
        en: 'Monolithic request handlers caused database lock contention and slow reporting endpoints as concurrent tenant traffic scaled.',
        id: 'Handler monolitik menyebabkan antrean kunci database dan lambatnya endpoint pelaporan saat trafik multi-tenant meningkat.',
      },
      role: {
        en: 'Lead Full-Stack Developer & System Analyst — mapped domain boundaries, normalized tenant schemas, and orchestrated async queue workers.',
        id: 'Lead Full-Stack Developer & System Analyst — memetakan batasan domain, merancang skema multi-tenant, dan mengorkestrasi worker antrean asinkron.',
      },
      architecture: {
        en: 'Modular Laravel domain services backed by PostgreSQL read replicas, Redis-backed job queues, and reproducible multi-stage Docker containers.',
        id: 'Layanan domain modular berbasis Laravel dengan replika baca PostgreSQL, antrean tugas Redis, dan kontainer Docker multi-stage yang konsisten.',
      },
      impact: {
        en: [
          'Cut p95 API latency on analytical endpoints from 420ms down to ~38ms.',
          'Zero-downtime rolling deployments standardized via containerized CI pipelines.',
          'Clean OpenAPI contract reduced frontend integration turnaround.',
        ],
        id: [
          'Menurunkan latensi p95 endpoint analitik dari 420ms menjadi ~38ms.',
          'Deployment tanpa downtime melalui pipeline CI berbasis kontainer Docker.',
          'Kontrak OpenAPI yang rapi mempercepat integrasi tim frontend.',
        ],
      },
    },
  },
  {
    id: 'kinetic-ui',
    index: '03',
    title: 'Kinesis Design System',
    subtitle: {
      en: 'Motion-First Component Architecture',
      id: 'Sistem Desain & Komponen Berbasis Gerak',
    },
    year: '2025',
    accentColor: '#2DD4BF',
    image: '',
    demoUrl: '',
    repoUrl: '',
    stack: ['Vue.js', 'TypeScript', 'Rust', 'Arch Linux'],
    summary: {
      en: 'Accessible interface primitives paired with WebAssembly layout solvers for fluid 60fps interactive data visualizations.',
      id: 'Primitif antarmuka yang mudah diakses, dipadukan dengan solver tata letak WebAssembly untuk visualisasi data interaktif 60fps.',
    },
    caseStudy: {
      problem: {
        en: 'Complex interactive dashboards suffered from layout thrashing and inconsistent keyboard/screen-reader accessibility across product teams.',
        id: 'Dashboard interaktif kompleks sering mengalami layout thrashing serta inkonsistensi aksesibilitas keyboard di berbagai tim produk.',
      },
      role: {
        en: 'Frontend Architect & System Analyst — defined design tokens, WCAG AA contrast rules, and Wasm-assisted graph positioning.',
        id: 'Frontend Architect & System Analyst — menyusun design token, standar kontras WCAG AA, dan komputasi posisi grafik berbantuan Wasm.',
      },
      architecture: {
        en: 'Headless Vue 3 composable primitives with token-driven Tailwind styling and a lightweight Rust/Wasm force-layout module for dense node graphs.',
        id: 'Komponen headless Vue 3 dengan styling berbasis token serta modul force-layout ringan berbasis Rust/Wasm untuk grafik padat.',
      },
      impact: {
        en: [
          '100% WCAG AA contrast compliance across dark and light surface tokens.',
          '3.2x faster node-graph layout computation compared to pure JS fallback.',
          'Adopted as the shared UI foundation across multiple internal tools.',
        ],
        id: [
          'Kepatuhan kontras WCAG AA 100% di seluruh token permukaan gelap dan terang.',
          'Komputasi tata letak grafik 3,2x lebih cepat dibanding implementasi JS murni.',
          'Diadopsi sebagai fondasi UI bersama di berbagai aplikasi internal.',
        ],
      },
    },
  },
  {
    id: 'telemetry-engine',
    index: '04',
    title: 'Vektor Telemetry',
    subtitle: {
      en: 'Real-Time Observability Collector',
      id: 'Kolektor Observabilitas & Telemetri Real-Time',
    },
    year: '2025',
    accentColor: '#38BDF8',
    image: '',
    demoUrl: '',
    repoUrl: '',
    stack: ['Java', 'Rust', 'Docker', 'Python'],
    summary: {
      en: 'Low-overhead stream processor aggregating distributed trace spans across containerized clusters with deterministic memory bounds.',
      id: 'Pemroses aliran data ringan yang mengagregasi pelacakan terdistribusi lintas klaster kontainer dengan batas memori terukur.',
    },
    caseStudy: {
      problem: {
        en: 'Spikes in microservice error logs overwhelmed existing collectors, causing GC pauses and dropped diagnostic spans during incidents.',
        id: 'Lonjakan log error microservice sering membebani kolektor lama sehingga memicu jeda GC dan hilangnya data trace saat insiden.',
      },
      role: {
        en: 'System Analyst & Backend Engineer — analyzed throughput bottlenecks, designed ring-buffer ingestion, and built diagnostic aggregation views.',
        id: 'System Analyst & Backend Engineer — menganalisis bottleneck throughput, merancang ingesti ring-buffer, dan membangun agregasi diagnostik.',
      },
      architecture: {
        en: 'Java ingestion gateway paired with bounded-memory batching, Python anomaly-scoring scripts, and containerized metric exporters.',
        id: 'Gateway ingesti Java dengan batching memori terbatas, skrip skoring anomali Python, dan exporter metrik terkontainerisasi.',
      },
      impact: {
        en: [
          'Eliminated out-of-memory collector restarts under 5x burst traffic.',
          'Mean time to root-cause diagnosis reduced through unified trace correlation.',
          'Predictable CPU/RAM footprint across staging and production clusters.',
        ],
        id: [
          'Menghilangkan restart kolektor akibat kehabisan memori saat lonjakan trafik 5x.',
          'Mempercepat pelacakan akar masalah berkat korelasi trace terpadu.',
          'Konsumsi CPU/RAM lebih terprediksi di lingkungan staging dan produksi.',
        ],
      },
    },
  },
];
