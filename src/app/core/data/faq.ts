export interface FaqItem {
  question: string;
  answer: string;
}

/** Respostas na voz da Alice, sem promessas de resultado. */
export const FAQ: FaqItem[] = [
  {
    question: 'Vou precisar cortar o que eu gosto de comer?',
    answer:
      'Não! O meu trabalho é justamente o contrário: montar um plano com as comidas que você gosta, em quantidades e combinações que façam sentido para o seu objetivo. Comer bem precisa caber na sua vida, e não virar um castigo.',
  },
  {
    question: 'Como funciona a consulta on-line?',
    answer:
      // TODO: citar a plataforma quando confirmada (CONSULTING_DETAILS.onlinePlatform).
      'A consulta on-line acontece a distância e tem o mesmo cuidado da presencial: a gente conversa sobre a sua rotina, os seus gostos e os seus objetivos, e você recebe um plano alimentar 100% personalizado. Atendo pessoas de todo o Brasil.',
  },
  {
    question: 'Você atende em São Bernardo do Campo?',
    answer:
      'Sim! Faço atendimento presencial no meu consultório em São Bernardo do Campo, no ABC Paulista. Me chama no WhatsApp que eu te passo o endereço e os horários disponíveis.',
  },
  {
    question: 'O que é o Método AL?',
    answer:
      'É a forma como eu conduzo o acompanhamento: um cuidado personalizado, com plano alimentar adaptado à sua rotina, aos seus gostos e aos seus objetivos, para você comer de tudo com equilíbrio e constância.',
  },
  {
    question: 'A consultoria serve para quem treina?',
    answer:
      'Serve, sim. Sou pós-graduanda em Nutrição Esportiva, Obesidade e Emagrecimento (USP) e adapto a alimentação à sua rotina de treinos, pensando em desempenho, disposição e ganho de massa.',
  },
  {
    question: 'Preciso fazer exames antes da consulta?',
    answer:
      'Não é obrigatório para agendar. Se você tiver exames recentes, pode levar (ou enviar, no on-line) que eu analiso junto com você durante a consulta.',
  },
  {
    question: 'Como agendar?',
    answer:
      'É só clicar em qualquer botão de WhatsApp aqui do site e me mandar uma mensagem. Eu te respondo com os horários disponíveis, presencial ou on-line.',
  },
];
