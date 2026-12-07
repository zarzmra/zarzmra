export type NavigationItem = {
  label: string
  href: string
}

export type Service = {
  title: string
  label: string
  description: string
}

export type PortfolioItem = {
  name: string
  category: string
  solution: string
  href: string
}

export const siteContent = {
  brand: {
    name: 'zarzmra',
    shortName: 'zz',
    eyebrow: 'zarzmra',
  },
  links: {
    startProject: 'mailto:zarzmra01@gmail.com?subject=Quiero%20una%20p%C3%A1gina%20web',
    contact: 'mailto:zarzmra01@gmail.com?subject=Contacto%20desde%20zarzmra.com',
    projects: '#projects',
    process: '#process',
  },
  navigation: [
    { label: 'Trabajos', href: '#projects' },
    { label: 'Qué incluye', href: '#process' },
    { label: 'Contacto', href: 'mailto:zarzmra01@gmail.com?subject=Contacto%20desde%20zarzmra.com' },
  ] satisfies NavigationItem[],
  hero: {
    availability: 'Páginas web desde $600 MXN al mes',
    headline: {
      desktop: ['Páginas web para', 'negocios que quieren', 'verse bien y vender.'],
      mobile: 'Páginas web para negocios que quieren verse bien y vender.',
    },
    description: 'Tu marca, tus servicios y tus pedidos en una página clara. Hecha a la medida, sin plantillas y lista para compartir por WhatsApp.',
    primaryAction: 'Quiero mi página',
    secondaryAction: 'Ver trabajos',
  },
  services: {
    sectionLabel: 'Qué puedes tener',
    title: 'Lo necesario para que tu negocio se vea y funcione bien online.',
    items: [
      {
        title: 'Página web',
        label: 'Desde $600 MXN al mes',
        description: 'Tu marca, tus servicios, ubicación y formas de contacto en una página clara y rápida.',
      },
      {
        title: 'Menú + pedidos',
        label: 'Incluido en tu web',
        description: 'Una carta que puedes actualizar y pedidos que llegan ordenados a tu WhatsApp.',
      },
      {
        title: 'Reservas',
        label: 'A la medida',
        description: 'Citas y pedidos con fecha, servicio y datos claros para que no se pierdan en el chat.',
      },
    ] satisfies Service[],
  },
  portfolio: {
    sectionLabel: 'Clientes',
    title: 'Páginas hechas para negocios reales.',
    intro: 'Una muestra de sitios y soluciones creadas para negocios de Ciudad de México y proyectos en remoto.',
    items: [
      { name: 'q.café', category: 'Cafetería', solution: 'Menú + pedidos', href: 'https://qcafe.zarzmra.com' },
      { name: 'Navaja & Grano', category: 'Barbería', solution: 'Reservas', href: 'https://navajaygrano.zarzmra.com' },
      { name: 'Dental Nápoles', category: 'Clínica', solution: 'Citas', href: 'https://dentalnapoles.zarzmra.com' },
      { name: 'Mesa Norte', category: 'Restaurante', solution: 'Carta + reservas', href: 'https://mesanorte.zarzmra.com' },
      { name: 'Pulso', category: 'Gimnasio', solution: 'Membresías', href: 'https://pulso.zarzmra.com' },
    ] satisfies PortfolioItem[],
  },
  process: {
    sectionLabel: 'Así funciona',
    title: 'Una página lista en 5 a 7 días hábiles.',
    steps: [
      { number: '01', title: 'Me cuentas qué necesitas', description: 'Me mandas tu logo, fotos, textos y la información de tus productos o servicios.' },
      { number: '02', title: 'Te enseño una vista previa', description: 'Armo la primera versión y la ajustamos contigo antes de publicar.' },
      { number: '03', title: 'Publicamos y la mantienes al día', description: 'Tu página queda lista para compartir. Después puedes pedir cambios cuando los necesites.' },
    ],
    note: 'El primer periodo es de 3 meses ($1,800 MXN). Desde el cuarto mes puedes cancelar cuando quieras.',
  },
} as const
