import { WHATSAPP_PHONE_NUMBER } from '../config/constants'
import type { CategoryKey, Selection } from '../types/comparison'

const categoryLabels: Record<CategoryKey, string> = {
  navbar: 'Navigasi',
  hero: 'Tampilan',
  gallery: 'Galeri',
}

export function createPreferenceMessage(selections: Selection, titles: Record<CategoryKey, string>) {
  const lines = (Object.keys(categoryLabels) as CategoryKey[]).map((category) =>
    `${categoryLabels[category]}: Versi ${selections[category]} — ${titles[category]}`,
  )

  return [
    'Hai! Ini pilihanku buat uji A/B Jelajahi Jabar.',
    '',
    ...lines,
  ].join('\n')
}

export function createWhatsAppUrl(message: string) {
  const destination = WHATSAPP_PHONE_NUMBER ? `${WHATSAPP_PHONE_NUMBER}` : ''
  return `https://wa.me/${destination}?text=${encodeURIComponent(message)}`
}
