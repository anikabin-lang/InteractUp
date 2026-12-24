import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { scrollToHash } from '@/lib/scroll.ts'

type Tone = 'ink' | 'marigold' | 'chalk' | 'outline'

const tones: Record<Tone, string> = {
  ink: 'bg-ink text-chalk hover:bg-emerald',
  marigold: 'bg-marigold text-ink hover:bg-chalk',
  chalk: 'bg-chalk text-ink hover:bg-marigold',
  outline: 'text-current shadow-[inset_0_0_0_2px_currentColor] hover:bg-ink hover:text-chalk hover:shadow-none',
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3 text-base font-semibold leading-tight ' +
  'rounded-[1.5rem_1.5rem_1.5rem_0.25rem] transition-[background-color,color,border-radius] duration-300 ease-voice ' +
  'hover:rounded-[1.5rem_1.5rem_0.25rem_1.5rem] disabled:pointer-events-none disabled:opacity-45'

interface Common {
  tone?: Tone
  children: ReactNode
}

/** A link styled as a speech bubble. The tail swaps sides on hover, like a reply. */
export function ButtonLink({
  tone = 'ink',
  href,
  className = '',
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <SmartLink href={href} className={`${base} ${tones[tone]} ${className}`} {...rest}>
      {children}
    </SmartLink>
  )
}

export function Button({
  tone = 'ink',
  className = '',
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`${base} ${tones[tone]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

/** Handles in-page anchors and external links the same way everywhere. */
export function SmartLink({ href, children, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const internal = href.startsWith('#')
  return (
    <a
      href={href}
      {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      onClick={(e) => {
        onClick?.(e)
        if (!internal || e.defaultPrevented || e.metaKey || e.ctrlKey) return
        e.preventDefault()
        scrollToHash(href)
      }}
      {...rest}
    >
      {children}
      {!internal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
