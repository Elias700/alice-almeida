/**
 * Conteúdo central do site. Todo dado real (contato, endereço, horários...) mora aqui.
 * Campos vazios ficam OCULTOS na tela — nunca aparecem como "TODO".
 */

export const SITE = {
  /** false = noindex/nofollow + robots.txt bloqueado. Mude para true no lançamento. */
  launched: false,
  /** Domínio final, sem barra no fim. Ex.: 'https://www.nutrialicealmeida.com.br' */
  url: '', // TODO: domínio
  name: 'Nutri Alice Almeida',
  title: 'Nutri Alice Almeida | Nutricionista em SBC e On-line',
  description:
    'Nutricionista em São Bernardo do Campo e on-line. Emagrecimento e nutrição esportiva comendo de tudo, sem restrições, com consultoria 100% personalizada. Agende.',
  themeColor: '#1F5D45',
  ogImage: '/og-image.jpg',
  locale: 'pt_BR',
} as const;

export const PROFESSIONAL = {
  name: 'Alice Almeida',
  role: 'Nutricionista',
  crn: 'CRN-3 85831',
  /** Identificação obrigatória (rodapé, "Sobre" e contato). */
  identification: 'Alice Almeida — Nutricionista — CRN-3 85831',
  education: 'Pós-graduanda em Nutrição Esportiva, Obesidade e Emagrecimento (USP)',
  focus: 'Nutricionista com foco em emagrecimento e nutrição esportiva',
  method: 'Criadora do Método AL',
  // TODO: confirmar se há especialização concluída (só então usar "especialista").
  // TODO: confirmar se ela tem doutorado / quer usar "Dra." (padrão: não usar).
} as const;

export const CONTACT = {
  whatsapp: '', // TODO: DDI + DDD + número, só dígitos. Ex.: '5511999999999'
  instagram: 'https://www.instagram.com/nutri.alicealmeida/',
  instagramHandle: '@nutri.alicealmeida',
  email: '', // TODO
};

export const LOCATION = {
  city: 'São Bernardo do Campo',
  state: 'SP',
  region: 'ABC Paulista',
  street: '', // TODO: rua e número do consultório
  district: '', // TODO: bairro
  postalCode: '', // TODO: CEP
  /** Horários de atendimento; lista vazia = oculto. Ex.: ['Seg. a sex.: 8h às 19h'] */
  hours: [] as string[], // TODO
};

export const WHATSAPP_MESSAGES = {
  default: 'Oi, Alice! Vim pelo site e quero saber mais sobre a consulta. 💚',
  presential:
    'Oi, Alice! Vim pelo site e quero agendar uma consulta presencial em São Bernardo do Campo.',
  online: 'Oi, Alice! Vim pelo site e quero agendar uma consulta on-line.',
  method: 'Oi, Alice! Quero saber mais sobre o Método AL e a consultoria personalizada.',
  sports: 'Oi, Alice! Quero saber mais sobre o acompanhamento em nutrição esportiva.',
} as const;

export type WhatsappMessageKey = keyof typeof WHATSAPP_MESSAGES;

/** Textos da própria Alice (base da narrativa). */
export const ALICE_TEXT = {
  bio: [
    'Sou nutricionista e pós-graduanda em Nutrição Esportiva, Obesidade e Emagrecimento (USP). Ajudo pessoas que buscam uma alimentação mais saudável e melhor qualidade de vida.',
    'Te mostro também como alcançar seus objetivos comendo de tudo, sem restrições e sofrimento, através da minha consultoria, que será 100% personalizada e ideal para você!',
  ],
  central:
    'Te mostro como alcançar seus objetivos comendo de tudo, sem restrições e sem sofrimento, com uma consultoria 100% personalizada e ideal para você!',
} as const;

export const NAV = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'metodo-al', label: 'Método AL' },
  { id: 'consultas', label: 'Consultas' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'duvidas', label: 'Dúvidas' },
] as const;

export const MARQUEE_WORDS = [
  'Comer de tudo',
  'Sem restrições',
  'Sem sofrimento',
  '100% personalizado',
] as const;

/** Método AL — só publicar pilares/etapas confirmados pela Alice. */
export const METHOD = {
  description:
    'Acompanhamento personalizado, com plano alimentar adaptado à sua rotina, aos seus gostos e aos seus objetivos.',
  /** Aspectos gerais (verdadeiros) que o acompanhamento considera. */
  considers: [
    { title: 'Sua rotina', text: 'Horários, trabalho, treinos e o tempo que você tem para cozinhar.' },
    { title: 'Seus gostos', text: 'As comidas que você ama continuam no prato, com equilíbrio.' },
    { title: 'Seus objetivos', text: 'Emagrecer com saúde, render mais nos treinos ou comer melhor.' },
  ],
  /** TODO: etapas/pilares do Método AL — ficam ocultos enquanto a lista estiver vazia. */
  steps: [] as { title: string; text: string }[],
} as const;

/** Detalhes da consultoria — ocultos enquanto vazios. */
export const CONSULTING_DETAILS = {
  followUps: '', // TODO: frequência dos retornos
  duration: '', // TODO: duração do acompanhamento
  onlinePlatform: '', // TODO: plataforma da consulta on-line
  includes: [] as string[], // TODO: o que inclui (plano, ajustes, suporte por mensagem...)
};
