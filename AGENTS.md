# AGENTS.md — Nutri Alice Almeida

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. Leia este arquivo inteiro antes de qualquer alteração.

## 1. Visão geral do projeto

Landing page de Alice Almeida, nutricionista (CRN-3 85831) em São Bernardo do Campo – SP, com consulta presencial e on-line.

| Item | Valor |
| --- | --- |
| Nome de exibição | Nutri Alice Almeida |
| Profissional | Alice Almeida — Nutricionista — CRN-3 85831 |
| Formação informada | Pós-graduanda em Nutrição Esportiva, Obesidade e Emagrecimento (USP) |
| Método | Método AL (método próprio de acompanhamento para emagrecimento) |
| Atendimento | Presencial (São Bernardo do Campo – SP) e on-line (todo o Brasil) |
| Instagram | @nutri.alicealmeida → https://www.instagram.com/nutri.alicealmeida/ |
| WhatsApp, e-mail, endereço do consultório, horários | TODO (os botões funcionam sem número; ver a seção 7) |
| Idioma | Português do Brasil (pt-BR) |
| Público | Pessoas que querem comer melhor, emagrecer com saúde, melhorar o desempenho esportivo e ter mais qualidade de vida, sem dietas restritivas |
| Objetivo do site | Mostrar que é possível alcançar objetivos comendo de tudo, sem restrições e sem sofrimento, apresentar a Alice, o Método AL e a consultoria 100% personalizada, e levar a pessoa a agendar uma consulta pelo WhatsApp (presencial ou on-line) |
| Tom | Leve, acolhedor, motivador, próximo e sem culpa. Comida como prazer e cuidado, nunca como castigo. Nada de terrorismo nutricional, culpa ou corpo ideal |

### Texto da própria Alice (base da narrativa)

> Sou nutricionista e pós-graduanda em Nutrição Esportiva, Obesidade e Emagrecimento (USP). Ajudo pessoas que buscam uma alimentação mais saudável e melhor qualidade de vida.
>
> Te mostro também como alcançar seus objetivos comendo de tudo, sem restrições e sofrimento, através da minha consultoria, que será 100% personalizada e ideal para você! 💚

### Conceito: "comer de tudo, com equilíbrio"

- **Comida de verdade, colorida e bonita:** as fotos dos alimentos saudáveis que a Alice come (em `public/`) são protagonistas visuais. Pratos e ingredientes em destaque, com luz natural.
- **Animação de assinatura `appFoodOrbit`:** ingredientes recortados (ou fotos circulares de alimentos) flutuam e se reorganizam em volta de um prato ou da foto da Alice conforme a rolagem, como se montassem um prato equilibrado. É leve, alegre e sem exagero.
- **Formas orgânicas e folhas:** máscaras arredondadas, folhas em linha fina e o 💚 como detalhe recorrente (um coração verde discreto em CTAs e assinaturas).
- **"Sem restrições":** uma seção com palavras proibitivas ("proibido", "corte", "culpa") sendo riscadas e substituídas por "equilíbrio", "prazer" e "constância" no scroll.

O diferencial do projeto são as animações, vindas do site de referência clonado em `src/clone`, num nível moderno, chamativo e premium, sem abrir mão de desempenho, acessibilidade, responsividade e SEO.

## 2. Stack e convenções

