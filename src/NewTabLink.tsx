import type { ReactNode } from 'react'

type Props = {
  href: string
  className?: string
  children: ReactNode
}

export function NewTabLink({ href, className, children }: Props) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      aria-description="Opens in a new tab"
    >
      {children}
    </a>
  )
}
