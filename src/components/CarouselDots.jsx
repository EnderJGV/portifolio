// Pontos indicadores de um carrossel (tocáveis). Use junto com hooks/useCarousel.js.
export default function CarouselDots({ count, index, onSelect, label, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-1 ${className}`} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`${i + 1} / ${count}`}
          aria-current={i === index}
          className="grid h-6 min-w-6 place-items-center"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-5 bg-accent shadow-[0_0_8px_rgb(198_255_61/0.7)]' : 'w-1.5 bg-line'
            }`}
          />
        </button>
      ))}
    </div>
  )
}
