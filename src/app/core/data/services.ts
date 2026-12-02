import { WhatsappMessageKey } from './site-content';

export type ServiceIcon = 'pin' | 'laptop' | 'leaf' | 'run';

export interface ServiceItem {
  id: string;
  enabled: boolean;
  title: string;
  text: string;
  icon: ServiceIcon;
  message: WhatsappMessageKey;
  cta: string;
  image: { base: string; widths: number[]; alt: string; position?: string };
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'presencial',
    enabled: true,
    title: 'Consulta presencial',
    text: 'Atendimento no consultório em São Bernardo do Campo, com tempo para entender a sua rotina de perto.',
    icon: 'pin',
    message: 'presential',
    cta: 'Agendar presencial',
    image: {
      base: '/img/prato-cafe-colorido',
      widths: [412],
      alt: 'Prato com ovo na torrada, panqueca com morangos e gomos de tangerina',
      position: '50% 40%',
    },
  },
  {
    id: 'online',
    enabled: true,
    title: 'Consulta on-line',
    text: 'Para todo o Brasil, no conforto da sua casa, com o mesmo cuidado e o plano 100% personalizado.',
    icon: 'laptop',
    message: 'online',
    cta: 'Agendar on-line',
    image: {
      base: '/img/material-refeicao-livre',
      widths: [640, 960],
      alt: 'Material educativo da Alice sobre refeição livre aberto na tela do computador',
      position: '45% 50%',
    },
  },
  {
    id: 'emagrecimento',
    enabled: true,
    title: 'Emagrecimento com saúde',
    text: 'Consultoria pelo Método AL: comer de tudo, com equilíbrio, sem dietas restritivas e sem sofrimento.',
    icon: 'leaf',
    message: 'method',
    cta: 'Quero o Método AL',
    image: {
      base: '/img/prato-mamao-mirtilo',
      widths: [413],
      alt: 'Mamão com iogurte e granola e panqueca com mirtilos',
      position: '50% 55%',
    },
  },
  {
    // TODO: confirmar se nutrição esportiva é um serviço separado.
    id: 'esportiva',
    enabled: true,
    title: 'Nutrição esportiva',
    text: 'Alimentação pensada para a sua rotina de treinos, o seu desempenho e o ganho de massa.',
    icon: 'run',
    message: 'sports',
    cta: 'Falar sobre treinos',
    image: {
      base: '/img/prato-panquecas-frutas',
      widths: [407],
      alt: 'Torre de panquecas com morangos, kiwi e calda',
      position: '50% 35%',
    },
  },
];
