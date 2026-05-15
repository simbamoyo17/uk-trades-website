/** WhatsApp number as stored in site config (digits, country code, no +). */
export function getWhatsAppHref(whatsappDigits: string): string {
  const digits = whatsappDigits.replace(/\D/g, '')
  return `https://wa.me/${digits}`
}

export function scrollToId(id: string): void {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
