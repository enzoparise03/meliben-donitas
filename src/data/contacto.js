export const WHATSAPP = '5491138241871'

export function linkWhatsApp(mensaje) {
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}