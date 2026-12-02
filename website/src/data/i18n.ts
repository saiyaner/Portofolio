export type Locale = 'en' | 'id';
export type LocalizedText = Record<Locale, string>;

export const TRANSLATIONS = {
  en: {
    nav: {
      about: 'About',
      system: 'System',
      sculptures: '3D Stack',
      projects: 'Projects',
      career: 'Career',
      contact: 'Contact',
    },
    hero: {
      eyebrow: '01 / INTRODUCTION',
      headline: 'System precision meets full-stack craft.',
      exploreProjects: 'Explore Projects',
      getInTouch: 'Get in Touch',
      roleLabel: 'Role',
      roleValue: 'Full-Stack & Analyst',
      baseLabel: 'Base',
      stackLabel: 'Core Stack',
      craftLabel: '3D Craft',
      craftValue: '8 PBR Sculptures',
    },
    capabilities: {
      eyebrow: '02 / CAPABILITIES & ENGINEERING APPROACH',
      title: 'How I Think & Build',
      subtitle:
        'Every product starts with rigorous system analysis—mapping business constraints into clean data models, resilient APIs, and expressive interfaces.',
      diagramLabel: 'TECHNICAL FLOW DIAGRAM',
      stackLabel: 'CORE TECHNOLOGIES',
    },
    stack3d: {
      eyebrow: '02.5 / INTERACTIVE 3D STACK',
      title: 'MaterialCraft 3D Sculptures',
      subtitle:
        'Each core technology is authored as an independent GLB sculpture with procedural PBR finishes. Select any item or move your pointer over the 3D background to inspect.',
      materialLabel: 'MATERIAL FINISH',
      roughnessLabel: 'ROUGHNESS',
      metallicLabel: 'METALLIC',
      fallbackNote: 'Interactive 3D view unavailable — showing static specification.',
    },
    projects: {
      eyebrow: '03 / SELECTED WORKS',
      title: 'Selected Projects',
      subtitle:
        'Production systems, procedural tooling, and kinetic web architectures. Select any project to inspect its full case study.',
      stageLabel: 'PREVIEW STAGE',
      viewCaseStudy: 'Read Case Study',
      drawer: {
        problemLabel: 'Problem & Background',
        roleLabel: 'Role & Responsibilities',
        architectureLabel: 'Architecture & Technical Solution',
        impactLabel: 'Impact & Outcomes',
        stackLabel: 'Tech Stack',
        liveDemo: 'Live Demo',
        sourceCode: 'Source Code',
        close: 'Close case study drawer',
      },
    },
    career: {
      eyebrow: '04 / CAREER JOURNEY',
      title: 'Career Journey',
      subtitle:
        'A progressive path from Linux systems foundations and analytical modeling to full-stack product delivery and interactive 3D engineering.',
      focusLabel: 'CURRENT FOCUS',
      focusValue: 'Scalable Web Architectures, System Analysis & Interactive UI',
      locationLabel: 'BASE',
    },
    contact: {
      eyebrow: '05 / CONTACT',
      title: 'Let’s architect your next system.',
      subtitle:
        'Open for freelance builds, system analysis & API consulting, or full-time engineering roles.',
      emailLabel: 'DIRECT EMAIL',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      downloadCv: 'Download CV (PDF)',
    },
    footer: {
      rights: 'All rights reserved.',
      backToTop: 'Back to Top',
    },
  },
  id: {
    nav: {
      about: 'Tentang',
      system: 'Sistem',
      sculptures: 'Koleksi 3D',
      projects: 'Proyek',
      career: 'Karier',
      contact: 'Kontak',
    },
    hero: {
      eyebrow: '01 / PERKENALAN',
      headline: 'Presisi sistem berpadu rekayasa full-stack.',
      exploreProjects: 'Jelajahi Proyek',
      getInTouch: 'Hubungi Saya',
      roleLabel: 'Peran',
      roleValue: 'Full-Stack & Analis',
      baseLabel: 'Domisili',
      stackLabel: 'Stack Utama',
      craftLabel: 'Karya 3D',
      craftValue: '8 Objek PBR',
    },
    capabilities: {
      eyebrow: '02 / KAPABILITAS & PENDEKATAN REKAYASA',
      title: 'Cara Saya Berpikir & Membangun',
      subtitle:
        'Setiap produk dimulai dari analisis sistem yang matang—memetakan kebutuhan bisnis menjadi model data yang rapi, API yang tangguh, serta antarmuka yang presisi.',
      diagramLabel: 'DIAGRAM ALUR TEKNIS',
      stackLabel: 'TEKNOLOGI INTI',
    },
    stack3d: {
      eyebrow: '02.5 / KOLEKSI 3D INTERAKTIF',
      title: 'Koleksi 3D MaterialCraft',
      subtitle:
        'Setiap teknologi inti dibuat sebagai objek 3D GLB independen dengan material PBR prosedural. Pilih teknologi atau arahkan kursor ke latar 3D untuk mengamati detailnya.',
      materialLabel: 'FINISHING MATERIAL',
      roughnessLabel: 'ROUGHNESS',
      metallicLabel: 'METALLIC',
      fallbackNote: 'Tampilan 3D tidak tersedia — menampilkan spesifikasi statis.',
    },
    projects: {
      eyebrow: '03 / KARYA PILIHAN',
      title: 'Proyek Pilihan',
      subtitle:
        'Sistem produksi, perkakas otomatis, dan arsitektur web kinetik. Pilih proyek mana saja untuk membaca studi kasus lengkapnya.',
      stageLabel: 'PRATINJAU PROYEK',
      viewCaseStudy: 'Baca Studi Kasus',
      drawer: {
        problemLabel: 'Latar Belakang Masalah',
        roleLabel: 'Peran & Tanggung Jawab',
        architectureLabel: 'Arsitektur & Solusi Teknis',
        impactLabel: 'Dampak & Hasil',
        stackLabel: 'Tech Stack',
        liveDemo: 'Demo Langsung',
        sourceCode: 'Kode Sumber',
        close: 'Tutup panel studi kasus',
      },
    },
    career: {
      eyebrow: '04 / PERJALANAN KARIER',
      title: 'Perjalanan Karier',
      subtitle:
        'Perjalanan bertahap dari fondasi sistem Linux dan pemodelan analisis hingga pengiriman produk full-stack dan rekayasa web 3D interaktif.',
      focusLabel: 'FOKUS SAAT INI',
      focusValue: 'Arsitektur Web Skalabel, Analisis Sistem & UI Interaktif',
      locationLabel: 'DOMISILI',
    },
    contact: {
      eyebrow: '05 / KONTAK',
      title: 'Mari rancang sistem Anda berikutnya.',
      subtitle:
        'Terbuka untuk proyek freelance, konsultasi analisis sistem & API, maupun kerja sama purnawaktu (full-time).',
      emailLabel: 'EMAIL LANGSUNG',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      downloadCv: 'Unduh CV (PDF)',
    },
    footer: {
      rights: 'Hak cipta dilindungi.',
      backToTop: 'Kembali ke Atas',
    },
  },
} as const;
