/** Isi VITE_WHATSAPP_PHONE_NUMBER di environment pakai angka internasional saja. */
export const WHATSAPP_PHONE_NUMBER = (import.meta.env.VITE_WHATSAPP_PHONE_NUMBER ?? '').replace(/\D/g, '')
