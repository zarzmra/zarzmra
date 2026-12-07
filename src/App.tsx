import { useEffect, useState } from 'react'
import { ArrowRight, Clock, Mail, Menu, MessageCircle, X } from 'lucide-react'
import { ActionButton } from './components/ActionButton'
import { BrandMark } from './components/BrandMark'
import { siteContent } from './data/siteContent'

function MexicoCityTime() {
  const [time, setTime] = useState('00:00')

  useEffect(() => {
    const updateTime = () => {
      setTime(new Intl.DateTimeFormat('es-MX', {
        timeZone: 'America/Mexico_City',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()))
    }

    updateTime()
    const interval = window.setInterval(updateTime, 1000)
    return () => window.clearInterval(interval)
  }, [])

  return <span>{time} en Ciudad de México</span>
}

function Nav({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <nav className="relative z-20 mx-auto w-full max-w-[1440px] px-2 py-2 sm:px-3 sm:py-3" aria-label="Principal">
      <div className="flex items-center justify-between rounded-full bg-white p-[5px] shadow-[0_2px_16px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-6">
          <BrandMark label={siteContent.brand.shortName} />
          <div className="hidden items-center gap-6 md:flex">
            {siteContent.navigation.map((item) => (
              <a key={item.label} className="text-[14px] text-gray-900 transition-colors duration-300 hover:text-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900" href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <span className="text-[13px] text-gray-600">{siteContent.hero.availability}</span>
          <span className="flex items-center gap-1.5 text-[13px] text-gray-600"><Clock size={14} strokeWidth={1.7} /><MexicoCityTime /></span>
          <ActionButton href={siteContent.links.startProject} variant="dark">{siteContent.hero.primaryAction}</ActionButton>
        </div>

        <button className="flex h-9 items-center gap-2 rounded-full bg-gray-900 px-4 text-[13px] font-medium text-white transition-colors hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 md:hidden" onClick={onMenuOpen} aria-label="Abrir menú">
          <Menu size={15} strokeWidth={2} />
          <span>Menú</span>
        </button>
      </div>
    </nav>
  )
}

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-500 ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={!isOpen}>
      <button className="absolute inset-0 h-full w-full bg-black/60" onClick={onClose} aria-label="Cerrar menú" />
      <div className={`absolute inset-x-3 bottom-3 rounded-2xl bg-white p-5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:p-7 ${isOpen ? 'translate-y-0' : 'translate-y-[calc(100%+1rem)]'}`} role="dialog" aria-modal="true" aria-label="Menú móvil">
        <div className="mb-10 flex items-center justify-between">
          <span className="flex items-center gap-2 text-[13px] font-medium text-gray-600"><Clock size={14} strokeWidth={1.7} /><MexicoCityTime /></span>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white transition-colors hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900" onClick={onClose} aria-label="Cerrar menú">
            <X size={16} strokeWidth={1.9} />
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {siteContent.navigation.map((item) => (
            <a key={item.label} className="w-fit text-[28px] font-medium leading-none tracking-[-0.04em] text-gray-900 transition-colors hover:text-gray-500" href={item.href} onClick={onClose}>{item.label}</a>
          ))}
        </div>
        <ActionButton className="mt-12" href={siteContent.links.startProject}>{siteContent.hero.primaryAction}</ActionButton>
      </div>
    </div>
  )
}

function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#EFEFEF]">
      <div className="hero-ambient pointer-events-none absolute inset-0" aria-hidden="true" />
      <Nav onMenuOpen={() => setIsMenuOpen(true)} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="hero-reveal">
          <p className="mb-5 text-[13px] tracking-wide text-gray-900 sm:mb-8 sm:text-[14px]">{siteContent.brand.eyebrow}</p>
          <h1 className="max-w-[1060px] text-[clamp(2.25rem,8vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.055em] text-gray-900 sm:text-[clamp(3.4rem,6vw,5.5rem)]">
            <span className="hidden sm:block">{siteContent.hero.headline.desktop.map((line) => <span key={line} className="block">{line}</span>)}</span>
            <span className="sm:hidden">{siteContent.hero.headline.mobile}</span>
          </h1>
          <div className="mt-8 flex max-w-[600px] flex-col gap-7 sm:mt-10 sm:flex-row sm:items-end sm:gap-10">
            <p className="max-w-[390px] text-[15px] leading-[1.55] text-gray-700">{siteContent.hero.description}</p>
            <div className="flex shrink-0 flex-col gap-3 sm:items-start">
              <ActionButton href={siteContent.links.startProject}>{siteContent.hero.primaryAction}</ActionButton>
              <a className="group inline-flex items-center gap-2 px-1 text-[13px] font-medium text-gray-900 transition-colors hover:text-gray-500" href={siteContent.links.projects}>
                {siteContent.hero.secondaryAction}
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-[11px] font-semibold text-white sm:h-7 sm:w-7 sm:text-[12px]">{number}</span>
      <span className="rounded-full border border-gray-200 px-3 py-1 text-[12px] font-medium text-gray-900 sm:px-4 sm:py-1.5 sm:text-[13px]">{children}</span>
    </div>
  )
}

