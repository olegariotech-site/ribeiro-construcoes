# Ribeiro Construções

Site institucional e catálogo digital demonstrativo da Ribeiro Construções, Valinhos/SP, desenvolvido pela **OLEGARIO TECH**.

## V0.4 — Industrial Experience

Evolução da V0.3, base `c445d101bbf0ebbca7fd136d755b396306d08bcd`. Implementação na branch `feat/ribeiro-v04-industrial-experience`, aguardando revisão independente e autorização de integração/publicação.

- Abertura fotográfica, tipografia monumental e parallax em camadas, sem introdução bloqueante.
- Oito departamentos com composição editorial alternada, busca, galerias expansíveis e trilhos horizontais nativos.
- Ampliação em diálogo acessível, teclas direcionais, Escape e retorno do foco; links originais preservados como fallback.
- História integral de Bianca e Nativo com retrato sticky em desktop e marcos de 2011, 2021 e 2025.
- Orçamento e contatos existentes preservados; o WhatsApp depende de ação do visitante.
- CSS, IntersectionObserver, requestAnimationFrame e Web Animations API; sem dependências externas no site.
- Conteúdo visível por padrão, reduced motion e alternativa de contato sem JavaScript.
- Os 29 originais fotográficos/ilustrativos e quatro ativos de identidade continuam idênticos à V0.3. Derivados de exibição em `assets/images/optimized/` reduzem o download.
- `noindex,nofollow`; sem Analytics, GTM, Meta Pixel ou armazenamento de dados.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Conteúdo semântico e composição, preservados a partir da V0.3 |
| `assets/css/industrial.css` | Tokens, composição responsiva, galeria e reduced motion |
| `assets/js/commerce.js` | Busca, orçamento, painel estratégico e ampliação |
| `assets/js/motion.js` | Revelação progressiva, máscaras, parallax, linha do tempo e progresso |
| `assets/images/` | Originais preservados, logotipo e favicons |
| `assets/images/optimized/` | Derivados WebP/AVIF; não alteram o conteúdo das fotografias |
| `docs/v04/` | Parecer, medições e evidências de validação |

Servir localmente com `python3 -m http.server 4173` e abrir `http://localhost:4173/`.

[Relatório V0.4 e comparação com a V0.3](docs/v04/RELATORIO.md).

## Homologação comercial

Confirmar história, endereço, telefone, autorização das imagens e horários com Bianca e Nativo. As divergências de horários entre Instagram e Perfil Google permanecem explicitadas no painel estratégico. Fotos ilustrativas geradas por IA não certificam estoque, marcas ou condições atuais. Não há preços ou disponibilidade inventados.

O GitHub Pages existente permanece na V0.3 até autorização expressa da direção. A V0.4 não faz merge ou publicação automática. O commit base e os originais permitem rollback.
