import { companyByModel } from "@/config/company";
import { identities } from "@/config/identity";
import { projectConfig } from "@/config/project";
import { sectionsByModel } from "@/config/sections";
import { whatsappConfig } from "@/config/whatsapp";
import { contentByModel } from "@/data/content";
import type { PageConfig, SystemId } from "@/types/site";

const paths: Record<SystemId, string> = {
  local: "/conversao-local",
  premium: "/premium-visual",
  authority: "/autoridade-confianca"
};

const labels: Record<SystemId, string> = {
  local: "Conversão local",
  premium: "Premium visual",
  authority: "Autoridade e confiança"
};

const ctas: Record<SystemId, { primary: string; alternate: string; message: string }> = {
  local: {
    primary: "Solicitar atendimento pelo WhatsApp",
    alternate: "Tirar dúvidas com a equipe",
    message: "Olá! Vim pelo site e gostaria de solicitar um atendimento técnico."
  },
  premium: {
    primary: "Enviar meu projeto pelo WhatsApp",
    alternate: "Conversar sobre meu projeto",
    message: "Olá! Vim pelo site e gostaria de conversar sobre um projeto."
  },
  authority: {
    primary: "Agendar uma conversa inicial",
    alternate: "Falar com a equipe",
    message: "Olá! Vim pelo site e gostaria de agendar uma conversa inicial."
  }
};

function makePage(id: SystemId): PageConfig {
  const company = companyByModel[id];
  return {
    id,
    path: paths[id],
    label: labels[id],
    isDemo: projectConfig.isDemo,
    company,
    identity: identities[id],
    whatsapp: {
      ...whatsappConfig,
      ctaPrimary: ctas[id].primary,
      ctaAlternate: ctas[id].alternate,
      primaryMessage: ctas[id].message
    },
    seo: {
      title: `${company.name} | ${company.primaryService} em ${company.city}`,
      description: `${company.primaryService} com orientação clara em ${company.city}. Conheça o processo e fale com a equipe pelo WhatsApp.`,
      canonical: `${projectConfig.productionUrl}${paths[id]}`,
      ogImage: "/images/og-default.svg",
      locale: projectConfig.defaultLocale,
      schemaType: id === "authority" ? "ProfessionalService" : "LocalBusiness"
    },
    navigation: [
      { label: id === "authority" ? "Áreas" : "Serviços", href: "#servicos" },
      { label: "Como funciona", href: "#como-funciona" },
      { label: id === "premium" ? "Projetos" : "Diferenciais", href: id === "premium" ? "#portfolio" : "#diferenciais" },
      { label: "Atendimento", href: "#localizacao" },
      { label: "Dúvidas", href: "#faq" }
    ],
    sections: sectionsByModel[id],
    content: contentByModel[id]
  };
}

export const pages: Record<SystemId, PageConfig> = {
  local: makePage("local"),
  premium: makePage("premium"),
  authority: makePage("authority")
};

export const pageList = Object.values(pages);
