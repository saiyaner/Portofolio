import { Locale } from '../data/i18n';

export type LocalizedText = Record<Locale, string>;

export interface TechnologyItem {
  id: string;
  name: string;
  materialName: string;
  glbPath: string;
  accentColor: string;
  roughness: number;
  metallic: number;
  learningStatus: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  /** Entry offset [x, y, z] for Scene C choreographed transition */
  entryOffset: [number, number, number];
  /** Composition slot [x, y, z, rotY] for Scene D multi-sculpture arrangement */
  compositionSlot: [number, number, number, number];
}

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: 'php',
    name: 'PHP',
    materialName: 'Royal Blue Enamel & White Satin',
    glbPath: '/models/php.glb',
    accentColor: '#777BB4',
    roughness: 0.32,
    metallic: 0.05,
    learningStatus: { en: 'Production Mastery', id: 'Mahir (Produksi)' },
    category: { en: 'Backend Runtime', id: 'Runtime Backend' },
    description: {
      en: 'Sculpted in royal blue satin enamel with raised white satin lettering. Powers resilient server-side architectures and high-throughput web backends.',
      id: 'Dibuat dengan satin enamel biru royal dan tipografi putih timbul. Menopang arsitektur server-side yang tangguh dan layanan backend berkinerja tinggi.',
    },
    entryOffset: [-3.2, 0.4, -1.2],
    compositionSlot: [-2.6, 0.75, -0.4, 0.28],
  },
  {
    id: 'rust',
    name: 'Rust',
    materialName: 'Titanium White Ceramic',
    glbPath: '/models/rust.glb',
    accentColor: '#F2F3F5',
    roughness: 0.38,
    metallic: 0.18,
    learningStatus: { en: 'Systems & Wasm', id: 'Sistem & Wasm' },
    category: { en: 'Systems Language', id: 'Bahasa Sistem' },
    description: {
      en: 'Finished in matte titanium white ceramic-metal. Engineered for zero-cost abstractions, memory safety, and deterministic performance.',
      id: 'Finishing keramik-metal putih titanium matte. Dirancang untuk abstraksi zero-cost, keamanan memori, dan performa deterministik.',
    },
    entryOffset: [3.2, -0.3, -1.0],
    compositionSlot: [-1.45, -0.95, 0.55, -0.2],
  },
  {
    id: 'java',
    name: 'Java',
    materialName: 'Dual Satin Enamel',
    glbPath: '/models/java.glb',
    accentColor: '#F89820',
    roughness: 0.3,
    metallic: 0.1,
    learningStatus: { en: 'Enterprise Architecture', id: 'Arsitektur Enterprise' },
    category: { en: 'JVM Ecosystem', id: 'Ekosistem JVM' },
    description: {
      en: 'Harmonized dual-material satin enamel pairing warm amber steam with slate-blue porcelain. Built for concurrent, strongly-typed enterprise services.',
      id: 'Kombinasi dua material satin enamel antara uap oranye hangat dan porselen biru-slate. Andal untuk layanan enterprise konkuren yang terstruktur.',
    },
    entryOffset: [0.0, 2.8, -1.4],
    compositionSlot: [0.15, 0.9, -0.9, 0.15],
  },
  {
    id: 'python',
    name: 'Python',
    materialName: 'Dual Color Enamel',
    glbPath: '/models/python.glb',
    accentColor: '#FFD43B',
    roughness: 0.28,
    metallic: 0.08,
    learningStatus: { en: 'AI & Automation', id: 'AI & Otomasi' },
    category: { en: 'Scripting & ML', id: 'Scripting & ML' },
    description: {
      en: 'Two-tone smooth satin enamel in cobalt blue and cadmium yellow. Drives data pipelines, procedural tooling, and machine learning workflows.',
      id: 'Satin enamel dua warna biru kobalt dan kuning kadmium. Menggerakkan pipeline data, perkakas prosedural, dan alur kerja otomasi.',
    },
    entryOffset: [-2.8, -1.6, -1.0],
    compositionSlot: [1.35, -0.5, 0.35, -0.32],
  },
  {
    id: 'laravel',
    name: 'Laravel',
    materialName: 'Ruby Red Enamel',
    glbPath: '/models/laravel.glb',
    accentColor: '#FF2D20',
    roughness: 0.3,
    metallic: 0.12,
    learningStatus: { en: 'Production Mastery', id: 'Mahir (Produksi)' },
    category: { en: 'Full-Stack Framework', id: 'Framework Full-Stack' },
    description: {
      en: 'Deep ruby red satin enamel with crisp architectural bevels. Expressive full-stack framework for crafting elegant APIs and modern web applications.',
      id: 'Satin enamel merah rubi dengan bevel arsitektural tegas. Framework full-stack ekspresif untuk membangun API rapi dan aplikasi web modern.',
    },
    entryOffset: [2.9, 1.5, -1.2],
    compositionSlot: [2.55, 0.7, -0.35, -0.28],
  },
  {
    id: 'vue',
    name: 'Vue.js',
    materialName: 'Emerald Green Enamel',
    glbPath: '/models/vue.glb',
    accentColor: '#42B883',
    roughness: 0.32,
    metallic: 0.08,
    learningStatus: { en: 'UI Engineering', id: 'Rekayasa UI' },
    category: { en: 'Frontend Framework', id: 'Framework Frontend' },
    description: {
      en: 'Dual-shade emerald and slate-green satin enamel. Reactive component architecture tailored for fluid, accessible user interfaces.',
      id: 'Satin enamel dua nuansa hijau zamrud dan slate. Arsitektur komponen reaktif untuk antarmuka pengguna yang mulus dan aksesibel.',
    },
    entryOffset: [0.0, -2.7, -1.2],
    compositionSlot: [-1.85, -0.15, -1.35, 0.22],
  },
  {
    id: 'docker',
    name: 'Docker',
    materialName: 'Ocean Blue Polymer',
    glbPath: '/models/docker.glb',
    accentColor: '#2496ED',
    roughness: 0.35,
    metallic: 0.05,
    learningStatus: { en: 'DevOps & Containers', id: 'DevOps & Kontainer' },
    category: { en: 'Containerization', id: 'Kontainerisasi' },
    description: {
      en: 'Satin ocean-blue polymer coating. Encapsulates reproducible environments, multi-stage builds, and portable microservice deployments.',
      id: 'Lapisan polimer satin biru samudra. Menjamin lingkungan eksekusi yang konsisten, multi-stage build, dan deployment layanan yang portabel.',
    },
    entryOffset: [-3.4, 0.0, -1.5],
    compositionSlot: [0.25, -0.1, 0.75, 0.12],
  },
  {
    id: 'arch-linux',
    name: 'Arch Linux',
    materialName: 'Anodized Blue Aluminum',
    glbPath: '/models/arch-linux.glb',
    accentColor: '#1793D1',
    roughness: 0.34,
    metallic: 0.55,
    learningStatus: { en: 'Daily Driver', id: 'Sistem Harian' },
    category: { en: 'Operating System', id: 'Sistem Operasi' },
    description: {
      en: 'Bead-blasted satin anodized aluminum in signature cyan-blue. Minimalist, rolling-release Linux environment tuned from the kernel up.',
      id: 'Aluminium anodized satin biru sian. Lingkungan Linux rolling-release minimalis yang dikonfigurasi langsung dari tingkat sistem.',
    },
    entryOffset: [3.4, 0.0, -1.5],
    compositionSlot: [1.85, 0.15, -1.25, -0.22],
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  year: string;
  accentColor: string;
  /** Optional: drop screenshot in website/public/projects/... and set path e.g. '/projects/materialcraft.png' */
  image?: string;
  /** Optional: set URLs to reveal Live Demo / Source Code buttons inside the modal */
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
    accentColor: '#777BB4',
    image: '',
    demoUrl: '',
    repoUrl: '',
    stack: ['Python', 'Three.js', 'WebGL', 'GLSL'],
    summary: {
      en: 'Automated procedural PBR texture synthesis and watertight contour extrusion pipeline turning 2D brand marks into web-ready 3D sculptures.',
      id: 'Pipeline otomatis sintesis tekstur PBR prosedural dan ekstrusi kontur 3D yang mengubah logo 2D menjadi aset glTF siap-web.',
    },
    caseStudy: {
      problem: {
        en: 'High-resolution 16-bit PBR maps and unoptimized meshes often stall browser rendering on modest hardware, while manual Blender prep slows down iteration.',
        id: 'Peta PBR 16-bit resolusi tinggi dan mesh yang belum teroptimasi sering membebani browser pada perangkat standar, sedangkan persiapan manual di Blender memperlambat iterasi.',
      },
      role: {
        en: 'System Analyst & Creative Technologist — designed the contour-extraction algorithm, ORM texture packing spec, and modular Three.js runtime loader.',
        id: 'System Analyst & Creative Technologist — merancang algoritma ekstraksi kontur sub-piksel, spesifikasi packing tekstur ORM, serta loader runtime Three.js.',
      },
      architecture: {
        en: 'Sub-pixel Marching Squares extracts smooth Bezier-like outlines from reference marks, followed by creased-normal beveling in Three.js and 512px ORM (AO/Roughness/Metallic) glTF binary packing.',
        id: 'Marching Squares sub-piksel mengekstrak kontur halus dari gambar referensi, dilanjutkan beveling creased-normal di Three.js dan packing biner glTF dengan tekstur ORM 512px.',
      },
      impact: {
        // Draft metrics — replace with final data when available
        en: [
          'Reduced per-asset texture payload by ~65% via RGB ORM channel packing.',
          'Maintained smooth 60fps scroll-scrubbed rendering with DPR capping and lazy GLB mounting.',
          'Delivered 8 independently editable procedural material presets.',
        ],
        id: [
          'Menekan ukuran aset tekstur sekitar ~65% melalui channel packing RGB ORM.',
          'Menjaga rendering 60fps yang mulus dengan pembatasan DPR dan lazy mounting GLB.',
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
    accentColor: '#FF2D20',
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
        id: 'Layanan domain modular berbasis Laravel dengan replika baca PostgreSQL, antrean job Redis, dan kontainer Docker multi-stage yang konsisten.',
      },
      impact: {
        // Draft metrics — replace with final data when available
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
    accentColor: '#42B883',
    image: '',
    demoUrl: '',
    repoUrl: '',
    stack: ['Vue.js', 'TypeScript', 'Rust', 'Arch Linux'],
    summary: {
      en: 'Accessible interface primitives paired with WebAssembly layout solvers for fluid 60fps interactive data visualizations.',
      id: 'Primitif antarmuka aksesibel yang dipadukan dengan solver tata letak WebAssembly untuk visualisasi data interaktif 60fps.',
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
        // Draft metrics — replace with final data when available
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
    accentColor: '#1793D1',
    image: '',
    demoUrl: '',
    repoUrl: '',
    stack: ['Java', 'Rust', 'Docker', 'Python'],
    summary: {
      en: 'Low-overhead stream processor aggregating distributed trace spans across containerized clusters with deterministic memory bounds.',
      id: 'Pemroses aliran data ringan yang mengagregasi trace terdistribusi lintas kluster kontainer dengan batas memori deterministik.',
    },
    caseStudy: {
      problem: {
        en: 'Spikes in microservice error logs overwhelmed existing JVM collectors, causing GC pauses and dropped diagnostic spans during incidents.',
        id: 'Lonjakan log error microservice sering membebani kolektor lama sehingga memicu jeda GC dan hilangnya data trace saat insiden.',
      },
      role: {
        en: 'System Analyst & Backend Engineer — analyzed throughput bottlenecks, designed ring-buffer ingestion, and built diagnostic aggregation views.',
        id: 'System Analyst & Backend Engineer — menganalisis bottleneck throughput, merancang ingesti ring-buffer, dan membangun agregasi diagnostik.',
      },
      architecture: {
        en: 'Java ingestion gateway paired with bounded-memory batching, Python anomaly-scoring scripts, and containerized Prometheus/Grafana exporters.',
        id: 'Gateway ingesti Java dengan batching memori terbatas, skrip skoring anomali Python, dan exporter metrik terkontainerisasi.',
      },
      impact: {
        // Draft metrics — replace with final data when available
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

export interface CareerMilestone {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  location: string;
  summary: LocalizedText;
  highlights: Record<Locale, string[]>;
  stack: string[];
  accentColor: string;
}

/**
 * Centralized Career Journey entries.
 * Replace draft roles, periods, and organizations with your exact history.
 */
export const CAREER_JOURNEY: CareerMilestone[] = [
  {
    id: 'systems-foundation',
    period: { en: '2021 — 2022', id: '2021 — 2022' },
    role: {
      en: 'Systems & Linux Engineering Foundations',
      id: 'Fondasi Sistem Linux & Pemrograman',
    },
    organization: {
      en: 'Independent Research & Tooling · Bali',
      id: 'Riset Mandiri & Otomasi Sistem · Bali',
    },
    location: 'Arch Linux · Python',
    summary: {
      en: 'Built deep familiarity with Linux system internals, shell automation, and structured data modeling before moving into full-stack web engineering.',
      id: 'Membangun pemahaman mendalam tentang internal sistem Linux, otomasi skrip, serta pemodelan data terstruktur sebelum berfokus ke rekayasa web full-stack.',
    },
    highlights: {
      en: [
        'Configured reproducible Arch Linux development environments and automated setup scripts.',
        'Developed Python CLI utilities for data parsing, validation, and workflow automation.',
      ],
      id: [
        'Menyusun lingkungan pengembangan Arch Linux yang terstruktur dan skrip otomasi.',
        'Membangun utilitas CLI Python untuk parsing, validasi data, dan otomasi alur kerja.',
      ],
    },
    stack: ['Arch Linux', 'Python'],
    accentColor: '#1793D1',
  },
  {
    id: 'backend-analyst',
    period: { en: '2022 — 2023', id: '2022 — 2023' },
    role: {
      en: 'Backend Developer & Junior System Analyst',
      id: 'Backend Developer & Junior System Analyst',
    },
    organization: {
      en: 'Web Platform & Information Systems',
      id: 'Pengembangan Sistem Informasi & Platform Web',
    },
    location: 'PHP · Laravel · Java',
    summary: {
      en: 'Translated business requirements into normalized database schemas, UML/DFD specifications, and maintainable REST APIs for operational web systems.',
      id: 'Menerjemahkan kebutuhan bisnis menjadi skema basis data ternormalisasi, spesifikasi alur sistem, dan REST API yang terawat untuk sistem operasional.',
    },
    highlights: {
      en: [
        'Authored system requirement specs, ERD designs, and API contracts for multi-role platforms.',
        'Implemented secure authentication, RBAC permissions, and reporting modules in PHP & Laravel.',
        'Built concurrent background service integrations using Java.',
      ],
      id: [
        'Menyusun spesifikasi kebutuhan sistem, perancangan ERD, dan kontrak API untuk platform multi-peran.',
        'Mengimplementasikan autentikasi aman, hak akses RBAC, dan modul pelaporan dengan PHP & Laravel.',
        'Membangun integrasi layanan latar belakang konkuren menggunakan Java.',
      ],
    },
    stack: ['PHP', 'Laravel', 'Java'],
    accentColor: '#FF2D20',
  },
  {
    id: 'fullstack-devops',
    period: { en: '2023 — 2024', id: '2023 — 2024' },
    role: {
      en: 'Full-Stack Developer & Infrastructure Lead',
      id: 'Full-Stack Developer & Infrastruktur',
    },
    organization: {
      en: 'Product Engineering & Cloud Delivery',
      id: 'Rekayasa Produk & Pengiriman Cloud',
    },
    location: 'Vue.js · Laravel · Docker',
    summary: {
      en: 'Bridged reactive frontend architecture with containerized backend deployments, ensuring consistent environments from local development to production.',
      id: 'Menjembatani arsitektur frontend reaktif dengan deployment backend terkontainerisasi agar lingkungan pengembangan hingga produksi tetap konsisten.',
    },
    highlights: {
      en: [
        'Architected modular Vue.js dashboards with reusable state management and accessible UI patterns.',
        'Standardized multi-stage Dockerfiles and reverse-proxy routing for reliable releases.',
      ],
      id: [
        'Merancang dashboard Vue.js modular dengan manajemen state yang rapi dan pola UI aksesibel.',
        'Menstandarkan Dockerfile multi-stage dan konfigurasi layanan kontainer untuk rilis yang stabil.',
      ],
    },
    stack: ['Vue.js', 'Docker', 'Laravel'],
    accentColor: '#42B883',
  },
  {
    id: 'fullstack-system-analyst',
    period: { en: '2025 — Present', id: '2025 — Sekarang' },
    role: {
      en: 'Full-Stack Developer & System Analyst',
      id: 'Full-Stack Developer & System Analyst',
    },
    organization: {
      en: 'Independent Practice · Abianbase, Bali',
      id: 'Praktik Independen · Abianbase, Bali',
    },
    location: 'Abianbase, Bali · Remote',
    summary: {
      en: 'End-to-end system analysis, scalable full-stack architecture, and interactive 3D web experiences combining engineering rigor with refined visual craft.',
      id: 'Analisis sistem menyeluruh, arsitektur full-stack skalabel, serta pengalaman web 3D interaktif yang memadukan ketelitian teknis dan estetika modern.',
    },
    highlights: {
      en: [
        'Lead system analysis, API modeling, and full-stack delivery for web applications.',
        'Explore Rust systems tooling and procedural PBR + Three.js motion experiences.',
      ],
      id: [
        'Memimpin analisis sistem, pemodelan API, dan pengembangan full-stack aplikasi web.',
        'Mengembangkan perkakas sistem dengan Rust serta pengalaman gerak WebGL/Three.js berbasis PBR.',
      ],
    },
    stack: ['Laravel', 'Vue.js', 'Rust', 'Docker'],
    accentColor: '#F2F3F5',
  },
];
