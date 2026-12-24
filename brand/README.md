# Identidade visual do polar

O polar mostra dados oficiais sobre quem governa e quem faz as leis no Brasil, para qualquer pessoa, de graça e sem lado. A identidade parte de uma ideia: **você acima da Câmara**. O círculo da logo é quem vota. As fileiras embaixo são as cadeiras dos deputados e formam a cúpula da Câmara, a que fica aberta para cima no prédio do Congresso.

O desenho é papel e tinta: fundo claro e quente, texto quase preto, cantos retos e linhas finas. A cor aparece quando carrega um dado, e o acento de quadrinhos aparece quando algo merece destaque.

Os valores deste guia estão no código: cores e medidas em [`_tokens.scss`](../src/web/src/styles/_tokens.scss), peças comuns em [`_mixins.scss`](../src/web/src/styles/_mixins.scss) e o acento de quadrinhos em [`_comic.scss`](../src/web/src/styles/_comic.scss).

## Logo

| Arquivo | Uso |
|---|---|
| `logo/polar-logo.svg` | símbolo e nome, sempre que couber |
| `logo/polar-mark.svg` | só o símbolo, onde o nome não cabe ou já está escrito |
| `logo/polar-mark-small.svg` | símbolo redesenhado para larguras de 16 a 23 px |
| `logo/*-light.svg` | as mesmas peças para fundo escuro |
| `logo/app-icon-1024.png` | ícone em alta para lojas e outros usos |
| `readme-banner.svg`, `readme-banner-inverted.svg` | faixa com a logo |

Regras de uso:

- Largura mínima de 94 px para a logo com o nome, 24 px para o símbolo e 16 px para o símbolo pequeno.
- Espaço livre em toda a volta: pelo menos o raio do círculo.
- Uma cor só: `#121110` sobre fundo claro ou amarelo, `#FAFAF9` sobre fundo escuro.
- Não gire, não vire de cabeça para baixo, não separe o círculo das cadeiras e não ponha sombra nem contorno.
- Nunca use cor de partido nem o verde e o azul da Câmara. O polar não é um órgão oficial.

### Onde a logo aparece no site

| Lugar | Arquivo |
|---|---|
| Cabeçalho | `src/web/src/components/Logo/Logo.tsx`: logo completa. Nas páginas com seções, o celular mostra só o símbolo, ao lado do nome da seção |
| Aba do navegador | `src/web/src/app/icon.svg` e `favicon.ico` |
| Tela de início do iPhone e do iPad | `src/web/src/app/apple-icon.png` |
| Site instalado no Android e no computador | `src/web/public/icons/` e `src/web/src/app/manifest.ts` |
| Prévia de link do site | `src/web/src/app/opengraph-image.png` |
| Prévia de link de deputado, governante e marco | `src/web/src/components/ShareImageFooter/ShareImageFooter.tsx` |

O desenho está copiado em cada um desses arquivos. Se ele mudar em `brand/logo/`, todos precisam mudar juntos.

## Voz

- Frase curta, voz ativa, uma ideia por vez, para quem nunca acompanhou política.
- Palavra comum. Um termo oficial necessário vira um link para o dicionário (`GlossaryText`).
- Maiúscula só na primeira palavra de títulos e botões. Tudo em maiúsculas, só em rótulos curtos.
- Quando um dado falta, o texto diz que falta. Não há zero no lugar.
- Números no formato do Brasil: `R$ 17.562,80`, `64,4%`, `28/10/2026`.

## Neutralidade

Estas regras valem mais que qualquer escolha de estilo.

- Nada de nota, ranking editorial ou adjetivo sobre políticos.
- Todo número traz a fonte com link e a data da coleta.
- Partidos aparecem com o mesmo tamanho e o mesmo tratamento. Sim e Não também.
- Exemplos usam nomes inventados e avisam que os dados são inventados.

## Cores

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--color-bg` | `#F3F2EF` | `#100F0E` | página |
| `--color-panel` | `#FAF9F7` | `#171614` | cartões e campos |
| `--color-panel-2` | `#ECEAE6` | `#1F1D1B` | ao passar o mouse e trilhos de barras |
| `--color-fg` | `#121110` | `#FAFAF9` | texto principal |
| `--color-fg-2` | `#3A3836` | `#D6D4CF` | texto de apoio |
| `--color-fg-3` | `#5C5956` | `#A6A39C` | fontes e datas |
| `--color-sticker` | `#F5CD52` | `#F5CD52` | amarelo da marca, sempre como fundo |
| `--color-caution` | `#995700` | `#F2B04B` | avisos que não são votos |

- **Votos:** as cores `--vote-*` só valem para votos e resultados, sempre com a palavra e o ícone (`VoteBadge`). Verde não quer dizer "bom" e vermelho não quer dizer "erro".
- **Partidos:** a cor oficial de cada partido está em [`partyColors.ts`](../src/db/src/partyColors.ts), com a origem. Cadeiras, mapas e gráficos usam a cor exata. Atrás da sigla, a cor muda o mínimo para o texto chegar a 4,5:1. Hoje isso só acontece com PCdoB (2%) e CIDADANIA (3%).
- **Linhas:** `--color-line` entre itens, `--color-line-2` em volta de cartões e `--color-line-3` em botões e campos.
- Os dois temas têm o mesmo peso. Uma mudança em um precisa ser conferida no outro.

## Tipografia

Uma família só: Atkinson Hyperlegible Next, feita para quem enxerga pouco.

- `--text-title` abre a página, `--text-name` nomeia pessoas e propostas, `--text-body` é o texto, `--text-label` serve a controles e `--text-micro` (14 px) a fontes e datas.
- Peso 700 para nomes, números e rótulos, 600 para títulos de página e 400 para texto.
- Números em coluna usam `font-variant-numeric: tabular-nums`.
- Menores que 14 px, só os rótulos dentro de gráficos, o mostrador de anos, a marca da era atual na trilha do computador e o menu de baixo em celulares com menos de 400 px, que usa 12 px para as seis palavras não se tocarem.

## Forma

- Canto reto em tudo. `--radius-pill` é só para o que é redondo por natureza. A exceção é o marca-texto dos valores (`AmountMark`), que imita uma caneta.
- Espaços só de `--space-1` a `--space-8`.
- Sombra suave só no cabeçalho e no menu de baixo do celular. O resto usa a sombra dura do acento de quadrinhos ou nenhuma.
- **Acento de quadrinhos:** contorno de 3 px, sombra dura de 7 px e pontos de impressão. No máximo um bloco por área da tela. As páginas de erro (`MessagePage`) e as imagens de compartilhamento usam o mesmo painel.
- **Ícones:** conjunto lucide, traço de 2 px, na cor do texto ao lado e sempre junto de uma palavra. Cada tema tem o seu ícone (`SectionIcon`).
- **Movimento:** de 120 a 480 ms, só em transform, opacidade e cor. Com `prefers-reduced-motion`, nada se desloca.

## Acessibilidade

A meta é WCAG 2.2 AA.

- Contraste mínimo de 4,5:1 para texto e 3:1 para contornos de controles e marcas de gráfico.
- Alvo de toque de 44 px.
- Foco sempre visível, com 2 px de contorno.
- Todo gráfico tem os mesmos números em texto ou tabela.
- Nada depende só de cor, de passar o mouse ou de arrastar.