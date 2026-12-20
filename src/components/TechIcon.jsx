import { tech, techColor } from '../data/tech.js'

export function TechIcon({ name, size = 14, className = '' }) {
  const icon = tech[name]
  if (!icon) return null
  const color = techColor(icon.hex)

  if (icon.lucide) {
    const Icon = icon.lucide
    return <Icon size={size} color={color} className={`shrink-0 ${className}`} aria-hidden="true" />
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  )
}

// Chip com ícone + nome (tags de projetos, stack, experiência)
export function TechChip({ name, size = 'sm' }) {
  const big = size === 'lg'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-line bg-card-2 font-mono whitespace-nowrap ${
        big ? 'px-3 py-1.5 text-xs text-ink/85' : 'px-2 py-0.5 text-[11px] text-muted'
      }`}
    >
      <TechIcon name={name} size={big ? 15 : 12} />
      {name}
    </span>
  )
}

// Fila só de ícones (com tooltip), usada nos cards de skills
export function TechIconRow({ names }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => (
        <li
          key={name}
          title={name}
          className="grid size-7 place-items-center rounded border border-line bg-card-2 transition hover:border-accent/40"
        >
          <TechIcon name={name} size={14} />
          <span className="sr-only">{name}</span>
        </li>
      ))}
    </ul>
  )
}
