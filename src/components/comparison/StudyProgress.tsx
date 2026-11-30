import { Check, Circle } from 'lucide-react'
import type { CategoryKey, Selection } from '../../types/comparison'

const steps: { key: CategoryKey; label: string }[] = [
  { key: 'navbar', label: '01 Navigasi' },
  { key: 'hero', label: '02 Tampilan' },
  { key: 'gallery', label: '03 Galeri' },
]

interface StudyProgressProps {
  selections: Selection
  selectedCount: number
}

export function StudyProgress({ selections, selectedCount }: StudyProgressProps) {
  return (
    <aside className="progress-card" aria-label="Progres studi" aria-live="polite">
      <div className="progress-heading">
        <span className="progress-label">Progres kamu</span>
        <span className="progress-count">{selectedCount} dari 3 sudah dipilih</span>
      </div>
      <div className="progress-track" role="progressbar" aria-label="Bagian yang sudah dipilih" aria-valuemin={0} aria-valuemax={3} aria-valuenow={selectedCount}>
        <span style={{ width: `${(selectedCount / 3) * 100}%` }} />
      </div>
      <div className="progress-steps">
        {steps.map(({ key, label }) => (
          <div className={`${selections[key] ? 'is-done' : ''} progress-step`} key={key}>
            <span>{label}</span>
            {selections[key] ? <Check size={13} aria-label="Sudah dipilih" /> : <Circle size={12} aria-label="Belum dipilih" />}
          </div>
        ))}
      </div>
    </aside>
  )
}
