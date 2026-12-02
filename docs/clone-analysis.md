# Análise do clone (`src/clone`) — referência de movimento

> Fonte: espelho de um site imobiliário (Webflow), capturado pelo VibeCloner. **Só o comportamento de movimento é aproveitado.** Nenhum texto, imagem, logo, fonte (Ambroise, Sloop Script, Maison Neue são licenciadas) ou layout entra no projeto. Todo código será reescrito em TypeScript tipado; nada de `src/clone` é importado.

## 1. Bibliotecas e versões

| Biblioteca | Versão no clone | Uso | Vai para o projeto? |
| --- | --- | --- | --- |
| GSAP (core) | 3.15 | todas as timelines e tweens | **Sim** (`gsap` via npm; licença gratuita, inclui plugins) |
| ScrollTrigger | 3.15 | reveals, scrub, pins, horizontal | **Sim** |
| SplitText | 3.15 | split de chars/words/lines com máscara | **Sim** (gratuito desde a 3.13) |
| CustomEase | 3.15 | easings próprios (abaixo) | **Sim** |
| Lenis | 1.3.21 | smooth scroll ligado ao `gsap.ticker` | **Sim**, só desktop (`lenis` via npm) |
| Lottie-web | 5.12.2 | logo animada em JSON | Não (não temos animação Lottie da marca) |
| Barba.js | — | transição entre páginas | Não (página única) |
| Swiper | — | carrossel com free mode | Não; carrossel mobile feito com `scroll-snap` nativo |
| jQuery / Webflow runtime | 3.5.1 | infraestrutura do Webflow | Não |

Código de movimento próprio: `mirror/assets.slater.app/slater/20164/60900.qo531e0.js` (≈59 KB minificado).

## 2. Constantes de ritmo do clone

```
breakPoint = 992px   durL = 1.2s   durM = 0.8s   durS = 0.4s   stagger = 0.1s   delayReveal = 0.3s
```

Easings (`CustomEase`): `Out` = cubic-bezier(.25,1,.5,1) (o mais usado, 50×) · `InOut` = (.75,0,.25,1) · `In` = (.5,0,.75,0) · `Ease` = (.25,.1,.25,1) · `diveIn` = (.6,0,0,1) · `horScroll` = (.25,0,.75,1) · `loaderEase` (curva com patamares para barra de progresso).

**Ajuste para o nosso projeto (AGENTS.md §4):** o clone usa 1.2s nas entradas; vamos usar **0.6–0.9s** (`Out` ≈ `power4.out`/`expo.out`) com stagger 0.04–0.08 e `delayReveal` ≤ 0.15s, para nenhum conteúdo esperar mais de ~0.3s.

## 3. Inventário de animações

