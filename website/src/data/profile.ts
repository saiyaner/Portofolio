/**
 * Centralized owner profile & contact configuration.
 * Edit these values directly to update personal details, links, and CV path.
 */
export const PROFILE = {
  fullName: 'Ida Bagus Putu Angga Lesmana',
  brandName: 'ANGGA LESMANA',
  role: {
    en: 'Full-Stack Developer & System Analyst',
    id: 'Full-Stack Developer & System Analyst',
  },
  location: 'Abianbase, Bali, Indonesia',
  bio: {
    en: 'Full-Stack Developer & System Analyst based in Bali, crafting scalable web architectures, reliable APIs, and interactive digital experiences.',
    id: 'Full-Stack Developer & System Analyst berbasis di Bali yang merancang arsitektur web skalabel, API yang andal, serta pengalaman digital interaktif.',
  },
  availability: {
    isAvailable: true,
    en: 'Available for freelance, contract, & full-time roles',
    id: 'Tersedia untuk proyek freelance, kontrak, & full-time',
  },
  email: 'windahnurul65@gmail.com',
  githubUrl: 'https://github.com/saiyaner',
  /** Optional: leave empty string '' to hide LinkedIn link in Contact & Footer */
  linkedinUrl: '',
  /** Place your PDF at website/public/cv.pdf or update this path */
  cvPath: '/cv.pdf',
} as const;
