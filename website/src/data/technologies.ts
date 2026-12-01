export interface TechnologyItem {
  id: string;
  name: string;
  materialName: string;
  glbPath: string;
  accentColor: string;
  roughness: number;
  metallic: number;
  learningStatus: string;
  category: string;
  description: string;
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
    learningStatus: 'Production Mastery',
    category: 'Backend Runtime',
    description:
      'Sculpted in royal blue satin enamel with raised white satin lettering. Powers resilient server-side architectures and high-throughput web backends.',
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
    learningStatus: 'Systems & Wasm',
    category: 'Systems Language',
    description:
      'Finished in matte titanium white ceramic-metal. Engineered for zero-cost abstractions, memory safety, and deterministic performance.',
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
    learningStatus: 'Enterprise Architecture',
    category: 'JVM Ecosystem',
    description:
      'Harmonized dual-material satin enamel pairing warm amber steam with slate-blue porcelain. Built for concurrent, strongly-typed enterprise services.',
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
    learningStatus: 'AI & Automation',
    category: 'Scripting & ML',
    description:
      'Two-tone smooth satin enamel in cobalt blue and cadmium yellow. Drives data pipelines, procedural tooling, and machine learning workflows.',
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
    learningStatus: 'Production Mastery',
    category: 'Full-Stack Framework',
    description:
      'Deep ruby red satin enamel with crisp architectural bevels. Expressive full-stack framework for crafting elegant APIs and modern web applications.',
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
    learningStatus: 'UI Engineering',
    category: 'Frontend Framework',
    description:
      'Dual-shade emerald and slate-green satin enamel. Reactive component architecture tailored for fluid, accessible user interfaces.',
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
    learningStatus: 'DevOps & Containers',
    category: 'Containerization',
    description:
      'Satin ocean-blue polymer coating. Encapsulates reproducible environments, multi-stage builds, and portable microservice deployments.',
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
    learningStatus: 'Daily Driver',
    category: 'Operating System',
    description:
      'Bead-blasted satin anodized aluminum in signature cyan-blue. Minimalist, rolling-release Linux environment tuned from the kernel up.',
    entryOffset: [3.4, 0.0, -1.5],
    compositionSlot: [1.85, 0.15, -1.25, -0.22],
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  stack: string[];
  summary: string;
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'material-pipeline',
    index: '01',
    title: 'MaterialCraft PBR Pipeline',
    subtitle: 'Procedural Surface Authoring & GLB Export',
    year: '2026',
    stack: ['Python', 'Three.js', 'WebGL'],
    summary:
      'Automated procedural PBR texture synthesis and watertight contour extrusion pipeline turning 2D brand marks into web-ready 3D sculptures.',
  },
  {
    id: 'distributed-api',
    index: '02',
    title: 'Aether Core API',
    subtitle: 'High-Concurrency Service Mesh',
    year: '2026',
    stack: ['Laravel', 'PHP', 'Docker'],
    summary:
      'Multi-tenant backend platform engineered with strict domain boundaries, containerized worker queues, and sub-20ms edge caching.',
  },
  {
    id: 'kinetic-ui',
    index: '03',
    title: 'Kinesis Design System',
    subtitle: 'Motion-First Component Architecture',
    year: '2025',
    stack: ['Vue.js', 'Rust', 'Arch Linux'],
    summary:
      'Accessible interface primitives paired with WebAssembly layout solvers for smooth 60fps interactive data visualizations.',
  },
  {
    id: 'telemetry-engine',
    index: '04',
    title: 'Vektor Telemetry',
    subtitle: 'Real-Time Observability Collector',
    year: '2025',
    stack: ['Java', 'Rust', 'Docker'],
    summary:
      'Low-overhead stream processor aggregating distributed trace spans across containerized clusters with deterministic memory bounds.',
  },
];

export interface CareerMilestone {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accentColor: string;
}

export const CAREER_JOURNEY: CareerMilestone[] = [
  {
    id: 'systems-foundation',
    period: '2021 — 2022',
    role: 'Linux & Systems Exploration',
    organization: 'Independent Engineering',
    location: 'Arch Linux · Python',
    summary:
      'Started from bare-metal Linux configuration, shell automation, and algorithmic problem solving—building strong intuition for OS internals and scripting.',
    highlights: [
      'Configured custom Arch Linux workstations and reproducible dotfiles',
      'Built CLI automation and data-processing scripts in Python',
    ],
    stack: ['Arch Linux', 'Python'],
    accentColor: '#1793D1',
  },
  {
    id: 'backend-architecture',
    period: '2022 — 2023',
    role: 'Backend & API Developer',
    organization: 'Web Platform Engineering',
    location: 'PHP · Laravel · Java',
    summary:
      'Transitioned into production web backends, designing relational schemas, RESTful APIs, and concurrent services with clean domain separation.',
    highlights: [
      'Delivered multi-module business platforms using PHP & Laravel',
      'Engineered strongly-typed service workers and batch processors in Java',
    ],
    stack: ['PHP', 'Laravel', 'Java'],
    accentColor: '#FF2D20',
  },
  {
    id: 'frontend-containers',
    period: '2023 — 2024',
    role: 'Full-Stack & DevOps Engineer',
    organization: 'Product & Infrastructure',
    location: 'Vue.js · Docker',
    summary:
      'Unified reactive frontend architecture with containerized deployment pipelines, bridging design systems and reliable cloud delivery.',
    highlights: [
      'Crafted modular component libraries and state-driven interfaces in Vue.js',
      'Standardized multi-stage Docker builds and zero-downtime deployments',
    ],
    stack: ['Vue.js', 'Docker', 'Laravel'],
    accentColor: '#42B883',
  },
  {
    id: 'creative-3d-systems',
    period: '2025 — Present',
    role: 'Creative Systems & 3D Web Developer',
    organization: 'Studio / 01',
    location: 'Rust · WebGL · Three.js',
    summary:
      'Combining low-level performance engineering in Rust with procedural PBR authoring and choreographed 3D motion experiences on the web.',
    highlights: [
      'Authored custom MaterialCraft PBR pipelines and lightweight GLB assets',
      'Built scroll-scrubbed, pointer-responsive 3D web exhibitions at 60fps',
    ],
    stack: ['Rust', 'Three.js', 'Docker'],
    accentColor: '#F2F3F5',
  },
];
