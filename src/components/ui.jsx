import { useReveal } from '../hooks/useReveal.js'

export function SectionLabel({ children, className = '' }) {
  return (
    <h2
      className={`font-mono text-xs font-bold tracking-[0.18em] text-accent uppercase ${className}`}
    >
      {children}
    </h2>
  )
}

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`border-t border-line/70 py-16 sm:py-20 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  )
}
