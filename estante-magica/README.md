# Estante Mágica

App de leitura da Laura (1.º ano) e do Simão (4.º ano). Site estático, sem compilação, escrito para funcionar também em iOS 12.

- `livros/laura.js`, `livros/simao1.js`, `livros/simao2.js`: os livros. Para juntar um, copiar o formato de outro (`c` = cenário e figuras; `k` = `piada`, `vf` ou `palpite`; `e` = escolhas).
- `resumos.js`: ideias que um bom resumo de cada livro deve ter, e a avaliação. Um livro novo do Simão deve ter aqui uma entrada (sem ela, a avaliação é automática e mais geral).
- `cenarios.js`: cenários em SVG. `base.js`: voz, sons, sílabas, base de dados. `importar.js`: EPUB, PDF, TXT, Gutenberg e Wikisource. `app.js`: ecrãs.
- `vercel.json`: reencaminha `/net/...` para o Projeto Gutenberg (que não aceita pedidos diretos do navegador).
- Figuras novas: `python3 fontes/imagens.py <assets do npm @lobehub/fluent-emoji-3d>`, e juntar o ficheiro à lista de `sw.js`.
- Ao mudar qualquer ficheiro, aumentar `V` em `sw.js`.
- Ligações diretas: `?leitor=laura`, `?leitor=simao`, `&livro=tome&p=3`.

Licenças: figuras Fluent Emoji (Microsoft, MIT); letras Andika e Baloo 2 (OFL); JSZip (MIT); pdf.js (Apache 2.0).
