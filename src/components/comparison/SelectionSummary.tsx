import { MessageCircle } from 'lucide-react'
import type { CategoryKey, Selection } from '../../types/comparison'
import { Button } from '../ui/Button'

const categories: { key: CategoryKey; label: string }[] = [
  { key: 'navbar', label: 'Navigasi' },
  { key: 'hero', label: 'Tampilan' },
  { key: 'gallery', label: 'Galeri' },
]

interface SelectionSummaryProps {
  selections: Selection
  selectedTitles: Partial<Record<CategoryKey, string>>
  complete: boolean
  onSubmit: () => void
}

export function SelectionSummary({ selections, selectedTitles, complete, onSubmit }: SelectionSummaryProps) {
  return (
    <aside className="summary-wrap" aria-label="Pilihan kamu sekarang">
      <div className="summary-content" aria-live="polite">
        <span className="summary-eyebrow">Pilihan kamu sekarang</span>
        <div className="summary-values">
          {categories.map(({ key, label }) => (
            <span className="summary-item" key={key}>
              <span>{label}:</span> {selections[key] ? `Versi ${selections[key]} — ${selectedTitles[key]}` : 'Belum dipilih'}
            </span>
          ))}
        </div>
      </div>
      <Button className="submit-button" disabled={!complete} onClick={onSubmit}>
        <MessageCircle size={15} strokeWidth={1.8} />
        <span>Kirim Pilihan via WhatsApp</span>
      </Button>
    </aside>
  )
}
