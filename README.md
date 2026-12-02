# Nutri Alice Almeida — landing page

Site de Alice Almeida, nutricionista (CRN-3 85831), em São Bernardo do Campo e on-line.
Angular 21 + SSR/prerender, GSAP + Lenis (mesmas bibliotecas do site de referência em `src/clone`, que fica fora do build).

Antes de mexer, leia o [AGENTS.md](AGENTS.md) (regras de ética do CFN, design e animações).

## Rodar

```bash
npm install
npm start                 # desenvolvimento: http://localhost:4200
npm run build             # produção + prerender (dist/alice-almeida)
npm run serve:ssr:alice-almeida   # serve o build em http://localhost:4000
npm run e2e               # testes do menu (Playwright; rode o build antes)
npm run assets            # regenera imagens otimizadas, favicons e og-image a partir de /public
```

Hospedagem: `dist/alice-almeida/browser` é um site estático completo (HTML pré-renderizado). Também dá para usar o servidor Node (`dist/alice-almeida/server/server.mjs`), que já entrega o HTML pré-renderizado com gzip.

## Onde trocar os dados

Tudo fica em [src/app/core/data/site-content.ts](src/app/core/data/site-content.ts). Campo vazio = oculto no site (nunca aparece "TODO").

| O quê | Onde |
| --- | --- |
| WhatsApp (só dígitos, com DDI e DDD) | `CONTACT.whatsapp` |
| E-mail | `CONTACT.email` |
| Endereço, bairro e CEP | `LOCATION.street`, `LOCATION.district`, `LOCATION.postalCode` |
| Horários | `LOCATION.hours` (ex.: `['Seg. a sex.: 8h às 19h']`) |
| Mensagens do WhatsApp por botão | `WHATSAPP_MESSAGES` |
| Etapas do Método AL | `METHOD.steps` |
| Detalhes da consultoria | `CONSULTING_DETAILS` |
| Serviços (ligar/desligar) | [services.ts](src/app/core/data/services.ts) |
| Perguntas frequentes | [faq.ts](src/app/core/data/faq.ts) |
| Depoimentos reais (texto) | [testimonials.ts](src/app/core/data/testimonials.ts) → `TESTIMONIALS.enabled = true` |

Todos os botões de WhatsApp usam o [WhatsappService](src/app/core/contact/whatsapp.service.ts): trocar o número é editar uma linha.

## Lançamento

1. `npm run seo:launch -- https://www.seudominio.com.br` (gera `robots.txt` liberado e `sitemap.xml`).
2. Em `site-content.ts`: `SITE.launched = true` e `SITE.url = 'https://www.seudominio.com.br'`.
3. `npm run build` e publicar `dist/alice-almeida/browser`.

Enquanto `SITE.launched` for `false`, o site sai com `noindex, nofollow` e o `robots.txt` bloqueia a indexação.

## Imagens

- Originais em `public/`; versões otimizadas (WebP/AVIF responsivos, recortes circulares da órbita, logo transparente) em `public/img/`, geradas por `npm run assets`.
- **Fotos de antes e depois de pacientes são proibidas** (Código de Ética do Nutricionista). Elas ficam em `private-assets/antes-depois/`, fora de `public/` e do build.

## Documentação

- [docs/clone-analysis.md](docs/clone-analysis.md) — animações do site de referência e onde cada uma entrou.
- [docs/curadoria-imagens.md](docs/curadoria-imagens.md) — fotos, uso por seção e o que pedir à cliente.
- [docs/paletas.html](docs/paletas.html) — paletas propostas (escolhida: Verde Fresco).
- [docs/prints/](docs/prints/) — prints de página inteira (desktop 1440 e celular 390).
