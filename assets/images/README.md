# Imagens — Ribeiro Construções

## Originais preservados

- `01` a `28`: os 28 arquivos numerados da V0.3, sem alteração de bytes.
- `bianca-nativo-ribeiro.webp`: retrato institucional ilustrativo recriado digitalmente, sem alteração.
- `logo-ribeiro-construcoes.webp`, arquivo mestre PNG e dois favicons: identidade original preservada.
- `01` a `10`: composições geradas com IA; não representam estoque, marcas ou condições reais sem confirmação.
- `11` a `28`: fotografias de referência com tratamento de imagem.
- A fachada, o retrato e as imagens ilustrativas exigem homologação. As ressalvas permanecem na interface.

## V0.4 — exibição otimizada

`optimized/` contém derivados das mesmas imagens, com proporções preservadas e sem elementos novos:

- 29 versões WebP (até 768 px de largura e 1152 px de altura).
- Uma versão WebP maior da fachada e duas versões AVIF responsivas, com fallback WebP.
- Duas versões pequenas do logotipo (96 e 192 px).

As miniaturas e fotografias de seção usam os derivados; a ampliação continua apontando para os originais. Apenas a fachada de abertura usa `loading="eager"` e prioridade alta. As demais fotografias usam lazy loading e dimensões explícitas.

Os SHA-256 dos 33 ativos originais estão em `docs/v04/preserved-assets.json`. Não há substituição ou remoção dos originais.
