# Curadoria de imagens (`public/`)

Cada imagem foi aberta e vista antes da classificação.

| Arquivo | O que mostra | Categoria | Dimensão · qualidade | Melhor uso no site |
| --- | --- | --- | --- | --- |
| `logo-alice-almeida.jpeg` | Monograma "AA" dourado dentro de dois círculos finos com um ramo de folhas; abaixo "ALICE ALMEIDA", linha, "NUTRICIONISTA" e outro ramo. Fundo branco | Logo | 1024×1024 JPEG · boa, mas sem transparência e sem versão vetorial | Favicon (só o monograma), header (versão recortada), intro, footer |
| `alice-almeida.jpeg` | Alice de frente, olhando para a câmera, blazer preto, cabelo longo liso, fundo branco recortado | Alice | 896×1195 · boa, fundo limpo (ótimo para máscara orgânica) | **Hero** (com máscara orgânica e alimentos em órbita) |
| `alice-almeida-de-lado.jpeg` | Alice de perfil, mão no queixo, top preto, tatuagens no braço, fundo branco recortado | Alice | 896×1195 · boa, fundo limpo | **Sobre a Alice** (composição assimétrica) |
| `notebook-de-trabalho.jpg` | Monitor com material educativo da Alice ("Refeição livre": dicas de hidratação, prato completo, comer com calma), com a logo dela na tela | Trabalho / material educativo | 2268×3024 · nítida, mas foto inclinada e com teclado e marca do monitor | **Como funciona** (etapa do plano/materiais), recortada só na tela |
| `comida-saudavel-1.jpeg` | Prato com ovo na torrada, panqueca com morangos e gomos de tangerina, vista de cima | Alimento / prato | 412×563 · **baixa resolução** (print de story), cores boas | Órbita (3 recortes: ovo, panqueca com morango, tangerina) e galeria |
| `comida-saudavel-2.jpeg` | Mamão com linhaça, pão com queijo gratinado e panqueca com banana e pasta de amendoim, em dois pratos | Alimento / prato | 408×603 · **baixa**, tem o texto do story "eu amo meu café da manhã" sobreposto | Órbita (recorte do mamão) e galeria com recorte que evita o texto |
| `comida-saudavel-3.jpeg` | Mamão com iogurte e granola + panqueca com doce de leite/caramelo e mirtilos, vista de cima | Alimento / prato | 413×595 · **baixa**, boa luz | Órbita (mamão, panqueca com mirtilos) e galeria |
| `comida-saudavel-4.jpeg` | Torre de panquecas com morango, calda e kiwi | Alimento / prato | 407×544 · **baixa**, bem colorida | Galeria (foto de destaque) e órbita (recorte da torre) |
| `favicon.ico` | Favicon padrão do Angular | Padrão do framework | — | **Remover** na Fase 1 |
| `paciente-1.jpeg` | 🚫 Antes e depois de paciente (homem, de perfil, sem camisa) com a legenda "redução gordura abdominal" | **Antes e depois** | — | **Não usar. Mover** |
| `paciente-2.jpeg` | 🚫 Antes e depois de paciente (mulher, de frente, de biquíni) | **Antes e depois** | — | **Não usar. Mover** |
| `paciente-3.jpeg` | 🚫 Antes e depois (selfies no espelho de academia) | **Antes e depois** | — | **Não usar. Mover** |

## 🚫 Antes e depois — serão movidas na Fase 1

Para `private-assets/antes-depois/` (fora de `public/` e do build):

1. `public/paciente-1.jpeg`
2. `public/paciente-2.jpeg`
3. `public/paciente-3.jpeg`

Depois do build: `ls -R dist | grep -i paciente` deve vir vazio.

## Alimentos para a órbita (`appFoodOrbit`)

Como só há 4 fotos de alimentos, a órbita usa **recortes circulares feitos com CSS** (`object-position` + `border-radius`, sem alterar os arquivos), cada um num ingrediente diferente:

| # | Origem | Foco do recorte |
| --- | --- | --- |
| 1 | `comida-saudavel-1` | ovo na torrada |
| 2 | `comida-saudavel-1` | panqueca com morangos |
| 3 | `comida-saudavel-1` | gomos de tangerina |
| 4 | `comida-saudavel-3` | mamão com granola |
| 5 | `comida-saudavel-3` | panqueca com mirtilos |
| 6 | `comida-saudavel-4` | torre de panquecas com kiwi |
| 7 | `comida-saudavel-2` | mamão com linhaça (canto sem texto) |

⚠️ Com ~410px de largura, cada recorte terá ~150–200px reais: fica bom até ~110px na tela em telas Retina. A órbita vai usar círculos de 72–120px.

## Galeria de pratos

As 4 fotos de alimentos (todas de café da manhã), com legendas como "Café da manhã colorido", "Panqueca com frutas vermelhas", "Mamão com granola" e "Panquecas com kiwi e morango". **Quatro fotos é pouco para uma galeria horizontal com pin**: com mais fotos ela fica bem mais rica.

## Alice por seção

| Seção | Foto |
| --- | --- |
| Hero | `alice-almeida.jpeg` |
| Sobre | `alice-almeida-de-lado.jpeg` |
| CTA final | **falta uma terceira foto.** Provisório: `alice-almeida.jpeg` com outro enquadramento (rosto em close). Como está longe do hero, não fica em seção vizinha |

## Logo e favicon

- A logo é um JPEG dourado sobre branco, sem transparência e sem SVG. **Não vou redesenhá-la.**
- Favicon: recorte **só do monograma "AA" com os círculos** (área ≈ 298,200 → 726,652 px da logo), centralizado num quadrado:
  - `favicon.ico` 16/32/48 e `icon-192.png` / `icon-512.png`: monograma dourado sobre fundo creme da marca (em 16px os círculos finos somem, então nesses tamanhos uso só as letras "AA", ampliadas);
  - `apple-touch-icon.png` 180×180 e `icon-maskable-512.png`: monograma sobre a cor de fundo da marca, com margem de segurança de 20%;
  - sem `favicon.svg` (não há SVG original);
  - `site.webmanifest` e links com `?v=1`.
- Ferramenta: `sharp` como devDependency (necessário também para gerar WebP/AVIF responsivos das fotos). O `favicon.ico` será montado a partir dos PNGs.
- Pedir à cliente o **arquivo vetorial (SVG/PDF/AI) ou PNG transparente** da logo, para o header ficar nítido.

## Fotos para pedir à cliente

1. **Fotos dos pratos no tamanho original** (as atuais são prints de story, ~410px): fotos de cima, com luz natural, de preferência sem texto por cima.
2. **Mais variedade de refeições:** almoço, jantar, lanches, marmitas, pré-treino (hoje só há café da manhã).
3. **Alice sorrindo**, numa foto mais leve (hoje as duas são sérias, de editorial), para o CTA final.
4. **Alice no consultório** ou atendendo (presencial) e **Alice no notebook/celular** (consulta on-line).
5. **Logo em SVG ou PNG com fundo transparente.**
6. (Opcional) Alice com alimentos (segurando um prato, na feira, cozinhando).
