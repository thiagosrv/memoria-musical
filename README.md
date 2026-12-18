# Memória Musical

Portal de rock em Next.js com TypeScript, Markdown e GSAP. As fontes são locais. O logotipo e as imagens ilustrativas vieram do material do Stitch. Os sete artigos e o número da edição formam um acervo demonstrativo. Revise os textos, as datas, os créditos e os direitos das imagens antes de publicar.

## Desenvolvimento

Use Node.js 22 ou superior. Instale com `npm ci` e rode `npm run dev`. Acesse http://localhost:3000. Reinicie o servidor se um arquivo novo não aparecer.

Para conferir a versão de produção, execute na sequência `npm run build`, `npm run check`, `python3 scripts/verificar.py` e `npm start`. A verificação local cobre o sitemap, as referências cadastradas, os links internos, as âncoras, os endereços canônicos e a marcação estruturada. A revisão factual dos artigos continua sendo editorial.

## Rádio

O cabeçalho no layout raiz mantém a transmissão durante a navegação com Next Link. O player em `public/radio.html` adapta o [widget do Online Radio Box](https://onlineradiobox.com/widgets/?cs=br.rockfm) em um iframe isolado. O script externo é carregado no primeiro clique e o volume inicial é 70%. A disponibilidade da faixa, a reprodução regional e o suporte ao volume dependem do serviço e do navegador. O controle de pausa retorna à transmissão ao vivo ao retomar. O disco animado continua independente.

A emissora e o agregador recebem requisições do navegador depois da ativação. O portal não hospeda nem retransmite o áudio. Confira os [termos do player](https://onlineradiobox.com/terms) e as licenças aplicáveis antes da abertura ao público, especialmente se houver monetização.

## Acervo e referências

Crie um arquivo em `content/` com letras minúsculas sem acentos, algarismos e hífens. O nome gera o endereço permanente da matéria. Preserve esse nome após a publicação para manter os links recebidos.

```md
---
title: "Título original"
category: Discografia
summary: "Resumo específico do artigo."
date: 2025-01-03
year: 1971
event: "O acontecimento que entra na linha do tempo"
topics: [Led Zeppelin, Estúdio]
sources: [zeppelin]
image: estudio
---
Texto em Markdown.
```

- Use Notícias, Curiosidades ou Discografia. A chave opcional `track` dá um rótulo à matéria e a coloca na seção vermelha de raridades.
- `date` é a data de publicação. `year` e `event` identificam o marco histórico em `/acervo`. O arquivo de imagem correspondente fica em `public/images/` com extensão WebP.
- Registre referências em `config/fontes.json` com identificador único, nome e URL HTTPS. Liste em `sources` apenas referências pertinentes. O cadastro não concede autorização para copiar textos, fotos ou capas.
- Mantenha a grafia dos nomes em `topics` consistente. As sugestões de leitura usam assuntos em comum e proximidade histórica. O conteúdo também pode indicar outra matéria por meio de links Markdown como `[texto descritivo](/artigos/nevermind)`.
- A linha do tempo, a busca, o RSS e o sitemap são gerados a partir do acervo. Use a URL de cada artigo para citações e o formato `/acervo#nevermind` para apontar a um marco específico.

## GitHub e Vercel

Importe esta pasta como raiz de um projeto Next.js. Defina `SITE_URL` na produção com a origem HTTPS definitiva. Na ausência dessa variável, o projeto usa `VERCEL_PROJECT_PRODUCTION_URL` se disponível. O ambiente local sem domínio, as prévias da Vercel e ambientes com `NO_INDEX=1` ficam fora da indexação. Não envie o arquivo local de prévia à Vercel.

O workflow de validação roda em pushes e pull requests. O fluxo de publicação é opcional. Para ativá-lo, defina a variável de repositório `PUBLICAR_APROVADOS=true` e permita que o GitHub Actions grave na branch padrão de acordo com as regras do repositório. Para retirar uma matéria da fila, mova o arquivo para fora de `aprovados/` antes da execução. Não armazene rascunhos confidenciais em repositórios públicos.

O workflow verifica `aprovados/` às 12h17 UTC, normalmente 9h17 em Brasília, e permite execução manual. Move apenas arquivos Markdown com data de hoje ou anterior para `content/`. Só grava o commit após as verificações. A integração da Vercel com o GitHub precisa estar configurada para publicar esse commit. O workflow não coleta sites, não gera artigos por IA e não envia pedidos de links.

## Após a publicação

Verifique o domínio no Google Search Console e envie `/sitemap.xml`. Acompanhe indexação, buscas, cliques e domínios que citam os textos. Priorize referências originais, entrevistas e guias de escuta úteis a outros sites. DA e DR são estimativas externas, sem aumento garantido pelo código ou pela frequência de publicação.

## Guia de bandas

O catálogo inicial reúne 40 bandas brasileiras e 160 internacionais em `data/bands.json`. O Next.js gera o índice em `/bandas`, cada perfil em `/bandas/[slug]` e as entradas do sitemap no build. O filtro do índice também pesquisa os integrantes selecionados. O menu do cabeçalho pesquisa os nomes das bandas. A lista de perfis é independente das matérias distribuídas pelo RSS.

Para acrescentar uma banda, siga o formato de um registro existente, mantenha o slug único e use a grafia do campo `name` nos tópicos das matérias relacionadas. Forneça o local de origem, o ano de formação, o gênero, o texto histórico, alguns integrantes, uma faixa comentada e a fonte do catálogo. Coloque os lançamentos selecionados em ordem cronológica, com `edition` quando for preciso distinguir versões. Ao ampliar o recorte além de 2025, atualize o perfil, os critérios editoriais e o teste em `scripts/verificar.py`.

Os títulos e as datas dos discos foram compilados a partir dos verbetes dos colaboradores da Wikipédia vinculados em cada perfil. Os textos de apresentação e as notas de escuta foram escritos para este portal. Confira os dados com fontes primárias antes de uma publicação definitiva.
