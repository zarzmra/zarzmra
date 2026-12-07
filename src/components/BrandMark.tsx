type BrandMarkProps = {
  label: string
}

export function BrandMark({ label }: BrandMarkProps) {
  return (
    <a className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-900 text-[10px] font-bold tracking-[-0.06em] text-white transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 sm:h-10 sm:w-10 sm:text-[11px]" href="#top" aria-label="Volver al inicio">
      {label}
    </a>
  )
}
