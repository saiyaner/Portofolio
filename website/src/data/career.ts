import { Locale, LocalizedText } from './i18n';

export interface CareerMilestone {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  location: string;
  summary: LocalizedText;
  highlights: Record<Locale, string[]>;
  stack: string[];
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
  },
  {
    id: 'fullstack-system-analyst',
    period: { en: '2025 — Present', id: '2025 — Sekarang' },
    role: {
      en: 'Full-Stack Developer & System Analyst',
      id: 'Full-Stack Developer & System Analyst',
    },
    organization: {
      en: 'Independent Practice · Bali',
      id: 'Praktik Independen · Bali',
    },
    location: 'Bali · Remote',
    summary: {
      en: 'End-to-end system analysis, scalable full-stack architecture, and interactive web experiences combining engineering rigor with refined visual precision.',
      id: 'Analisis sistem menyeluruh, arsitektur full-stack skalabel, serta pengalaman web interaktif yang memadukan ketelitian teknis dan presisi visual.',
    },
    highlights: {
      en: [
        'Lead system analysis, API modeling, and full-stack delivery for web applications.',
        'Explore Rust systems tooling and procedural PBR + interactive motion experiences.',
      ],
      id: [
        'Memimpin analisis sistem, pemodelan API, dan pengembangan full-stack aplikasi web.',
        'Mengembangkan perkakas sistem dengan Rust serta pengalaman gerak interaktif berbasis PBR.',
      ],
    },
    stack: ['Laravel', 'Vue.js', 'Rust', 'Docker'],
  },
];
