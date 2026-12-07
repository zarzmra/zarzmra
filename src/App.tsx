import { useEffect, useState } from 'react'
import { ArrowRight, Clock, Link2, Menu, X } from 'lucide-react'
import { ActionButton } from './components/ActionButton'
import { BrandMark } from './components/BrandMark'
import { ShaderBackdrop } from './components/ShaderBackdrop'
import { siteContent, type CaseStudy } from './data/siteContent'

function MexicoCityTime() {
  const [time, setTime] = useState('00:00')

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'America/Mexico_City',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date()),
      )
    }

    updateTime()
    const interval = window.setInterval(updateTime, 1000)
    return () => window.clearInterval(interval)
  }, [])

  return <span>{time} en Ciudad de México</span>
}

function PartnerMark() {
  return (
    <svg className="h-5 w-5 text-[#E8704E] sm:h-6 sm:w-6" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z" />
    </svg>
  )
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
          <ActionButton href={siteContent.links.strategyCall} variant="dark">{siteContent.hero.strategyAction}</ActionButton>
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
      <ShaderBackdrop />
      <Nav onMenuOpen={() => setIsMenuOpen(true)} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="hero-reveal">
          <p className="mb-5 text-[13px] tracking-wide text-gray-900 sm:mb-8 sm:text-[14px]">{siteContent.brand.eyebrow}</p>
          <h1 className="max-w-[1100px] text-[clamp(1.75rem,7vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.04em] text-gray-900 sm:text-[clamp(2.5rem,5vw,4.2rem)]">
            <span className="hidden sm:block">{siteContent.hero.headline.desktop.map((line) => <span key={line} className="block">{line}</span>)}</span>
            <span className="sm:hidden">{siteContent.hero.headline.mobile}</span>
          </h1>
          <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-5">
            <ActionButton href={siteContent.links.startProject}>{siteContent.hero.primaryAction}</ActionButton>
            <a className="group inline-flex w-fit items-center gap-2 rounded-[4px] bg-white px-3 py-2 text-[13px] font-medium text-gray-900 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 sm:px-4" href={siteContent.links.about}>
              <PartnerMark />
              <span>{siteContent.brand.partnerLabel}</span>
              <span className="rounded bg-gray-900 px-1.5 py-0.5 text-[10px] text-white sm:px-2 sm:text-[11px]">{siteContent.brand.partnerTag}</span>
            </a>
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

function About() {
  return (
    <section id="about" className="overflow-hidden bg-white pb-12 pt-16 sm:pb-16 sm:pt-20 lg:pb-24 lg:pt-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="px-5 sm:px-8 lg:px-12">
          <SectionLabel number="1">{siteContent.about.sectionLabel}</SectionLabel>
          <h2 className="mt-6 mb-12 max-w-[980px] text-[clamp(1.5rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.03em] text-gray-900 sm:mb-16 lg:mb-28">
            {siteContent.about.title.map((line) => <span key={line} className="block">{line}</span>)}
          </h2>
        </div>

        <div className="px-5 lg:hidden sm:px-8">
          <div className="mb-8 max-w-[420px]">
            <p className="text-[15px] font-medium leading-[1.6] text-gray-900">{siteContent.about.paragraph}</p>
            <ActionButton className="mt-7" href={siteContent.links.about}>{siteContent.hero.secondaryAction}</ActionButton>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <img className="aspect-[438/346] w-full rounded-xl object-cover sm:w-[45%] sm:rounded-2xl" src={siteContent.about.smallImage.src} alt={siteContent.about.smallImage.alt} loading="lazy" />
            <img className="aspect-[900/600] w-full rounded-xl object-cover sm:w-[55%] sm:rounded-2xl" src={siteContent.about.largeImage.src} alt={siteContent.about.largeImage.alt} loading="lazy" />
          </div>
        </div>

        <div className="hidden grid-cols-[26%_1fr_48%] items-end gap-6 px-5 lg:grid lg:px-12 xl:gap-8">
          <img className="aspect-[438/346] w-full rounded-2xl object-cover" src={siteContent.about.smallImage.src} alt={siteContent.about.smallImage.alt} loading="lazy" />
          <div className="flex h-full flex-col justify-end pb-1">
            <p className="whitespace-nowrap text-[16px] font-medium leading-[1.65] text-gray-900">{siteContent.about.desktopParagraph.map((line) => <span key={line} className="block">{line}</span>)}</p>
            <ActionButton className="mt-7" href={siteContent.links.about}>{siteContent.hero.secondaryAction}</ActionButton>
          </div>
          <img className="aspect-[3/2] w-full rounded-2xl object-cover" src={siteContent.about.largeImage.src} alt={siteContent.about.largeImage.alt} loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function ClientPortfolio() {
  return (
    <section id="clients" className="bg-[#EFEFEF] pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-8 lg:mb-20 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <SectionLabel number="2">{siteContent.portfolio.sectionLabel}</SectionLabel>
            <h2 className="mt-6 max-w-[760px] text-[clamp(1.75rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.04em] text-gray-900">{siteContent.portfolio.title}</h2>
          </div>
          <p className="max-w-[360px] text-[15px] font-medium leading-[1.6] text-gray-700 lg:pb-1">{siteContent.portfolio.intro}</p>
        </div>

        <div className="border-t border-gray-300">
          {siteContent.portfolio.items.map((client) => (
            <a key={client.name} className="group grid grid-cols-1 gap-5 border-b border-gray-300 py-7 transition-colors duration-300 hover:bg-white sm:grid-cols-[1.1fr_1fr_auto] sm:items-center sm:gap-8 sm:px-4 lg:py-8" href={client.href}>
              <span className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-none tracking-[-0.04em] text-gray-900">{client.name}</span>
              <span className="text-[14px] font-medium text-gray-700">{client.descriptor}<br /><span className="font-normal text-gray-500">{client.detail}</span></span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-white transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45"><ArrowRight size={16} strokeWidth={1.8} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudyCard({ project }: { project: CaseStudy }) {
  const isDark = project.theme === 'dark'

  return (
    <article>
      <a className={`group relative block ${project.aspectClass} cursor-pointer overflow-hidden rounded-2xl ${isDark ? 'bg-[#1a1d2e]' : 'bg-[#6b6b6b]'}`} href={project.actionHref} aria-label={`${project.actionLabel}: ${project.name}`}>
        <video className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]" src={project.mediaSrc} autoPlay muted loop playsInline preload="metadata" aria-label={project.alt} />
        <span className={`absolute bottom-4 left-4 flex h-9 w-9 items-center overflow-hidden rounded-full transition-all duration-300 ease-in-out group-hover:w-[148px] ${isDark ? 'bg-white text-gray-900' : 'bg-gray-900 text-white group-hover:w-[168px]'}`}>
          <span className="flex min-w-9 items-center justify-center">
            {isDark ? <Link2 size={14} strokeWidth={1.8} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" /> : <ArrowRight size={14} strokeWidth={1.8} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />}
          </span>
          <span className="pr-4 text-[13px] font-medium opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100">{project.actionLabel}</span>
        </span>
      </a>
      <p className="mt-4 text-[13px] leading-relaxed text-gray-600 sm:text-[14px]">{project.description}</p>
      <h3 className="mt-1 text-[14px] font-semibold text-gray-900 sm:text-[15px]">{project.name}</h3>
    </article>
  )
}

function Projects() {
  return (
    <section id="projects" className="bg-[#F5F5F5] pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="px-5 sm:px-8 lg:px-12">
          <SectionLabel number="3">{siteContent.projects.sectionLabel}</SectionLabel>
          <h2 className="mb-10 mt-6 text-[clamp(1.75rem,7vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.04em] text-gray-900 sm:mb-14 sm:text-[clamp(2.5rem,5vw,4.2rem)] lg:mb-16">{siteContent.projects.title}</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 px-5 sm:gap-6 sm:px-8 md:grid-cols-2 lg:gap-7 lg:px-12">
          {siteContent.projects.cases.map((project) => <CaseStudyCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <main className="overflow-x-hidden bg-white">
      <Hero />
      <About />
      <ClientPortfolio />
      <Projects />
    </main>
  )
}
