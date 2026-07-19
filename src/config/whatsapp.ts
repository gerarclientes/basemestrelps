import type { WhatsAppConfig } from "@/types/site";

export const whatsappConfig: WhatsAppConfig = {
  number: "",
  defaultMessage: "Olá! Vim pelo site e gostaria de entender o melhor caminho para minha necessidade.",
  primaryMessage: "Olá! Vim pelo site e gostaria de solicitar um atendimento.",
  alternateMessage: "Olá! Vim pelo site e gostaria de tirar uma dúvida antes de decidir.",
  ctaPrimary: "Solicitar atendimento pelo WhatsApp",
  ctaAlternate: "Tirar dúvidas com a equipe",
  fallbackHref: "#contato",
  floatingEnabled: true,
  mobileBarEnabled: true
};
