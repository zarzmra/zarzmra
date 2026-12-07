import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

type ActionButtonProps = {
  href: string
  children: ReactNode
  variant?: 'orange' | 'dark'
  className?: string
}

export function ActionButton({ href, children, variant = 'orange', className = '' }: ActionButtonProps) {
  const isOrange = variant === 'orange'

  return (
    <a
      className={`group inline-flex w-fit items-center gap-4 rounded-full pl-5 pr-2 py-2 text-[13px] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26522] sm:pl-6 ${isOrange ? 'bg-[#F26522] text-white hover:bg-[#df5b1b]' : 'bg-gray-900 text-white hover:bg-gray-700'} ${className}`}
      href={href}
    >
      <span className="relative h-[20px] overflow-hidden leading-[20px]">
        <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
          <span className="h-[20px] whitespace-nowrap">{children}</span>
          <span className="h-[20px] whitespace-nowrap" aria-hidden="true">{children}</span>
        </span>
      </span>
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45 sm:h-8 sm:w-8 ${isOrange ? 'text-[#F26522]' : 'text-gray-900'}`}>
        <ArrowRight size={15} strokeWidth={1.8} />
      </span>
    </a>
  )
}