- Angular (versão do `package.json`, sem downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo strict.
- Standalone components, signals, `inject()`, control flow nativo (`@if`, `@for`, `@defer`) e `OnPush`.
- SSR e prerender com `@angular/ssr` (`ng add @angular/ssr` se faltar) e prerender da rota `/`.
- Estilos em SCSS, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- Imagens com `<img>` + `srcset`/`sizes` por extenso (ou `NgOptimizedImage` sem `ngSrcset`, a menos que haja um loader), em WebP/AVIF, com `width`/`height` e `loading="lazy"` (exceto o hero).
- Caminhos de arquivos de `public/` começam com `/` (ex.: `/alimentos/bowl.webp`), nunca com `public/` ou `assets/`.
- Nomes de arquivos em kebab-case. Código em inglês. Todo o texto visível em português.
- Não adicione dependências sem justificar. Bibliotecas de animação só se o clone já usar a mesma.

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas (port do clone + assinaturas)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   ├── contact/           # whatsapp.service.ts
│   │   ├── menu/              # menu.service.ts
│   │   └── data/              # site-content.ts, services.ts, testimonials.ts, faq.ts
│   ├── sections/              # hero, manifesto, no-restrictions, about, method, services, how-it-works, food, testimonials, faq, contact
│   ├── shared/                # header, menu-panel, footer, whatsapp-button, whatsapp-fab, ícones
│   └── app.*.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
└── styles/
public/                        # logo, fotos da Alice, fotos de alimentos (NUNCA fotos de antes e depois)
private-assets/                # fora do build: arquivos que NÃO podem ser publicados (ver a seção 6)
docs/
├── clone-analysis.md
├── curadoria-imagens.md
└── paletas.html
```

## 3. A pasta `src/clone` (referência)

- Só para estudo. Nunca importe, referencie ou empacote arquivos de `src/clone`. Garanta que ela fique fora do build:
  - em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
  - não inclua `src/clone` em `assets` nem em `styles`.
- Aproveite apenas o comportamento de movimento e de interação.
- Não copie a identidade do site original: nenhum texto, imagem, logo, fonte licenciada ou layout idêntico.
- Antes de programar, gere `docs/clone-analysis.md` (ver `PROMPT.md`, Fase 0).
- Código minificado do clone deve ser reescrito em TypeScript limpo e tipado.

## 4. Animações (modernas, chamativas e rápidas)

### Arquitetura

Centralize em `src/app/core/animations/`:

- `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh;
- diretivas reutilizáveis, por exemplo `appReveal`, `appSplitText`, `appParallax`, `appImageMask`, `appOrganicMask`, `appFoodOrbit`, `appStrikeSwap`, `appPinSection`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appMagnetic`, `appTilt`, `appTextHighlight`, `appDrawSvg`, configuráveis por `input()`.

### Assinaturas da marca

- **`appFoodOrbit` ("montando o prato"):**
  - no hero e na seção do Método AL, 5–7 fotos de alimentos (recortadas em círculo ou com fundo removido, se já vierem assim) ficam espalhadas em volta da foto da Alice ou de um prato;
  - no scroll (scrub), elas se aproximam e se organizam num arranjo equilibrado, com leve rotação e parallax em profundidades diferentes;
  - no mouse (desktop), reagem levemente ao cursor;
  - no celular: arranjo fixo com uma flutuação lenta.
- **`appStrikeSwap` ("sem restrições"):** palavras como "proibido", "corte", "culpa" e "sofrimento" aparecem e são riscadas por uma linha desenhada (`stroke-dashoffset`); logo depois, "equilíbrio", "prazer", "constância" e "saúde" surgem no lugar, na cor de destaque.
- **Folhas e 💚:** folhas em linha fina se desenham (`appDrawSvg`) como divisores; um pequeno coração verde pulsa uma vez ao lado dos CTAs principais ao entrarem na tela (sem loop).

### Efeitos premium (escolha os mais impactantes do clone e combine)

- Intro com a logo (≤ 1s, uma vez por sessão), sem atrasar o LCP.
- Hero com título em reveal por linha/letra, foto da Alice com máscara orgânica, alimentos orbitando e parallax em camadas.
- Marquee em tipografia gigante ("Comer de tudo · Sem restrições · Sem sofrimento · 100% personalizado ·"), reagindo à velocidade do scroll.
- "Como funciona" em pin curto, com etapas numeradas que se preenchem.
- Galeria de pratos em scroll horizontal com pin (desktop), com tilt e zoom suave no hover.
- Botões magnéticos e com preenchimento animado (desktop); transições suaves de cor de fundo entre seções.

### Ritmo e regras

- Entradas de 0.5–0.9s com `expo.out`/`power4.out` e stagger curto. Nenhum conteúdo importante espera mais de ~0.3s.
- Gatilhos cedo (`start: "top 85%"`) e `once: true` nos reveals de entrada.
- Pins curtos (no máximo ~150% da altura da tela; o horizontal dos pratos pode ter até ~250%).
- Smooth scroll (Lenis, se houver) leve no desktop e desligado no celular.
- Celular: reveals e máscaras, sem pins longos, tilt, cursor ou efeitos magnéticos.
- Compatível com SSR: use `afterNextRender()`/`isPlatformBrowser()`, `NgZone.runOutsideAngular()` e limpeza com `gsap.context()` + `ctx.revert()`.
- Conteúdo visível sem JS: o estado "escondido" só é aplicado depois que o JS iniciar (classe `.js-anim`).
- Nenhuma seção pode ficar vazia sem a animação (JS desligado, `prefers-reduced-motion` ou print de página inteira).
- Nenhuma imagem com zoom permanente: toda escala termina em `scale(1)`; fotos não podem ficar cortadas de forma estranha.
- `prefers-reduced-motion`: tudo visível e estático, com fades curtos.
- Desempenho: anime só `transform`, `opacity`, `clip-path` e `stroke-dashoffset`; 60 fps num celular intermediário; sem CLS (`aspect-ratio`).
- Âncoras: os links do menu rolam até a seção certa, compensando o header fixo, e o foco vai para a seção.

### Menu mobile (robusto desde o início)

- Estado único em `MenuService` (`isOpen = signal(false)`).
- O painel do menu fica fora do `<header>` (no nível raiz do app), com `position: fixed; inset: 0`, nunca dentro de elementos com `transform`, `filter` ou `backdrop-filter`.
- O botão ("Menu" + linhas → "Fechar" + X) nunca some com o menu aberto: fica acima do painel, e a lógica "esconder o header ao rolar" fica desativada enquanto o menu estiver aberto.
- Trava de rolagem com `overflow: hidden` no `<html>` + `lenis.stop()`/`start()`.
- Fecha com Esc, link, clique fora e redimensionamento. Acessível (`aria-expanded`, `aria-controls`, `role="dialog"`, `aria-modal`, foco preso).
- Teste Playwright (`e2e/menu.spec.ts`) em Chromium e WebKit, 390px e 1440px.

## 5. Design (moderno, fresco e convidativo)

**Direção de arte:** nutrição moderna e leve, entre o editorial e o lifestyle. Muita luz, fotos de comida apetitosas e coloridas, a Alice sorrindo, formas orgânicas, folhas em linha fina e muito respiro. Cada seção tem uma composição própria. Nada da sequência repetitiva "foto à esquerda + texto à direita".

**Sem eyebrows/subtítulos acima dos títulos:** o título abre a seção.

### Paleta

Extraia as cores da logo em `public/` (se houver) e proponha 3 opções em `docs/paletas.html`. O 💚 da bio sugere o verde como base. Sugestões de partida:

- **Verde Fresco:** verde-folha profundo `#1F5D45`, verde-claro `#CDE8D6`, creme `#FBF8F1`, destaque pêssego/coral `#F28C6B`, grafite `#22302A`;
- **Oliva & Limão:** oliva `#4B5D2A`, limão suave `#E4EFA5`, off-white `#FAF9F4`, destaque laranja `#F4A23B`, café `#2E2A22`;
- **Menta & Romã:** verde-menta `#9ED9C1`, verde-escuro `#163F34`, off-white `#FDFBF7`, destaque romã `#D94E5B`, grafite `#1E2A26`.

Use uma base escura (o verde profundo) em 1–2 seções de impacto (Método AL e CTA final), alternando com fundos claros. Contraste ≥ 4.5:1 em todo texto; cores vivas só em texto grande, em fundos e em detalhes.

### Tipografia

- Títulos modernos e simpáticos, com personalidade (ex.: uma serifada suave como Fraunces, ou uma sans display como Sora ou Outfit em peso forte), grandes e fluidos (`clamp(3rem, 8.5vw, 7.5rem)` no hero desktop), com itálico ou cor de destaque em palavras-chave.
- Texto com uma sans limpa (ex.: Inter, DM Sans ou Manrope), com no mínimo 16px.
- `font-display: swap` e fontes locais com licença livre.

### Imagens

- Use somente as imagens de `public/` permitidas (ver a seção 6). Abra e veja cada imagem antes de decidir onde usar. Nunca invente caminhos.
- **Fotos de alimentos:** as que a Alice enviou (pratos e alimentos que ela come). Use no hero (`appFoodOrbit`), na galeria de pratos, nas seções do método e como detalhes. Gere versões WebP otimizadas e, para a órbita, versões circulares (recorte com máscara CSS, sem alterar o arquivo) ou com fundo transparente, se já vierem assim.
- **Fotos da Alice:** hero, "Sobre" e CTA final. Não repita a mesma foto em seções vizinhas.

### Favicon

A partir da logo em `public/` (símbolo/monograma, sem texto pequeno): `favicon.ico` (16/32/48), `favicon.svg` (se houver SVG), `apple-touch-icon.png` 180×180 com fundo da marca, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `site.webmanifest` e links com `?v=1`. Remova o favicon padrão do Angular. Não redesenhe a logo. Sem logo, avise e use um monograma "AA" provisório discreto, marcado como TODO.

### Hero no celular (obrigatório)

- Toda a hero cabe na área visível: `min-height: 100svh` (fallback `100vh`), `padding-bottom: calc(<espaço> + env(safe-area-inset-bottom))`, `viewport-fit=cover` e ~80–100px livres embaixo.
- Na hero mobile: título, uma frase curta e o CTA. Teste em 375×667, 390×844, 430×932 e 360×800.

### Responsividade

Teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first, áreas de toque com no mínimo 44×44px e sem rolagem horizontal involuntária.

## 6. Conteúdo e ética profissional (CFN, obrigatório)

A divulgação segue o Código de Ética e de Conduta do Nutricionista (Resolução CFN nº 599/2018 e atualizações), as normas do CFN/CRN-3, o Código de Defesa do Consumidor e a LGPD. Recomende à Alice revisar a comunicação com o CRN-3.

### 🚫 Antes e depois de pacientes: PROIBIDO

- O Código de Ética do Nutricionista proíbe a divulgação de imagens de "antes e depois" de pacientes (e de si mesmo) atribuindo resultados ao acompanhamento nutricional, assim como dados de composição corporal e resultados de exames de pacientes.
- Não crie seção de antes e depois e não use essas imagens em nenhum lugar do site (nem em galerias, sliders, og-image ou JSON-LD).
- **Arquivos já colocados em `public/`:** tudo o que está em `public/` vai para o build e fica acessível publicamente pela URL, mesmo sem aparecer na página. Por isso:
  - identifique as imagens de antes e depois (abra e veja cada imagem);
  - mova-as para `private-assets/antes-depois/` (fora de `public/`, fora do build, e adicionada ao `.gitignore` se o usuário concordar);
  - confirme que nenhuma delas aparece em `dist/`;
  - liste os arquivos movidos no relatório.
- **Alternativa no site:** a seção de resultados vira "Histórias de quem já cuida da alimentação comigo" (só com depoimentos reais em texto, sem fotos corporais, sem peso perdido, medidas ou exames) ou, sem depoimentos, um bloco "O que você ganha com o acompanhamento" (benefícios gerais de hábitos saudáveis, sem promessas).

### Títulos e formação

- **"Pós-graduanda":** a Alice está cursando a pós-graduação. Escreva "Pós-graduanda em Nutrição Esportiva, Obesidade e Emagrecimento (USP)", exatamente assim.
- **"Especialista em Emagrecimento":** o termo "especialista" pressupõe título ou especialização concluída. Não use "especialista" enquanto a pós-graduação não estiver concluída (ou sem o título de especialista reconhecido). Prefira "Nutricionista com foco em emagrecimento e nutrição esportiva" e "Criadora do Método AL". Pergunte ao usuário se há especialização concluída.
- **"Dra.":** o uso de "Dra." por nutricionistas é controverso quando não há doutorado. Por padrão, use a marca "Nutri Alice Almeida" e "Alice Almeida, nutricionista". Pergunte ao usuário se ela tem doutorado ou prefere manter "Dra.".
- **Identificação obrigatória** (rodapé, "Sobre" e contato): Alice Almeida — Nutricionista — CRN-3 85831.

### Proibido

- prometer resultados ("perca 10 kg em 30 dias", "emagrecimento garantido", "barriga chapada", "resultado rápido") e usar números de quilos, medidas ou percentuais;
- terrorismo nutricional, culpa, "alimentos proibidos", "corpo perfeito" e comparação de corpos;
- preços, descontos e promoções de consulta ou consultoria, a menos que o usuário peça e revise (e nunca como "promoção relâmpago");
- indicar marcas de suplementos ou produtos;
- comparação com outros profissionais e superlativos ("a melhor nutri do ABC");
- depoimentos inventados.

### Permitido e desejável

- os textos da Alice (seção 1), em tom leve e acolhedor;
- conteúdo educativo (como funciona a consulta, o que é o acompanhamento, benefícios gerais de uma alimentação equilibrada);
- depoimentos reais em texto (fornecidos pelo usuário, com autorização), sem fotos corporais nem números de resultado, com primeiro nome + inicial;
- fotos de alimentos e da Alice.

### Método AL

"Método AL" é o nome do método da Alice. Descreva apenas o que o usuário confirmar (pilares, etapas). Até lá, use uma descrição geral e verdadeira: "acompanhamento personalizado, com plano alimentar adaptado à sua rotina, aos seus gostos e aos seus objetivos". As etapas detalhadas ficam como TODO (ocultas).

### Serviços (estrutura sugerida; confirmar na Fase 0)

- Consulta presencial em São Bernardo do Campo.
- Consulta on-line para todo o Brasil.
- Consultoria/acompanhamento personalizado (Método AL): emagrecimento com saúde.
- Nutrição esportiva: desempenho, ganho de massa e rotina de treinos.
- Frequência de retornos, duração, plataforma do on-line e o que inclui (plano, ajustes, suporte por mensagem): TODO.

### Dados que não podem ser inventados

WhatsApp, e-mail, endereço do consultório e CEP, horários, valores, convênios, etapas do Método AL, duração do acompanhamento, número de pacientes, anos de experiência e depoimentos. Centralize em `site-content.ts` com TODO no código.

### Placeholders nunca aparecem na tela

O visitante nunca vê "TODO", "XXXXX" ou dados falsos: campos sem dado ficam ocultos (`@if`) ou com texto neutro. No fim de cada tarefa, liste os TODOs pendentes.

## 7. WhatsApp e Instagram (obrigatório, mesmo sem número)

Centralize em `site-content.ts`:

```ts
export const CONTACT = {
  whatsapp: '', // TODO: DDI + DDD + número, só dígitos. Ex.: '5511999999999'
  instagram: 'https://www.instagram.com/nutri.alicealmeida/',
  instagramHandle: '@nutri.alicealmeida',
  email: '', // TODO
};

export const WHATSAPP_MESSAGES = {
  default: 'Oi, Alice! Vim pelo site e quero saber mais sobre a consulta. 💚',
  presential: 'Oi, Alice! Vim pelo site e quero agendar uma consulta presencial em São Bernardo do Campo.',
  online: 'Oi, Alice! Vim pelo site e quero agendar uma consulta on-line.',
  method: 'Oi, Alice! Quero saber mais sobre o Método AL e a consultoria personalizada.',
  sports: 'Oi, Alice! Quero saber mais sobre o acompanhamento em nutrição esportiva.',
};
```

`core/contact/whatsapp.service.ts` gera os links:

- com número: `https://wa.me/<number>?text=<mensagem codificada>`;
- sem número: `https://wa.me/?text=<mensagem codificada>` + `console.warn` em desenvolvimento.

Nenhum componente monta o link sozinho. Trocar o número = editar uma linha.

**Botões de WhatsApp em:**

- header;
- hero;
- Método AL;
- cada serviço;
- "Como funciona";
- contato;
- rodapé;
- botão flutuante.

**Visual nítido:**

- ícone em SVG inline (`fill="currentColor"`, tamanho inteiro em px), nunca PNG/JPG;
- sem `filter: blur` e sem `scale` fracionado permanente;
- botão flutuante circular de 56×56 (mobile) / 60×60 (desktop) na cor principal, com ícone branco e sombra sutil, `bottom: calc(20px + env(safe-area-inset-bottom))`, aparecendo depois do hero e escondido com o menu aberto;
- sem pulsação agressiva.

**Instagram** clicável com ícone SVG. `<a target="_blank" rel="noopener">`, `aria-label` claro, área de toque ≥ 44×44px e `data-cta="<canal>-<local>"`.

## 8. SEO (obrigatório)

- `<html lang="pt-BR">`, um único `<h1>` (ex.: `<h1>` "Nutricionista em São Bernardo do Campo e on-line", com o título visual da marca), hierarquia correta e HTML semântico.
- `SeoService` com title (até ~60 caracteres), description (140–160), canonical, robots e theme-color.
  - Title sugerido: `Nutri Alice Almeida | Nutricionista em SBC e On-line`.
  - Description sugerida: "Nutricionista em São Bernardo do Campo e on-line. Emagrecimento e nutrição esportiva comendo de tudo, sem restrições, com consultoria 100% personalizada. Agende."
- Open Graph e Twitter Card com `og-image.jpg` (1200×630): foto da Alice + alimentos (nunca antes e depois).
- JSON-LD no SSR:
  - `Person` (Alice Almeida, `jobTitle: "Nutricionista"`, `identifier`: CRN-3 85831, `knowsAbout`: emagrecimento, nutrição esportiva, reeducação alimentar, `alumniOf`/`educationalCredentialAwarded` só com dados confirmados, `sameAs`: Instagram);
  - `ProfessionalService` (ou `MedicalBusiness`) "Nutri Alice Almeida" com `areaServed` (São Bernardo do Campo, ABC Paulista e Brasil para o on-line), `availableChannel` presencial e on-line, endereço só se informado, `serviceType` (consulta nutricional, nutrição esportiva, emagrecimento);
  - `FAQPage` e `WebSite`.
  - Sem `AggregateRating`/`Review` e sem campos inventados.
- Palavras-chave naturais: "nutricionista São Bernardo do Campo", "nutricionista SBC", "nutricionista on-line", "nutricionista esportiva SBC", "nutricionista para emagrecimento", "reeducação alimentar", "dieta sem restrição", "nutricionista no ABC".
- Enquanto não houver dados reais e domínio: `noindex, nofollow` controlado por `SITE.launched = false`; `robots.txt` e sitemap sem domínio de exemplo.
- Core Web Vitals: LCP < 2,5s, CLS < 0,1, INP < 200ms. Lighthouse ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO (mobile).

## 9. Acessibilidade e LGPD

- WCAG 2.2 AA:
  - contraste ≥ 4.5:1;
  - foco visível e navegação completa por teclado;
  - link "Pular para o conteúdo";
  - `aria-label` no logo do header.
- Alimentos decorativos da órbita com `alt=""`/`aria-hidden`; fotos de pratos com conteúdo com `alt` descritivo.
- FAQ em acordeão com as respostas no HTML mesmo fechadas. Menu mobile acessível.
- Formulário (opcional, além do WhatsApp):
  - nome, WhatsApp, objetivo (emagrecimento, nutrição esportiva, alimentação saudável), modalidade (presencial/on-line) e consentimento LGPD;
  - sem peso, medidas, exames ou histórico de saúde;
  - envio que abre o WhatsApp com a mensagem formatada (enquanto não houver servidor).
- Política de privacidade (dados de saúde) com texto-base TODO.

## 10. Definição de pronto

- [ ] `npm run build` termina sem erros; o HTML pré-renderizado tem todo o texto, as metatags e o JSON-LD.
- [ ] Nenhuma imagem de antes e depois aparece no site nem está em `public/` ou em `dist/` (movidas para `private-assets/` e listadas).
- [ ] Nenhum "especialista", promessa de resultado, número de quilos ou preço indevido; "Pós-graduanda" escrito corretamente; CRN-3 visível.
- [ ] O site está moderno, com animações chamativas (alimentos em órbita, palavras riscadas, folhas, marquee, galeria de pratos), rápidas, fluidas, respeitando `prefers-reduced-motion`, e nenhuma seção fica vazia.
- [ ] Não há eyebrows/subtítulos acima dos títulos.
- [ ] Todos os botões de WhatsApp usam o serviço, estão nítidos e funcionam com e sem número.
- [ ] O menu mobile abre e fecha (teste Playwright passando).
- [ ] A hero cabe inteira na tela do celular.
- [ ] O favicon foi gerado a partir da logo.
- [ ] Nenhum "TODO" ou dado falso aparece na tela, e o `noindex` está ativo até o lançamento.
- [ ] Nada de `src/clone` foi parar no bundle.
- [ ] A lista de TODOs foi informada.
