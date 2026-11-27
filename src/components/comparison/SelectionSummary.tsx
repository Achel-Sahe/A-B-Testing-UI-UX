import { MessageCircle } from 'lucide-react'
import type { CategoryKey, Selection } from '../../types/comparison'

const WHATSAPP_NUMBER = '6281240941578'

const categories: { key: CategoryKey; label: string }[] = [
  { key: 'navbar', label: 'Navigasi' },
  { key: 'hero', label: 'Tampilan' },
  { key: 'gallery', label: 'Galeri' },
]

interface SelectionSummaryProps {
  selections: Selection
  selectedTitles: Partial<Record<CategoryKey, string>>
  complete: boolean
}

export function SelectionSummary({ selections, selectedTitles, complete }: SelectionSummaryProps) {
  const handleSubmit = () => {
    if (!complete) return

    const lines = categories.map(
      ({ key, label }) => `${label}: Versi ${selections[key]} — ${selectedTitles[key] ?? ''}`,
    )
    const message = [
      'Hai! Ini pilihanku buat uji A/B Jelajahi Jabar.',
      '',
      ...lines,
    ].join('\n')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(url, '_blank', 'noopener,noreferrer')
  }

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
      <button
        type="button"
        className="button button-primary submit-button"
        disabled={!complete}
        onClick={handleSubmit}
      >
        <MessageCircle size={15} strokeWidth={1.8} />
        <span>Kirim Pilihan via WhatsApp</span>
      </button>
    </aside>
  )
}
