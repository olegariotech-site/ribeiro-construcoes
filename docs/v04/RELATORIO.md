# Ribeiro Construções V0.4 — Industrial Experience

**Parecer: GO técnico para revisão independente. Publicação e merge não autorizados nesta entrega.**

Data: 08/12/2026, horário de Brasília. Base verificada antes da implementação: main `c445d101bbf0ebbca7fd136d755b396306d08bcd`. Branch: `feat/ribeiro-v04-industrial-experience`.

## Resultado visual

A abertura passa do mosaico em caixa para um plano fotográfico dominante, com “BASES FORTES. GRANDES OBRAS.” em escala monumental, camadas em velocidades distintas e acesso imediato aos CTAs. O catálogo e a vitrine anteriores foram integrados: os oito departamentos passam a ser capítulos numerados, com alternância de fotografia/conteúdo e um capítulo navy full-bleed em Ferragens. As galerias ficam junto aos respectivos departamentos.

A história mantém todos os parágrafos factuais e o retrato existente. Em desktop com altura suficiente, a fotografia acompanha a linha do tempo; em tablet, celular e telas baixas, a história segue em fluxo normal. A conversão mantém a preparação do orçamento, os contatos e as ressalvas comerciais da V0.3.

A especificação visual é a direção consolidada fornecida pela OT nesta missão. Não foram produzidas novas fotografias, novos logos, métricas comerciais ou fontes externas. Os derivados são apenas versões comprimidas/redimensionadas dos ativos existentes.

## Comparação V0.3 / V0.4

| Aspecto | V0.3 | V0.4 |
| --- | --- | --- |
| Abertura | Texto e mosaico em caixa | Fotografia dominante, tipografia monumental e camadas |
| Departamentos | Grade convencional de oito cards | Oito composições editoriais alternadas, numeração e capítulo full-bleed |
| Galerias | Área duplicada abaixo do catálogo | Galerias integradas, trilhos horizontais nativos e ampliação em diálogo |
| História | Dois blocos e pequenos marcos | Retrato sticky responsivo e linha do tempo progressiva |
| Movimento | Hover | Scroll reveal, máscaras, parallax, progresso e realce da linha do tempo |
| Sem JavaScript | Formulário e botões sem tratamento de fallback | Conteúdo e details nativos, links de imagem e contato direto |
| Imagens | Originais grandes nas áreas de exibição | Originais preservados + derivados AVIF/WebP |

## Validação funcional

Playwright 1.65.2, em ambiente Linux local. O Edge conectado não alcançou `localhost:4173` (`ERR_CONNECTION_REFUSED`); a validação solicitada foi executada com os três motores locais.

| Navegador | 360 × 844 | 390 × 844 | 768 × 900 | 1366 × 900 | 1920 × 900 |
| --- | --- | --- | --- | --- | --- |
| Chromium 143.0.7499.4 | PASS | PASS | PASS | PASS | PASS |
| Firefox 159.0 | PASS | PASS | PASS | PASS | PASS |
| WebKit 27.2 | PASS | PASS | PASS | PASS | PASS |

**15/15 combinações aprovadas.** Em cada combinação: título e conteúdo, oito departamentos, 27 imagens de galeria, busca sem acentos/com variação de caixa/sem resultados, seleção dos oito departamentos no orçamento, prevenção de duplicatas, campo obrigatório, oito details e oito ciclos de ampliação/Escape/retorno do foco, painel estratégico, respostas HTTP e amostras de overflow durante a navegação.

Nenhum overflow horizontal da página, erro JavaScript ou resposta quebrada nos fluxos normais testados. A URL do WhatsApp foi interceptada e conferida com destino `5519995758798`, materiais, bairro e `noopener,noreferrer`. Nenhum aplicativo externo foi aberto e nenhuma mensagem foi enviada.

Outras **24 verificações aprovadas**, oito por motor: skip link; deslocamento real da camada de abertura; parallax das fotografias; progresso de rolagem; retrato sticky e capítulo atual; reduced motion; axe WCAG A/AA; conteúdo, galeria e contato sem JavaScript. Axe 4.14.1 não detectou violações nos estados analisados; isso não substitui uma avaliação humana completa.

## Evidência de movimento

- A camada da abertura mudou para `translateY(24,5–24,6 px)` após rolagem real.
- A fotografia do departamento mudou de deslocamento zero para aproximadamente `6,7–6,8 px` após novo movimento da página.
- O retrato permaneceu em `top: 120 px` durante a passagem testada da história nos três motores. O sticky termina naturalmente no limite da seção.
- Animações em execução registradas com keyframes de `clipPath`, `opacity` e `transform`; após a revelação, a máscara retorna a `none`.
- A falha deliberada no carregamento de `motion.js` não impediu o conteúdo nem a busca.
- Com reduced motion, transformações e transições são retiradas; zero animações ativas, rolagem normal e conteúdo disponível.
- Toque emulado: galeria abriu por tap e um swipe nativo deslocou seu trilho em 284 px. A página não passou a ter overflow.
- A gravação de navegação e as capturas desktop/mobile acompanham a entrega. Incluem abertura, galeria/ampliação, capítulo industrial, história e orçamento.

