export interface Testimonial {
  /** Primeiro nome + inicial. Ex.: 'Mariana S.' */
  name: string;
  text: string;
}

/**
 * Depoimentos REAIS em texto, com autorização, sem fotos corporais e sem números
 * (quilos, medidas, exames). Enquanto `enabled` for false, o site mostra o bloco
 * "O que você ganha com o acompanhamento".
 */
export const TESTIMONIALS = {
  enabled: false, // TODO: ligar quando houver depoimentos reais
  items: [] as Testimonial[],
};

export interface Benefit {
  icon: 'sun' | 'heart' | 'calendar' | 'plate';
  title: string;
  text: string;
}

/** Benefícios gerais de hábitos saudáveis — sem promessas. */
export const BENEFITS: Benefit[] = [
  {
    icon: 'sun',
    title: 'Mais disposição',
    text: 'Refeições pensadas para acompanhar a sua energia ao longo do dia.',
  },
  {
    icon: 'heart',
    title: 'Relação leve com a comida',
    text: 'Sem culpa, sem lista de proibidos: comida volta a ser prazer e cuidado.',
  },
  {
    icon: 'calendar',
    title: 'Rotina organizada',
    text: 'Um plano possível, que respeita os seus horários, o trabalho e os treinos.',
  },
  {
    icon: 'plate',
    title: 'Alimentação que cabe na sua vida',
    text: 'Pratos gostosos e equilibrados, com as comidas que você já ama.',
  },
];

export const HOW_IT_WORKS = [
  {
    title: 'Conversa inicial pelo WhatsApp',
    text: 'Você me chama, conta um pouco do seu objetivo e escolhe entre presencial ou on-line.',
  },
  {
    title: 'Consulta',
    text: 'No consultório em São Bernardo do Campo ou on-line: falamos da sua rotina, dos seus gostos e da sua saúde.',
  },
  {
    title: 'Plano alimentar 100% personalizado',
    text: 'Um plano feito para você, com as comidas de que você gosta e materiais que ajudam no dia a dia.',
  },
  {
    title: 'Acompanhamento e ajustes',
    text: 'A gente acompanha a sua evolução e ajusta o plano sempre que a sua rotina pedir.',
  },
] as const;

export interface GalleryItem {
  base: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const GALLERY: GalleryItem[] = [
  {
    base: '/img/prato-cafe-colorido-412',
    width: 412,
    height: 563,
    alt: 'Ovo na torrada, panqueca com morangos fatiados e gomos de tangerina num prato de cerâmica',
    caption: 'Café da manhã colorido',
  },
  {
    base: '/img/prato-panquecas-frutas-407',
    width: 407,
    height: 544,
    alt: 'Torre de panquecas com morangos, calda e rodelas de kiwi',
    caption: 'Panquecas com frutas',
  },
  {
    base: '/img/prato-mamao-mirtilo-413',
    width: 413,
    height: 595,
    alt: 'Mamão com iogurte e granola ao lado de uma panqueca com calda e mirtilos',
    caption: 'Mamão, granola e mirtilos',
  },
  {
    base: '/img/prato-mamao-e-pao-408',
    width: 408,
    height: 345,
    alt: 'Mamão com sementes de linhaça e pão com queijo gratinado num prato de cerâmica',
    caption: 'Pão quentinho e fruta',
  },
];