| # | Animação (função no clone) | Gatilho | Duração · easing · stagger | Mobile (< 992px) |
| --- | --- | --- | --- | --- |
| A1 | **Preloader em arco** (`animatePreloaederIntro/Short`): máscara em arco (`--arch-w`, `--arch-y`) cresce e "mergulha", revelando o hero, que desce de `scale(.75)` para `1` | carregamento; versão curta se `sessionStorage.hasVisited` | ~4–6s (intro) · `InOut` + `diveIn` | mesma, com arco mais largo (40vw/50vw) |
| A2 | **Reveal de chars "A"** (`animateTextA`): letras giram de `rotateX:90` e deslizam 10rem | entrada na tela (`once`) | 1.2s · `Out` · 0.1 | igual |
| A3 | **Reveal de chars "H"** (`animateTextH`): letras sobem 50% com `rotateY:90` | entrada na tela (`once`) | 1.2s · `Out` · 0.05 | igual |
| A4 | **Reveal de linhas "P"** (`animateTextP`): linhas mascaradas sobem de `yPercent:110` | entrada na tela (`once`) | 1.2s · `Out` · 0.1 | igual |
| A5 | **Reveal de container** (`animateCtn`): `opacity 0→1` + `y` | entrada na tela (`once`) | 1.2s · `Out` · 0.1 | deslocamento maior |
| A6 | **Linha que se desenha** (`animateLine`): `clip-path inset` de cima para baixo | entrada na tela | 1.2s · `Out` | igual |
| A7 | **Slide de imagem** (`animateSlide`): `clip-path` poligonal diagonal + imagem de `scale 1.5 → 1` e `xPercent 25 → 0` | entrada na tela | 1.2s · `InOut` | igual |
| A8 | **Parallax de imagem** (`initAllParallax`): `yPercent -15 → 15` dentro de um wrapper com overflow | scroll, `scrub .5` | contínuo · `none` | pode desligar por elemento (`data-mob="off"`) |
| A9 | **Parallax de bloco** (`ctn-up` / `ctn-down`): `yPercent ±10` | scroll, `scrub .5` | contínuo | idem |
| A10 | **Hero que afunda e dá zoom** (`initTranistionFlow`): conteúdo sobe mais rápido que o fundo; fundo vai a `scale 2` | scroll do hero, `scrub` | contínuo · `Ease`/`In` | só o zoom, sem diferença de velocidade |
| A11 | **Word-spacing que abre** (`data-circle-text`): espaço entre palavras 0 → 10rem | scroll, `scrub` | contínuo | igual |
| A12 | **Bloco que aparece com scale** (`loc-info`): `opacity 0→1`, `scale .75→1` + textos | scroll `top 30%`, `scrub .5` | contínuo | igual |
| A13 | **Scroll horizontal com pin** (`loc-scroll-area`): trilho `x: -largura` com `containerAnimation` para os reveals internos; títulos em linhas com `xPercent` alternado | scroll, `scrub .25` | contínuo · `horScroll` | **desligado** (`matchMedia ≥ 992`) |
| A14 | **Arquitetura que se abre** (`arch-scroll-area`): `clip-path` poligonal abre uma janela e a seção cresce `scale 1 → 1.84`; flores saem para os lados | scroll, `scrub` | contínuo · `InOut` | **desligado** |
| A15 | **Zoom de saída** (`amen-scroll-area`): grid vai a `scale 2` e some | scroll, `scrub` | contínuo · `In` | igual |
| A16 | **Footer com recorte** (`data-footer-clip`): `clip-path inset(0) → inset(8% 22%)` enquanto o conteúdo do footer surge com `scale .75→1` | scroll `top 30%`, `scrub .5` | contínuo | inset diferente |
| A17 | **Logo que gira com a velocidade do scroll** (`initLogo`): rotação constante (30°/s) que acelera com `lenis.velocity` | ticker + scroll | contínuo | igual |
| A18 | **Botão magnético** (`initMagneticEffect`): botão e conteúdo interno seguem o cursor; volta com `elastic.out(1, .3)` | mousemove | 1.6s · `power4.out` | **desligado** |
| A19 | **Hover de link com troca de letras** (`initLinkHover`, `initNavItemHover`): texto sai por chars (`rotateY`/`yPercent`) e a cópia entra; sublinhado com `scaleX` | hover | 0.8s · `Out`/`Ease` · 0.025 | n/a |
| A20 | **Botão circular com arco SVG** (`initBtnCircleHover`): `stroke-dasharray` cresce até meia volta | hover | 0.8s · `InOut` | n/a |
| A21 | **Pins com pulso** (`initPins`): anel que expande e some, em loop | contínuo | 1.2s · `In` · repeat | igual |
| A22 | **Cards com textos que entram no hover** (`initCardParts`) | hover | 0.4–1.2s | n/a |
| A23 | **Tooltip flutuante que segue o cursor** (`initFloatingTips`) | mousemove | 2.4s · `power3` | desligado |
| A24 | **Troca de tema do header** (`initThemeChange`): header muda claro/escuro conforme a seção sob ele (`data-bg`) | scroll | instantâneo (CSS transition) | igual |
| A25 | **Barra de progresso de scroll** lateral com número 00–100 (`initScrollBar`) | scroll | contínuo | desligado |
| A26 | **Snap entre seções** (`initSnapSections`) | fim do scroll | 1.2s | desligado — **não vamos usar** (atrapalha leitura e acessibilidade) |
| A27 | **Menu modal** (`initModalMenu`): painel entra, ícone gira ±45°, textos com A2–A5, `lockScroll` + `lenis.stop()`, fecha com Esc | clique | 0.8–1.2s | igual |
| A28 | **Lenis** (`initLenis`): `duration 1.2`, easing expo, ligado a `ScrollTrigger.update` e `gsap.ticker`, `lagSmoothing(0)` | global | — | ativo também no touch (vamos **desligar** no celular) |
| A29 | **Vídeos que tocam/pausam no viewport** (`initPlayPauseVideoScroll`) | ScrollTrigger enter/leave | — | igual — **não usado** (sem vídeos) |

## 4. Mapeamento para o novo site

