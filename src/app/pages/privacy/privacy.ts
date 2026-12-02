import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo/seo.service';
import { CONTACT, PROFESSIONAL } from '../../core/data/site-content';

/**
 * Política de privacidade — TEXTO-BASE.
 * TODO: revisar com um profissional de LGPD antes do lançamento (dados de saúde são sensíveis).
 */
@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="privacy container">
      <h1>Política de privacidade</h1>
      <p class="lead">
        Esta política explica como {{ professional.name }} ({{ professional.crn }}) trata os dados de quem visita
        este site e entra em contato para agendar uma consulta.
      </p>

      <h2>Quem é a responsável pelos dados</h2>
      <p>{{ professional.identification }}. Contato pelo WhatsApp ou pelo Instagram {{ contact.instagramHandle }}.</p>

      <h2>Quais dados o site coleta</h2>
      <p>
        O site não tem cadastro nem guarda dados em servidor. Quando você usa o formulário ou um botão de WhatsApp,
        a mensagem (com nome, objetivo e modalidade, se você preencher) é aberta no seu próprio WhatsApp, e só é
        enviada se você confirmar o envio.
      </p>
      <p>
        O site não pede peso, medidas, exames nem histórico de saúde. Essas informações são tratadas apenas durante
        a consulta, com sigilo profissional.
      </p>

      <h2>Para que os dados são usados</h2>
      <p>
        Para responder ao seu contato, agendar a consulta e realizar o acompanhamento nutricional. Os dados não são
        vendidos nem compartilhados para fins de publicidade.
      </p>

      <h2>Dados de saúde</h2>
      <p>
        Informações de saúde compartilhadas no atendimento são dados sensíveis pela Lei Geral de Proteção de Dados
        (Lei nº 13.709/2018) e são tratadas com o seu consentimento, apenas para a assistência nutricional, e
        protegidas pelo sigilo previsto no Código de Ética do Nutricionista.
      </p>

      <h2>Cookies e estatísticas</h2>
      <p>Este site não usa cookies de rastreamento nem ferramentas de publicidade.</p>

      <h2>Seus direitos</h2>
      <p>
        Você pode pedir a qualquer momento acesso, correção ou exclusão dos seus dados, ou revogar o seu
        consentimento, entrando em contato pelos canais acima.
      </p>

      <p class="privacy__back"><a routerLink="/">Voltar para a página inicial</a></p>
    </article>
  `,
  styles: `
    .privacy {
      max-width: calc(760px + var(--gutter) * 2);
      padding-top: calc(var(--header-h) + var(--space-xl));
      padding-bottom: var(--space-2xl);
    }
    h1 {
      font-size: var(--fs-h2);
      margin-bottom: var(--space-m);
    }
    h2 {
      margin: var(--space-l) 0 var(--space-xs);
      font-size: var(--fs-h3);
    }
    p + p {
      margin-top: 1em;
    }
    .privacy__back {
      margin-top: var(--space-xl);
    }
    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: var(--c-green);
      font-weight: 700;
    }
  `,
})
export class Privacy {
  protected readonly professional = PROFESSIONAL;
  protected readonly contact = CONTACT;

  constructor() {
    afterNextRender(() => window.scrollTo(0, 0));
    inject(SeoService).apply({
      title: 'Política de privacidade | Nutri Alice Almeida',
      description:
        'Como a Nutri Alice Almeida trata os dados de quem visita o site e entra em contato pelo WhatsApp, conforme a LGPD.',
      path: '/politica-de-privacidade',
    });
  }
}
