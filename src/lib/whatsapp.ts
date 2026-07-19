import type { WhatsAppConfig } from "@/types/site";

export function normalizePhone(value: string) {
  return value.replace(/\D/g, "");
}

export function buildWhatsAppLink(config: WhatsAppConfig, message?: string) {
  const phone = normalizePhone(config.number);
  if (!phone) return config.fallbackHref;
  const text = message || config.defaultMessage;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