| Seção (Fase 2) | Animações do clone aproveitadas | Diretiva / serviço Angular | Novas assinaturas da marca |
| --- | --- | --- | --- |
| **Intro** (≤ 1s, 1× por sessão) | A1 reduzido: em vez do arco, **máscara orgânica** (blob) que cresce e revela o hero; hero de `scale(1.04) → 1` | `IntroComponent` + `ScrollAnimationService` (`sessionStorage`) | folha da logo se desenhando (`appDrawSvg`) |
| **Header** | A24 (tema claro/escuro por seção), A19 (hover de links), A17 (monograma gira levemente com a velocidade do scroll), A27 (menu) | `appThemeWatch`, `appLinkSwap`, `MenuService` + `menu-panel` | — |
| **Hero** | A3 (título por chars) + A4 (frase por linhas), A10 (saída com parallax em camadas), A8, A18 (CTA magnético) | `appSplitText`, `appParallax`, `appMagnetic`, `appOrganicMask` | **`appFoodOrbit`** (5–7 alimentos em volta da Alice, se organizam no scrub, reagem ao cursor) |
| **Marquee** | A17 adaptado: velocidade base + aceleração e inversão pela velocidade do scroll | `appMarquee` | folhas/💚 entre as palavras |
| **Sem restrições** (assinatura) | A11 (palavras que se afastam) + A12 (bloco com scale) em pin curto | `appPinSection` + **`appStrikeSwap`** | risco desenhado (`stroke-dashoffset`) e troca de palavras |
| **Sobre a Alice** | A7 (retrato com slide diagonal → trocado por máscara orgânica), A8 (parallax), A4, A9 (alimentos ao redor em `ctn-up/down`) | `appOrganicMask`, `appParallax`, `appTextHighlight` (palavras-chave acendem no scrub) | selos com reveal A5 |
| **Método AL** (fundo escuro) | A14 adaptado: janela orgânica que se abre e a composição cresce (desktop); A2 no título gigante | `appImageMask`, `appSplitText`, `appBgShift` (transição de fundo claro → verde profundo) | **`appFoodOrbit`** (modo "prato": alimentos se reorganizam em volta de um prato) |
| **Consultas** (cards) | A5 em stagger, A22 (texto extra no hover), A20 (arco no botão) | `appReveal`, `appTilt` (novo), `appMagnetic` | ícones de linha fina com `appDrawSvg` |
| **Como funciona** | A6 (linha que se desenha entre as etapas), A12 em pin curto, números de A25 (00→04) | `appPinSection`, `appDrawSvg` | etapas 01–04 que se preenchem |
| **Galeria de pratos** | A13 (horizontal com pin + reveals por `containerAnimation`), títulos em linhas com `xPercent` alternado | `appHorizontalScroll`, `appTilt` | zoom suave no hover terminando em `scale(1)` |
| **O que você ganha** (sem antes/depois) | A5 em stagger, A21 (pulso uma única vez, sem loop) | `appReveal` | 💚 que pulsa 1× |
| **FAQ** | A6 (linha) + altura animada do acordeão | `appReveal` (accordion nativo `<details>`) | — |
| **CTA final** (fundo escuro) | A15 invertido (composição entra com `scale .9 → 1`), A2 no título gigante, A18 | `appSplitText`, `appMagnetic`, `appBgShift` | **`appFoodOrbit`** (versão compacta) |
| **Footer** | A16 (recorte `clip-path inset` + conteúdo com scale), A9 no "Nutri Alice Almeida" gigante | `appParallax`, `appImageMask` | folhas `appDrawSvg` como divisor |
| **Divisores entre seções** | A6 | `appDrawSvg` | **folhas em linha fina** se desenhando |
| **Global** | A28 (Lenis só desktop), A4/A5 genéricos | `ScrollAnimationService`, `appReveal` | — |

**Não aproveitado:** A26 (snap), A29 (vídeo), A23 (tooltip), A25 como barra lateral (só a ideia de números), Lottie, Barba, Swiper, flores em vídeo `.webm`.

## 5. Regras de port (resumo)

- Tudo dentro de `afterNextRender()` + `NgZone.runOutsideAngular()`; cada diretiva cria seu `gsap.context()` e chama `ctx.revert()` no `DestroyRef`.
- `gsap.matchMedia()` com três ramos: desktop (`min-width: 992px` e `pointer: fine`), mobile, e `prefers-reduced-motion: reduce` (só fades curtos).
- O estado inicial "escondido" só existe sob `.js-anim` no `<html>`, adicionada pelo serviço; sem JS tudo fica visível.
- SplitText com `aria-label` no elemento e `aria-hidden` nos spans; `SplitText.revert()` no destroy.
- Reveals com `start: "top 85%"` e `once: true`; pins ≤ 150% da altura (horizontal ≤ 250%).
