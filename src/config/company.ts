import type { CompanyConfig } from "@/types/site";

/**
 * Dados mínimos compartilhados pelos exemplos. Substitua este objeto primeiro.
 * Os conteúdos das três demonstrações são fictícios e não representam empresas reais.
 */
export const baseCompany: CompanyConfig = {
  name: "Empresa Demonstração",
  shortName: "ED",
  descriptor: "Base configurável para negócios locais",
  segment: "Prestação de serviços",
  primaryService: "Atendimento especializado",
  audience: "Residências e empresas",
  city: "Sua cidade",
  region: "Sua região",
  serviceArea: ["Sua cidade", "Cidades próximas", "Atendimento sob consulta"],
  address: "Endereço a confirmar",
  businessHours: "Horários a confirmar",
  phoneDisplay: "WhatsApp a configurar",
  email: "",
  links: {
    website: "",
    instagram: "",
    maps: ""
  }
};

export const companyByModel: Record<string, CompanyConfig> = {
  local: {
    ...baseCompany,
    name: "Marca Técnica",
    shortName: "MT",
    descriptor: "Serviços técnicos locais",
    segment: "Serviços técnicos",
    primaryService: "Instalação e manutenção",
    audience: "Residências, comércios e empresas",
    city: "Curitiba",
    region: "Curitiba e região",
    serviceArea: ["Curitiba", "São José dos Pinhais", "Colombo", "Demais cidades sob consulta"]
  },
  premium: {
    ...baseCompany,
    name: "Ateliê Exemplo",
    shortName: "AE",
    descriptor: "Projetos e execução sob medida",
    segment: "Serviço de apelo visual",
    primaryService: "Projetos personalizados",
    audience: "Pessoas e empresas que valorizam acabamento",
    city: "Campinas",
    region: "Campinas e região",
    serviceArea: ["Campinas", "Valinhos", "Vinhedo", "Projetos em outras cidades sob consulta"]
  },
  authority: {
    ...baseCompany,
    name: "Núcleo Consultivo",
    shortName: "NC",
    descriptor: "Orientação especializada",
    segment: "Serviços especializados",
    primaryService: "Consultoria e acompanhamento",
    audience: "Pessoas e empresas que precisam decidir com segurança",
    city: "São Paulo",
    region: "São Paulo e atendimento remoto",
    serviceArea: ["São Paulo", "Atendimento remoto", "Outras regiões sob consulta"]
  }
};
