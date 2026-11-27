const rawPhone = (import.meta.env.VITE_WHATSAPP_PHONE_NUMBER ?? '').replace(/\D/g, '')

/** Nomor WhatsApp tujuan, dinormalisasi ke format negara (62...) buat wa.me. */
export const WHATSAPP_PHONE_NUMBER = rawPhone.startsWith('0') ? `62${rawPhone.slice(1)}` : rawPhone
