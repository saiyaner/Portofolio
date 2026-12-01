/**
 * Centralized owner profile & contact configuration.
 * Update any field below to customize identity, links, or CV path.
 */
export const PROFILE = {
  fullName: 'Angga Lesmana',
  brandName: 'ANGGA LESMANA',
  role: {
    en: 'Full-Stack Developer & System Analyst',
    id: 'Full-Stack Developer & System Analyst',
  },
  location: 'Bali, Indonesia',
  timezoneLabel: 'BALI · WITA',
  bio: {
    en: 'Full-Stack Developer & System Analyst based in Bali, designing scalable system architectures, resilient APIs, and precision-crafted web interfaces.',
    id: 'Full-Stack Developer & System Analyst berbasis di Bali yang merancang arsitektur sistem skalabel, API yang tangguh, dan antarmuka web yang presisi.',
  },
  availability: {
    isAvailable: true,
    en: 'Available for freelance, contract, & full-time roles',
    id: 'Tersedia untuk proyek freelance, kontrak, & full-time',
  },
  email: 'windahnurul65@gmail.com',
  githubUrl: 'https://github.com/saiyaner',
  /** Optional: leave empty ('') to keep LinkedIn hidden until ready */
  linkedinUrl: '',
  /** Place your PDF at website/public/cv.pdf or update this path */
  cvPath: '/cv.pdf',
} as const;
