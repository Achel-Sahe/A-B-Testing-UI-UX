import { Check, Circle } from 'lucide-react'
import type { ComparisonOption } from '../../types/comparison'

interface ComparisonCardProps {
  option: ComparisonOption
  categoryTitle: string
  selected: boolean
  onSelect: () => void
}

export function ComparisonCard({ option, categoryTitle, selected, onSelect }: ComparisonCardProps) {
  return (
    <article className={`${selected ? 'is-selected' : ''} comparison-card`}>
      <div className="card-topline">
        <div className="option-heading">
          <span className="version-tag">Versi {option.id}</span>
          <span className="option-title">{option.title}</span>
        </div>
        <button
          type="button"
          className={`select-button ${selected ? 'selected' : ''}`}
          aria-pressed={selected}
          aria-label={`${selected ? 'Sudah dipilih' : 'Pilih'} Versi ${option.id} — ${option.title} untuk ${categoryTitle}`}
          onClick={onSelect}
        >
          {selected ? <Check size={14} strokeWidth={2.2} /> : <Circle size={13} strokeWidth={1.6} />}
          <span>{selected ? 'Dipilih' : 'Pilih'}</span>
        </button>
      </div>
      <div className="preview-frame">
        <button
          type="button"
          className="preview-select"
          aria-label={`Pilih Versi ${option.id} — ${option.title} untuk ${categoryTitle}`}
          aria-pressed={selected}
          onClick={onSelect}
        >
          <img src={option.preview} alt="" loading="lazy" />
        </button>
      </div>
      <p className="card-description">{option.description}</p>
    </article>
  )
}