## Lighthouse mobile — medições efetivas

Lighthouse 13.7.0, Chromium 143, perfil mobile 412 × 823, DPR 1,75; rede simulada 150 ms / 1638,4 Kbps; CPU 4×. Servidor HTTP local sem gzip ou cache de produção. A V0.3 foi servida a partir do HTML exato da main e dos mesmos originais, não de um relatório histórico de produção.

| Métrica | V0.3 local | V0.4 final local | Meta OT |
| --- | ---: | ---: | ---: |
| Desempenho | 75 | **98** | ≥ 95 |
| Acessibilidade | 100 | **100** | ≥ 95 |
| Boas práticas | 100 | **100** | ≥ 95 |
| LCP | 8,55 s | **2,25 s** | ≤ 2,50 s |
| CLS | 0 | **0** | ≤ 0,05 |
| TBT | 18 ms | **68 ms** | Informativo |

A primeira V0.4, ainda usando originais grandes na exibição, mediu 78 de desempenho e LCP 5,70 s. A causa foi investigada no relatório de rede/imagens; os derivados reduziram a fachada mobile de 437.990 para 72.205 bytes, mantendo os originais. Uma medição intermediária marcou 99 / LCP 2,18 s; a tabela usa a medição final após a padronização dos ícones, sem selecionar o melhor resultado.

As metas foram atingidas neste ambiente. Latência real, cache do GitHub Pages, redes móveis e aparelhos físicos devem ser conferidos depois de eventual publicação autorizada.

## Preservação e arquivos

- **29/29 fotografias/ilustrações originais e 4/4 ativos de identidade idênticos por SHA-256.**
- Oito departamentos, todos os fatos da história, data da nota Google, telefone, endereço, Instagram, Maps, Perfil Google, horários e ressalvas preservados.
- `noindex,nofollow`, demonstração não oficial, avisos IA e ausência de Analytics/GTM/Meta Pixel mantidos.
- Sem dependências de execução, bibliotecas de animação, WebGL, novas marcas, preços ou estoque.
- 34 derivados em `assets/images/optimized/`; originais nunca sobrescritos.

| Arquivo/grupo | Alteração |
| --- | --- |
| `index.html` | Reorganização semântica da V0.3, nova abertura, departamentos integrados, fallback e diálogo de imagens |
| `assets/css/industrial.css` | Design system, composições, responsividade e regras de movimento reduzido |
| `assets/js/commerce.js` | Lógica existente preservada e ampliada com status da busca e lightbox |
| `assets/js/motion.js` | Camada independente de movimento progressivo |
| `assets/images/optimized/*` | 34 derivados dos ativos existentes |
| `README.md` e `assets/images/README.md` | Estado da versão, execução e procedência dos ativos |
| `docs/v04/*` | Relatório, dados de validação, hashes e roteiro reproduzível |

Os hashes dos arquivos de execução testados estão em `candidate-files.json`. Resultados detalhados: `validation.json`, `lighthouse-summary.json`, `motion-check.json`, `touch.json` e `preserved-assets.json`.

## Inspeção visual

Capturas inspecionadas nas dimensões nativas de desktop e mobile. Conferidos: cópia e quebras do título; escala tipográfica; contraste navy/laranja/canvas; posição e crop das imagens; largura dos containers e alternância; CTAs e formulário; legibilidade dos avisos; ausência de glyphs coloridos nos ícones; navegação e galerias no celular.

A escala do H1 em 360 px, a posição do aviso da fachada, os nomes acessíveis e os ícones externos foram ajustados após a inspeção. A abertura mobile usa composição vertical e o sticky cede ao fluxo normal em telas menores — adaptações intencionais da mesma direção. Não houve desvio material identificado em relação à especificação escrita da OT.

## Limites e próxima decisão

**GO técnico para revisão independente.** A homologação física em Android/iOS e a aprovação estética/comercial pela direção permanecem necessárias. Nenhum teste substitui a confirmação dos horários, imagens, contatos e história pelos responsáveis.

**Merge/publicação: pendentes de autorização expressa.** A main e o GitHub Pages foram preservados na V0.3. Rollback de referência: `c445d101bbf0ebbca7fd136d755b396306d08bcd`.

## Reproduzir a matriz

Ferramentas de QA separadas do site, com Node.js 22 ou superior:

```sh
npm install --prefix /tmp/ribeiro-qa playwright@1.65.2 @axe-core/playwright@4.14.1
/tmp/ribeiro-qa/node_modules/.bin/playwright install --with-deps chromium firefox webkit
NODE_PATH=/tmp/ribeiro-qa/node_modules node docs/v04/verify.cjs
```

`QA_OUTPUT` altera o destino dos resultados (padrão `/tmp/ribeiro-v04-evidence`). `CHROMIUM_PATH` permite selecionar um Chromium instalado; a execução desta entrega usou o Chrome Headless Shell oficial 143.0.7499.4. O script inicia e encerra seu próprio servidor local. Não aciona WhatsApp real; todas as saídas são interceptadas.
