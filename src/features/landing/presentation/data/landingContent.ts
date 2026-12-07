import type {
  FaqItem,
  NavigationLink,
  OfficeAddress,
  PracticeArea,
} from '../../domain/LandingModels';

export const HERO_NAVIGATION_LINKS: readonly NavigationLink[] = [
  { label: 'Sobre mim', mobileLabel: 'Sobre', href: '#sobre' },
  { label: 'Serviços', mobileLabel: 'Serviços', href: '#atuacao' },
  { label: 'Dúvidas', mobileLabel: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', mobileLabel: 'Contato', href: '#contato' },
];

export const PRACTICE_AREAS: readonly PracticeArea[] = [
  {
    id: 'direito-do-trabalho',
    icon: 'work',
    title: 'Direito do Trabalho',
    description:
      'Atuação na defesa dos direitos trabalhistas de empregados e empregadores, em demandas judiciais e consultivas, com foco em soluções claras e eficazes.',
    delayClass: '',
  },
  {
    id: 'direito-empresarial',
    icon: 'business_center',
    title: 'Direito Empresarial',
    description:
      'Assessoria jurídica estratégica para empresas e empresários, com prevenção de riscos e segurança nas relações comerciais.',
    delayClass: 'delay-75',
  },
  {
    id: 'direito-previdenciario',
    icon: 'account_balance',
    title: 'Direito Previdenciário',
    description:
      'Suporte completo em aposentadorias, benefícios do INSS, auxílios e revisões previdenciárias, nas esferas administrativa e judicial.',
    delayClass: 'delay-150',
  },
  {
    id: 'contratos',
    icon: 'description',
    title: 'Contratos',
    description:
      'Elaboração, revisão e análise contratual personalizada, garantindo segurança jurídica e prevenção de conflitos.',
    delayClass: 'delay-200',
  },
  {
    id: 'acidente-de-trabalho',
    icon: 'medical_services',
    title: 'Acidente de Trabalho',
    description:
      'Atuação especializada em benefícios acidentários, reconhecimento de direitos e indenizações decorrentes de acidentes laborais.',
    delayClass: '',
  },
  {
    id: 'execucao-trabalhista',
    icon: 'gavel',
    title: 'Execução Trabalhista',
    description:
      'Acompanhamento técnico para assegurar o cumprimento de decisões judiciais e o recebimento efetivo de créditos reconhecidos.',
    delayClass: 'delay-75',
  },
  {
    id: 'calculos-trabalhistas',
    icon: 'calculate',
    title: 'Cálculos Trabalhistas',
    description:
      'Elaboração precisa de cálculos judiciais, liquidação de sentenças e apuração de verbas trabalhistas.',
    delayClass: 'delay-150',
  },
  {
    id: 'consultoria-preventiva',
    icon: 'verified_user',
    title: 'Consultoria Preventiva',
    description:
      'Orientação estratégica para reduzir riscos jurídicos e prevenir passivos para empresas e profissionais.',
    delayClass: 'delay-200',
  },
];

export const ABOUT_PARAGRAPHS: readonly string[] = [
  'Advogada com atuação especializada em Direito do Trabalho, Empresarial e Previdenciário. Meu propósito é oferecer atendimento jurídico responsável, estratégico e personalizado, auxiliando trabalhadores, empresas e segurados na busca por soluções seguras e eficazes.',
  'Acredito que cada caso exige análise individual e atenção cuidadosa. Por isso, integro técnica jurídica, comprometimento e transparência para conduzir cada demanda com seriedade e segurança.',
  'Atuo com dedicação tanto na prevenção quanto na resolução de conflitos, sempre buscando proteger direitos e oferecer suporte jurídico confiável em cada etapa.',
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'atendimento-inicial',
    question: 'Como funciona o atendimento jurídico inicial?',
    answer:
      'O primeiro atendimento é destinado à compreensão da demanda apresentada, análise preliminar do caso e orientação sobre os caminhos jurídicos adequados.',
    delayClass: '',
  },
  {
    id: 'atendimento-online',
    question: 'O atendimento pode ser realizado online?',
    answer:
      'Sim. O atendimento pode ser feito de forma presencial ou online, garantindo praticidade e segurança ao cliente.',
    delayClass: 'delay-75',
  },
  {
    id: 'sem-registro',
    question: 'Trabalhadores sem registro em carteira têm direitos?',
    answer:
      'Sim. Quando comprovada a relação de emprego, é possível buscar o reconhecimento do vínculo e o recebimento dos direitos trabalhistas correspondentes.',
    delayClass: 'delay-100',
  },
  {
    id: 'inss-negado',
    question: 'O que fazer quando o benefício do INSS é negado?',
    answer:
      'É importante analisar o motivo da negativa. Dependendo do caso, é possível apresentar recurso administrativo ou ação judicial.',
    delayClass: 'delay-150',
  },
  {
    id: 'consultoria-preventiva',
    question: 'Empresas podem contratar consultoria preventiva?',
    answer:
      'Sim. A consultoria preventiva ajuda empresas a reduzir riscos, revisar contratos e evitar passivos trabalhistas e jurídicos.',
    delayClass: 'delay-200',
  },
  {
    id: 'revisao-contratos',
    question: 'Quando é necessário revisar contratos empresariais?',
    answer:
      'Sempre que houver novas negociações, alterações societárias ou assinatura de acordos importantes, a revisão contratual é recomendada para maior segurança jurídica.',
    delayClass: 'delay-300',
  },
];

export const OFFICE_ADDRESSES: readonly OfficeAddress[] = [
  {
    id: 'centro',
    icon: 'location_on',
    lines: ['Rua Barão da Pedra Negra, nº 500, sala 04 – Centro, Taubaté/SP'],
  },
  {
    id: 'the-one',
    icon: 'apartment',
    buildingName: 'The One Office Tower',
    lines: ['Av. Itália, 928, sala 1408, Jardim das Nações', 'Taubaté – SP | CEP 12030-212'],
  },
];

export const CONTACT_DETAILS = {
  email: 'alinebbarroso.adv@gmail.com',
  phone: '(12) 98300-8182',
} as const;