function Services() {
  const primaryServices = siteContent.services.items.slice(0, 3)
  const customService = siteContent.services.items[3]

  return (
    <section id="process" className="deferred-section bg-white pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionLabel number="1">{siteContent.services.sectionLabel}</SectionLabel>
        <h2 className="mb-12 mt-6 max-w-[900px] text-[clamp(1.9rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.045em] text-gray-900 sm:mb-16 lg:mb-24">{siteContent.services.title}</h2>
        <div className="grid grid-cols-1 border-t border-gray-200 sm:grid-cols-2 lg:grid-cols-3 lg:divide-x lg:divide-gray-200">
          {primaryServices.map((service, index) => (
            <article key={service.title} className="border-b border-gray-200 py-7 sm:px-6 lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:pr-0 lg:py-3">
              <span className="text-[12px] font-medium text-gray-500">0{index + 1}</span>
              <h3 className="mt-10 text-[24px] font-medium tracking-[-0.035em] text-gray-900">{service.title}</h3>
              <p className="mt-3 text-[13px] font-medium text-[#F26522]">{service.label}</p>
              <p className="mt-5 max-w-[300px] text-[15px] leading-[1.6] text-gray-600">{service.description}</p>
            </article>
          ))}
        </div>
        <a href={siteContent.links.customProject} className="group mt-8 flex flex-col gap-6 border border-gray-200 bg-[#F5F5F5] p-6 transition-colors duration-300 hover:border-gray-900 sm:flex-row sm:items-end sm:justify-between sm:p-8 lg:mt-10">
          <div className="max-w-[650px]">
            <span className="text-[12px] font-medium text-gray-500">04 · Si necesitas algo más</span>
            <h3 className="mt-5 text-[24px] font-medium tracking-[-0.035em] text-gray-900">{customService.title}</h3>
            <p className="mt-3 text-[13px] font-medium text-[#F26522]">{customService.label}</p>
            <p className="mt-5 text-[15px] leading-[1.6] text-gray-600">{customService.description}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 text-[14px] font-medium text-gray-900 transition-colors group-hover:text-[#F26522]">Cotizar solución <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" /></span>
        </a>
      </div>
    </section>
  )
}

function Portfolio() {
  return (
    <section id="projects" className="deferred-section bg-[#F5F5F5] pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-7 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel number="2">{siteContent.portfolio.sectionLabel}</SectionLabel>
            <h2 className="mt-6 max-w-[800px] text-[clamp(2rem,5vw,4.2rem)] font-medium leading-[1.05] tracking-[-0.05em] text-gray-900">{siteContent.portfolio.title}</h2>
          </div>
          <p className="max-w-[330px] text-[15px] leading-[1.6] text-gray-600 lg:pb-1">{siteContent.portfolio.intro}</p>
        </div>
        <div className="border-t border-gray-300">
          {siteContent.portfolio.items.map((client) => (
            <a key={client.name} className="group grid grid-cols-1 gap-3 border-b border-gray-300 py-6 transition-colors duration-300 hover:bg-white sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:gap-8 sm:px-4 lg:py-7" href={client.href} target="_blank" rel="noreferrer">
              <span className="text-[clamp(1.65rem,3.5vw,2.7rem)] font-medium leading-none tracking-[-0.045em] text-gray-900">{client.name}</span>
              <span className="text-[14px] text-gray-600">{client.category}<br /><span className="text-gray-900">{client.solution}</span></span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45"><ArrowRight size={15} strokeWidth={1.8} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="deferred-section bg-gray-900 pb-16 pt-16 text-white sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-gray-900 sm:h-7 sm:w-7 sm:text-[12px]">3</span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[12px] font-medium text-white sm:px-4 sm:py-1.5 sm:text-[13px]">{siteContent.process.sectionLabel}</span>
            </div>
            <h2 className="mt-6 max-w-[760px] text-[clamp(2rem,5vw,4.2rem)] font-medium leading-[1.05] tracking-[-0.05em]">{siteContent.process.title}</h2>
          </div>
          <ActionButton href={siteContent.links.startProject}>{siteContent.hero.primaryAction}</ActionButton>
        </div>

        <div className="mt-14 grid grid-cols-1 border-t border-white/20 md:grid-cols-3 md:divide-x md:divide-white/20 lg:mt-20">
          {siteContent.process.steps.map((step) => (
            <article key={step.number} className="border-b border-white/20 py-7 md:border-b-0 md:px-7 md:first:pl-0 md:last:pr-0 lg:py-3">
              <span className="text-[12px] text-white/50">{step.number}</span>
              <h3 className="mt-10 text-[22px] font-medium tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-4 max-w-[300px] text-[15px] leading-[1.6] text-white/65">{step.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-[500px] text-[13px] leading-[1.6] text-white/50">{siteContent.process.note}</p>
        <a className="mt-10 inline-flex text-[14px] font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#F26522]" href={siteContent.links.contact}>zarzmra01@gmail.com</a>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section id="faq" className="deferred-section bg-white pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 lg:mb-20">
          <SectionLabel number="4">{siteContent.faq.sectionLabel}</SectionLabel>
          <h2 className="mt-6 max-w-[760px] text-[clamp(2rem,5vw,4.2rem)] font-medium leading-[1.05] tracking-[-0.05em] text-gray-900">{siteContent.faq.title}</h2>
        </div>
        <div className="max-w-[920px] border-t border-gray-200">
          {siteContent.faq.items.map((item) => (
            <details key={item.question} className="group border-b border-gray-200">
              <summary className="faq-summary flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] font-medium tracking-[-0.025em] text-gray-900 transition-colors duration-300 hover:text-gray-500 sm:py-7 sm:text-[21px]">
                {item.question}
                <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-900 text-white transition-transform duration-300" aria-hidden="true"><span className="text-[22px] font-light leading-none">+</span></span>
              </summary>
              <p className="max-w-[700px] pb-7 pr-12 text-[15px] leading-[1.65] text-gray-600 sm:pb-8">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="deferred-section bg-[#F26522] pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
          <div className="max-w-[760px]">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-[11px] font-semibold text-white sm:h-7 sm:w-7 sm:text-[12px]">5</span>
              <span className="rounded-full border border-gray-900/20 px-3 py-1 text-[12px] font-medium text-gray-900 sm:px-4 sm:py-1.5 sm:text-[13px]">{siteContent.contact.sectionLabel}</span>
            </div>
            <h2 className="mt-6 max-w-[760px] text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.05em] text-gray-900">{siteContent.contact.title}</h2>
            <p className="mt-7 max-w-[540px] text-[15px] leading-[1.6] text-gray-900/75">{siteContent.contact.description}</p>
            <p className="mt-6 max-w-[620px] text-[13px] leading-[1.6] text-gray-900/60">{siteContent.contact.details}</p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900" href={siteContent.links.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={16} strokeWidth={1.9} />
              {siteContent.contact.whatsappLabel}
            </a>
            <a className="inline-flex items-center gap-2 rounded-full border border-gray-900/30 px-5 py-3 text-[14px] font-medium text-gray-900 transition-colors hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900" href={siteContent.links.contact}>
              <Mail size={16} strokeWidth={1.9} />
              {siteContent.contact.emailLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <main className="overflow-x-hidden bg-white">
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <FAQ />
      <Contact />
    </main>
  )
}
