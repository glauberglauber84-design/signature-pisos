---
titulo: "Título do artigo (vira o H1)"
tituloSeo: "Título para o Google, até 60 caracteres"
descricao: "Resumo do artigo para o Google, até 155 caracteres."
data: 2026-01-01
# atualizado: 2026-01-15
# servico: porcelanato-liquido
# imagem: /img/blog/nome-da-imagem.webp
# imagemAlt: "Descrição da imagem"
rascunho: true
---

Como usar: copie este arquivo, dê um nome sem "_" no começo (o nome vira o
endereço, ex.: como-limpar-porcelanato-liquido.md), preencha os campos acima e
troque rascunho para false.

Agendamento: com rascunho false, o artigo só entra no site quando chegar a data
do campo "data" (horário de São Paulo). Data futura = artigo agendado, e as fotos
dele também ficam de fora até o dia. Cada artigo deve linkar somente artigos de
data anterior. A publicação diária é feita por .github/workflows/publicar-blog.yml.

Capa: além de nome-capa.webp (1200x900), crie nome-capa-640.webp e nome-capa-og.jpg
(1200x630). O script scripts/optimize-blog-images.mjs gera os três.

Não use "# Título" no texto: o H1 já vem do campo titulo. Comece as seções com "##".

Slugs de serviço: instalacao-piso-vinilico, instalacao-piso-laminado,
raspagem-restauracao-piso-madeira, porcelanato-liquido, cimento-queimado,
granito-liquido, efeito-marmore-parede, azulejista.
