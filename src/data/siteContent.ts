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

export type FAQItem = {
  question: string
  answer: string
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
    customProject: 'mailto:zarzmra01@gmail.com?subject=Quiero%20cotizar%20una%20soluci%C3%B3n%20a%20medida',
    whatsapp: 'https://wa.me/525654731620?text=Hola%2C%20quiero%20cotizar%20una%20p%C3%A1gina%20web%20para%20mi%20negocio.',
    projects: '#projects',
    process: '#process',
  },
  navigation: [
    { label: 'Trabajos', href: '#projects' },
    { label: 'Qué incluye', href: '#process' },
    { label: 'Preguntas', href: '#faq' },
    { label: 'Contacto', href: '#contact' },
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
      {
        title: 'Apps y sistemas',
        label: 'Proyecto a medida · Cotización aparte',
        description: 'Cuando una página no es suficiente: apps, paneles y automatizaciones para operar mejor.',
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
      { number: '01', title: 'Me cuentas qué necesitas', description: 'Me mandas tu logo, fotos, textos y la información de tus productos o servicios. El primer pago de $900 MXN da inicio al proyecto.' },
      { number: '02', title: 'Te enseño una vista previa', description: 'Armo la primera versión y la ajustamos contigo antes de publicar.' },
      { number: '03', title: 'Publicamos y la mantienes al día', description: 'Los $900 MXN restantes se liquidan antes de publicar. Después son $600 MXN al mes, con hosting y ediciones mínimas incluidas.' },
    ],
    note: 'El primer periodo es de 3 meses ($1,800 MXN) dividido en dos pagos de $900 MXN. Desde el cuarto mes puedes cancelar cuando quieras.',
  },
  faq: {
    sectionLabel: 'Preguntas frecuentes',
    title: 'Lo importante antes de empezar.',
    items: [
      {
        question: '¿Cuánto cuesta una página web?',
        answer: '$600 MXN al mes. El primer periodo es de 3 meses ($1,800 MXN), dividido en dos pagos de $900 MXN. Desde el cuarto mes puedes cancelar cuando quieras.',
      },
      {
        question: '¿Cómo se paga el primer periodo?',
        answer: 'Pagas $900 MXN para iniciar. Con eso preparo el proyecto y te muestro una vista previa para que pidas cambios antes de publicar. Los $900 MXN restantes se liquidan antes de publicar.',
      },
      {
        question: '¿En cuánto tiempo está lista?',
        answer: 'De 5 a 7 días hábiles desde que recibo tu primer pago y todo el material: logo, fotos, textos y la información de tus productos o servicios.',
      },
      {
        question: '¿Tengo que comprar dominio o pagar hosting?',
        answer: 'No para comenzar. Publico tu página en un subdominio e incluyo el hosting y las ediciones mínimas. Si después quieres un rediseño completo, se cotiza aparte.',
      },
      {
        question: '¿Usas plantillas?',
        answer: 'No. Cada página se arma desde cero con tu marca, tus fotos y lo que ofreces. La idea es que se sienta como tu negocio.',
      },
      {
        question: '¿Integras pasarelas de pago?',
        answer: 'No integro pasarelas de pago. La página puede llevar un botón con dirección a WhatsApp o a una red social. Una integración diferente se puede cotizar aparte.',
      },
      {
        question: '¿Trabajas sólo en Ciudad de México?',
        answer: 'Trabajo desde Ciudad de México y también atiendo proyectos en remoto. Todo el proceso puede ser por WhatsApp, correo o videollamada.',
      },
    ] satisfies FAQItem[],
  },
  contact: {
    sectionLabel: 'Hablemos',
    title: 'Cuéntame qué necesita tu negocio.',
    description: 'Escríbeme con el tipo de negocio que tienes y qué quieres mostrar. Te respondo con los siguientes pasos y una cotización clara.',
    details: 'Primer pago de $900 MXN · Vista previa antes de publicar · $600 MXN al mes después del primer periodo',
    whatsappLabel: 'Escribir por WhatsApp',
    emailLabel: 'Prefiero correo',
  },
} as const
