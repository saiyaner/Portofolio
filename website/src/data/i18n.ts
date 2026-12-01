export type Locale = 'en' | 'id';

export const TRANSLATIONS = {
  en: {
    nav: {
      material: 'Material',
      sculptures: 'Sculptures',
      collection: 'Collection',
      career: 'Career',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Full-Stack Developer & System Analyst · Bali, Indonesia',
      headlineTop: 'Sculpted',
      headlineBottom: 'Engineering.',
      indexTitle: 'Portfolio Profile',
      indexEdition: '2026 Edition',
      statSculpturesLabel: 'Sculptures',
      statSculpturesValue: '08 Models',
      statSurfaceLabel: 'Architecture',
      statSurfaceValue: 'Full-Stack & 3D',
      statInteractionLabel: 'Interaction',
      statInteractionValue: 'Pointer + Scroll',
      scrollCue: 'Scroll to explore',
      downloadCv: 'Download CV',
    },
    material: {
      eyebrow: '01 / Material & Form',
      titleTop: 'Tactile surfaces',
      titleBottom: 'in motion.',
      description:
        'Every emblem is authored as an independent glTF sculpture with custom procedural PBR maps—micro-grain normals, calibrated satin roughness, and subtle anodized or ceramic metallicity.',
      baseLabel: 'Base',
      roughnessLabel: 'Roughness',
      metallicLabel: 'Metallic',
    },
    showcase: {
      eyebrow: '02 / Technology Showcase',
      fallbackHint: 'Static editorial preview (WebGL disabled)',
    },
    composition: {
      eyebrow: '03 / Spatial Composition',
      activeCount: '8 Sculptures Active',
      staticCount: '8 Core Technologies',
      titleTop: 'Eight disciplines,',
      titleBottom: 'one cohesive stack.',
      description3d:
        'Hover over any sculpture in the constellation to inspect its surface finish and engineering role.',
      descriptionFallback:
        'A unified engineering stack spanning systems programming, backend APIs, reactive interfaces, and containerized delivery.',
    },
    career: {
      eyebrow: '04 / Career Journey',
      title: 'Career Journey.',
      description:
        'Evolution across systems analysis, backend architecture, containerized DevOps, and interactive 3D web engineering.',
      focusLabel: 'Current Focus',
      focusValue: 'Scalable Web Systems, API Architecture & Interactive 3D',
    },
    projects: {
      eyebrow: '05 / Selected Works',
      title: 'Selected Projects',
      subtitle:
        'Systems, procedural tooling, and kinetic web experiences built across the stack. Click any card to read the case study.',
      viewCaseStudy: 'View Case Study',
      modal: {
        problemLabel: 'Problem & Background',
        roleLabel: 'Role & Responsibilities',
        architectureLabel: 'Architecture & Technical Solution',
        impactLabel: 'Impact & Outcomes',
        stackLabel: 'Tech Stack',
        liveDemo: 'Live Demo',
        sourceCode: 'Source Code',
        close: 'Close modal',
      },
    },
    contact: {
      eyebrow: '06 / Get in Touch',
      title: 'Let’s build something resilient.',
      subtitle:
        'Open for freelance engagements, system architecture consulting, and full-time engineering opportunities.',
      emailLabel: 'Direct Email',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      githubLabel: 'GitHub Profile',
      linkedinLabel: 'LinkedIn',
      cvLabel: 'Curriculum Vitae',
      downloadCv: 'Download CV (PDF)',
    },
    hud: {
      inspecting: 'Inspecting Sculpture',
      scenePrefix: 'Scene',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  id: {
    nav: {
      material: 'Material',
      sculptures: 'Teknologi',
      collection: 'Koleksi',
      career: 'Karier',
      projects: 'Proyek',
      contact: 'Kontak',
    },
    hero: {
      eyebrow: 'Full-Stack Developer & System Analyst · Bali, Indonesia',
      headlineTop: 'Sculpted',
      headlineBottom: 'Engineering.',
      indexTitle: 'Profil Portofolio',
      indexEdition: 'Edisi 2026',
      statSculpturesLabel: 'Objek 3D',
      statSculpturesValue: '08 Model',
      statSurfaceLabel: 'Fokus',
      statSurfaceValue: 'Full-Stack & 3D',
      statInteractionLabel: 'Interaksi',
      statInteractionValue: 'Pointer + Scroll',
      scrollCue: 'Gulir untuk menjelajah',
      downloadCv: 'Unduh CV',
    },
    material: {
      eyebrow: '01 / Material & Bentuk',
      titleTop: 'Permukaan taktil',
      titleBottom: 'dalam gerak.',
      description:
        'Setiap logo dirancang sebagai objek glTF independen dengan peta PBR prosedural khusus—normal mikro-grain, roughness satin terkalibrasi, serta kilau metalik anodized atau keramik yang halus.',
      baseLabel: 'Warna Dasar',
      roughnessLabel: 'Roughness',
      metallicLabel: 'Metallic',
    },
    showcase: {
      eyebrow: '02 / Eksplorasi Teknologi',
      fallbackHint: 'Pratinjau editorial statis (WebGL tidak aktif)',
    },
    composition: {
      eyebrow: '03 / Komposisi Spasial',
      activeCount: '8 Objek 3D Aktif',
      staticCount: '8 Teknologi Inti',
      titleTop: 'Delapan disiplin,',
      titleBottom: 'satu fondasi utuh.',
      description3d:
        'Arahkan kursor ke salah satu objek 3D pada konstelasi untuk melihat detail material dan perannya.',
      descriptionFallback:
        'Rangkaian teknologi terpadu mulai dari pemrograman sistem, arsitektur API backend, antarmuka reaktif, hingga deployment kontainer.',
    },
    career: {
      eyebrow: '04 / Perjalanan Karier',
      title: 'Perjalanan Karier.',
      description:
        'Perkembangan pengalaman dari analisis sistem dan arsitektur backend hingga DevOps kontainer dan pengalaman web 3D interaktif.',
      focusLabel: 'Fokus Saat Ini',
      focusValue: 'Sistem Web Skalabel, Arsitektur API & Web 3D Interaktif',
    },
    projects: {
      eyebrow: '05 / Karya Pilihan',
      title: 'Proyek Pilihan',
      subtitle:
        'Sistem, perkakas prosedural, dan aplikasi web kinetik yang dibangun lintas stack. Klik kartu mana saja untuk membaca studi kasus.',
      viewCaseStudy: 'Lihat Studi Kasus',
      modal: {
        problemLabel: 'Ringkasan & Latar Belakang Masalah',
        roleLabel: 'Peran & Tanggung Jawab',
        architectureLabel: 'Pendekatan Arsitektur & Solusi Teknis',
        impactLabel: 'Dampak & Hasil',
        stackLabel: 'Tech Stack',
        liveDemo: 'Live Demo',
        sourceCode: 'Source Code',
        close: 'Tutup modal',
      },
    },
    contact: {
      eyebrow: '06 / Hubungi Saya',
      title: 'Mari bangun sistem yang andal.',
      subtitle:
        'Terbuka untuk proyek freelance, konsultasi analisis & arsitektur sistem, maupun peluang kerja full-time.',
      emailLabel: 'Email Langsung',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      githubLabel: 'Profil GitHub',
      linkedinLabel: 'LinkedIn',
      cvLabel: 'Daftar Riwayat Hidup',
      downloadCv: 'Unduh CV (PDF)',
    },
    hud: {
      inspecting: 'Mengamati Objek',
      scenePrefix: 'Scene',
    },
    footer: {
      rights: 'Hak cipta dilindungi.',
    },
  },
} as const;
