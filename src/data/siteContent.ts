export type NavigationItem = {
  label: string
  href: string
}

export type CaseStudy = {
  name: string
  description: string
  actionLabel: string
  actionHref: string
  mediaType: 'video'
  mediaSrc: string
  aspectClass: string
  theme: 'dark' | 'mid'
  alt: string
}

export type PortfolioItem = {
  name: string
  descriptor: string
  detail: string
  href: string
}

export const siteContent = {
  brand: {
    name: 'zarzmra',
    shortName: 'zz',
    eyebrow: 'zarzmra',
    partnerLabel: 'Socio certificado',
    partnerTag: 'Destacado',
  },
  links: {
    strategyCall: 'mailto:hello@zarzmra.studio?subject=Llamada%20estrat%C3%A9gica',
    startProject: 'mailto:hello@zarzmra.studio?subject=Iniciar%20proyecto',
    about: '#about',
    projects: '#projects',
    journal: '#projects',
    connect: 'mailto:hello@zarzmra.studio',
  },
  navigation: [
    { label: 'Proyectos', href: '#projects' },
    { label: 'Estudio', href: '#about' },
    { label: 'Diario', href: '#projects' },
    { label: 'Contacto', href: 'mailto:hello@zarzmra.studio' },
  ] satisfies NavigationItem[],
  hero: {
    availability: 'Tomando proyectos para T1 2026',
    strategyAction: 'Agendar una llamada estratégica',
    headline: {
      desktop: ['Creamos experiencias digitales', 'para marcas listas para dominar', 'su categoría online.'],
      mobile: 'Creamos experiencias digitales para marcas listas para dominar su categoría online.',
    },
    primaryAction: 'Iniciar proyecto',
    secondaryAction: 'Sobre el estudio',
  },
  about: {
    sectionLabel: 'Conoce zarzmra',
    title: ['Creativos guiados por estrategia,', 'resultados en digital y más allá.'],
    paragraph: 'A través de investigación, pensamiento creativo e iteración ayudamos a marcas en crecimiento a alcanzar todo su potencial digital.',
    desktopParagraph: ['A través de investigación, pensamiento creativo', 'e iteración ayudamos a marcas en crecimiento', 'a alcanzar todo su potencial digital.'],
    smallImage: {
      src: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85',
      alt: 'Composición editorial abstracta en tonos cálidos',
    },
    largeImage: {
      src: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85',
      alt: 'Dirección de arte digital para una marca contemporánea',
    },
  },
  portfolio: {
    sectionLabel: 'Clientes seleccionados',
    title: 'Portafolio de clientes',
    intro: 'Una selección de proyectos donde estrategia, diseño y tecnología se encuentran para mover una marca hacia adelante.',
    items: [
      {
        name: 'Narrativ',
        descriptor: 'Experiencias 3D interactivas',
        detail: 'Dirección digital y showcase inmersivo',
        href: '#projects',
      },
      {
        name: 'Luminar',
        descriptor: 'Experiencia de marca',
        detail: 'Plataforma enfocada en conversión',
        href: '#projects',
      },
    ] satisfies PortfolioItem[],
  },
  projects: {
    sectionLabel: 'Trabajo destacado de clientes',
    title: 'Nuestros proyectos',
    cases: [
      {
        name: 'Narrativ',
        description: 'Ganador de Site of the Month 2025 — una muestra 3D interactiva que impulsó una interacción récord',
        actionLabel: 'Conocer más',
        actionHref: '#connect',
        mediaType: 'video',
        mediaSrc: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_122702_390f5305-8719-41d5-ae80-d23ab3796c28.mp4',
        aspectClass: 'aspect-[329/246]',
        theme: 'dark',
        alt: 'Video del caso de estudio Narrativ',
      },
      {
        name: 'Luminar',
        description: 'Transformación de una plataforma anticuada en una experiencia de marca enfocada en conversión',
        actionLabel: 'Ver caso',
        actionHref: '#connect',
        mediaType: 'video',
        mediaSrc: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_123323_f909c2b8-ff6c-4edf-882b-8ebcdbe389b5.mp4',
        aspectClass: 'aspect-square',
        theme: 'mid',
        alt: 'Video del caso de estudio Luminar',
      },
    ] satisfies CaseStudy[],
  },
} as const
