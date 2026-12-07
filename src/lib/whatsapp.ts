// Company WhatsApp, as published on tendasecia.com.br.
export const WHATSAPP_NUMBER = "556232330952";
export const WHATSAPP_DISPLAY = "(62) 3233-0952";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
