/* Livros da Laura (1.º ano). Textos originais, frases curtas.
   c: 'cenário | figura x y tamanho [b=salta f=flutua r=abana e=virada]' (x, y e tamanho em % da imagem) */
(window.LIVROS = window.LIVROS || []).push(
{
  id: 'fofo', para: 'laura', nivel: 1, titulo: 'O Fofo fugiu!', autor: 'Estante Mágica', tema: 'Squishies', cor: '#ff8fb8',
  capa: 'quarto|🥟 50 62 46 b|💨 20 70 18', premio: '🥟',
  paginas: [
    { c: 'quarto|👧 32 55 34|🥟 66 66 26 b', t: 'A Pipa tem um boneco mole.\nÉ o Fofo.' },
    { c: 'arco|🥟 50 55 50 b', t: 'O Fofo é fofo.\nA Pipa aperta. Puf!' },
    { c: 'quarto|🥟 74 70 24 b|💨 52 74 16|👧 18 58 28', t: 'O Fofo salta.\nPuf, puf, puf!\nO Fofo fugiu!' },
    { c: 'quarto|👧 30 58 32|🛏️ 72 66 38', t: 'Está na cama?\nNão está.' },
    { c: 'cozinha|👧 26 58 32|🍲 70 62 30', t: 'Está na panela?\nNão está.' },
    { c: 'campo|🐶 60 64 36 r|👧 20 60 28|🦴 84 82 14', t: 'O cão viu o Fofo?\nO cão diz: ão, ão!' },
    { c: 'campo|🐶 24 66 28|🐾 48 82 10|🐾 62 80 10|🐾 76 78 10', t: 'O cão segue uma pista.\nA Pipa vai com ele.' },
    { c: 'campo|🌳 68 45 52|🥟 68 76 20 b|👧 22 62 28', t: 'Olha! Ali!\nO Fofo está ao pé da árvore.' },
    { c: 'campo|👧 34 56 36|🥟 60 66 24 b|🐶 84 72 24|💖 48 22 16 f', t: 'A Pipa procurou, procurou\ne não parou.\nQue bom, Fofo!' }
  ],
  perguntas: [
    { p: 'Como se chama o boneco mole?', o: ['Fofo', 'Pato', 'Dino'], pag: 1 },
    { p: 'Quem ajudou a Pipa?', o: ['🐶 O cão', '🐱 O gato', '🐟 O peixe'], pag: 7 },
    { p: 'Onde estava o Fofo?', o: ['🌳 Ao pé da árvore', '🛏️ Na cama', '🍲 Na panela'], pag: 8 }
  ]
},
{
  id: 'dente', para: 'laura', nivel: 1, titulo: 'O dente da Mia', autor: 'Estante Mágica', tema: 'Crescer', cor: '#ffb347',
  capa: 'quarto|🐱 45 60 52 r|🦷 80 42 18 f', premio: '🦷',
  paginas: [
    { c: 'quarto|🐱 50 58 52', t: 'A Mia é uma gata.\nA Mia tem um dente a abanar.' },
    { c: 'arco|🦷 50 55 40 r', t: 'O dente abana.\nPara cá e para lá.' },
    { c: 'cozinha|🙀 34 60 38|🍎 72 68 22', t: 'A Mia tem medo.\n— E se dói?' },
    { c: 'campo|🐱 28 66 30|🐰 68 62 34', t: 'O coelho diz:\n— O meu dente já caiu.\nEu tive calma.' },
    { c: 'campo|🐱 30 66 32|🐊 72 64 38', t: 'O crocodilo diz:\n— A mim já caíram muitos!' },
    { c: 'cozinha|🐱 36 60 40|🍎 68 60 22 b', t: 'A Mia respira fundo.\nA Mia morde a maçã.' },
    { c: 'arco|🦷 50 50 32 b|✨ 24 30 16 f|✨ 78 32 16 f', t: 'Toc!\nO dente caiu!' },
    { c: 'noite|🐱 40 66 40|🦷 74 76 13', t: 'De noite, a Mia põe o dente\nna almofada.' },
    { c: 'quarto|😺 44 58 46 b|🪙 78 66 18 f', t: 'De manhã há uma moeda!\nE há um dente novo a nascer.' }
  ],
  perguntas: [
    { p: 'O que é a Mia?', o: ['🐱 Uma gata', '🐮 Uma vaca', '🐸 Uma rã'], pag: 1 },
    { p: 'O que mordeu a Mia?', o: ['🍎 Uma maçã', '🍌 Uma banana', '🍕 Uma piza'], pag: 6 },
    { p: 'O que fez a Mia quando teve medo?', o: ['Respirou fundo', 'Fugiu para a rua', 'Foi dormir'], pag: 6 }
  ]
},
{
  id: 'dino', para: 'laura', nivel: 1, titulo: 'O Dino vai à escola', autor: 'Estante Mágica', tema: 'Dinossauros', cor: '#6fcf7c',
  capa: 'escola|🦕 44 58 56|🎒 80 74 20 b', premio: '🦕',
  paginas: [
    { c: 'campo|🦕 48 56 56|🎒 82 76 20', t: 'O Dino tem uma mala nova.\nHoje vai à escola.' },
    { c: 'escola|🦕 34 60 48|🏫 80 52 36', t: 'O Dino é muito, muito alto.\nA porta é baixa. Ui!' },
    { c: 'escola|👩‍🏫 24 56 34|🦕 68 60 46', t: 'A professora abre a janela.\n— Bom dia, Dino!' },
    { c: 'escola|🦕 34 58 44|✏️ 74 60 24 r', t: 'O Dino pega no lápis.\nO lápis é pequeno.\nA pata é grande.' },
    { c: 'papel|🦖 24 74 24|〰️ 62 46 40', t: 'O Dino faz um D.\nO D sai torto.' },
    { c: 'escola|🦕 36 60 44|🐭 76 74 20', t: '— Não sei fazer! — diz o Dino.\n— Ainda não sabes — diz a rata.' },
    { c: 'papel|✏️ 76 50 24 r|🦕 22 70 28', t: 'O Dino faz outro D.\nE outro. E outro.' },
    { c: 'arco|🦕 50 60 50 b|⭐ 22 26 16 f|⭐ 80 26 16 f', t: 'Olha! Um D direito!\nO Dino treinou muito.' },
    { c: 'campo|🦕 34 58 44|🐭 64 78 16|🌈 74 30 40', t: 'O Dino vai para casa.\nAmanhã faz um I.' }
  ],
  perguntas: [
    { p: 'Aonde vai o Dino?', o: ['🏫 À escola', '🏖️ À praia', '🎪 Ao circo'], pag: 1 },
    { p: 'Que letra fez o Dino?', o: ['D', 'M', 'O'], pag: 5 },
    { p: 'Como conseguiu o D direito?', o: ['Treinou muito', 'Pediu à rata para o fazer', 'Foi para casa'], pag: 8 }
  ]
},
{
  id: 'luna', para: 'laura', nivel: 2, titulo: 'A Luna ainda não voa', autor: 'Estante Mágica', tema: 'Unicórnios', cor: '#b388ff',
  capa: 'ceu|🦄 48 58 54 f|🌈 74 26 40|⭐ 16 24 14 f', premio: '🦄',
  paginas: [
    { c: 'ceu|🦄 48 62 50|☁️ 18 24 26 f', t: 'A Luna é um unicórnio pequeno.\nA Luna quer voar até ao arco-íris.' },
    { c: 'campo|🦄 40 60 44 b|💨 76 76 18', t: 'A Luna corre e salta.\nPum! Cai na relva.' },
    { c: 'campo|🦄 32 64 40|🦉 74 44 32', t: '— Eu não consigo voar! — diz a Luna.\n— Ainda não — diz a coruja.' },
    { c: 'campo|🦉 26 46 32 f|🦄 68 64 40', t: 'A coruja mostra como se faz:\nprimeiro olhar, depois correr, depois abrir as asas.' },
    { c: 'campo|🦄 46 54 42 f|🍃 78 40 16 f', t: 'A Luna tenta outra vez.\nVoa um bocadinho e cai.\nFoi mais longe do que ontem!' },
    { c: 'floresta|🦄 34 64 38|🐿️ 72 70 26|🐰 88 78 18', t: 'Os amigos ajudam.\nFazem um monte de folhas,\nbem fofo, para a Luna cair.' },
    { c: 'ceu|🦄 44 50 42 f|☁️ 76 76 30|☁️ 18 80 28', t: 'Um dia, dois dias, três dias.\nA Luna treina, treina, treina.' },
    { c: 'ceu|🌈 56 44 78|🦄 38 40 36 f|✨ 80 22 14 f', t: 'E então... a Luna sobe!\nPassa a árvore, passa a nuvem\ne toca no arco-íris.' },
    { c: 'noite|🦄 34 66 36|🦉 70 60 26|⭐ 50 20 14 f', t: '— Agora quero ir à Lua! — diz a Luna.\nA coruja ri-se:\n— Ainda não. Mas vamos treinar!' }
  ],
  perguntas: [
    { p: 'Aonde queria voar a Luna?', o: ['🌈 Ao arco-íris', '🏠 A casa', '🌊 Ao mar'], pag: 1 },
    { p: 'Quem ajudou primeiro a Luna?', o: ['🦉 A coruja', '🐶 O cão', '🐟 O peixe'], pag: 3 },
    { p: 'Para que serviam as folhas?', o: ['Para a Luna cair no fofo', 'Para comer', 'Para fazer um chapéu'], pag: 6 }
  ]
},
{
  id: 'lia', para: 'laura', nivel: 2, titulo: 'A Lia e o mar limpo', autor: 'Estante Mágica', tema: 'Sereias', cor: '#4cc9f0',
  capa: 'fundo|🧜‍♀️ 46 54 54 f|🐠 82 70 20 f|🐙 16 78 22', premio: '🧜‍♀️',
  paginas: [
    { c: 'fundo|🧜‍♀️ 44 56 50 f|🐠 80 36 18 f', t: 'A Lia é uma sereia.\nEla mora no fundo do mar, ao pé de um coral cor-de-rosa.' },
    { c: 'fundo|🐢 48 60 44 r|🛍️ 74 42 20', t: 'Um dia, a Lia viu uma tartaruga triste.\nTinha um saco preso na pata.' },
    { c: 'fundo|🧜‍♀️ 34 56 42|🐢 72 68 32', t: 'A Lia puxou devagar, devagarinho.\nO saco saiu!\n— Obrigada! — disse a tartaruga.' },
    { c: 'fundo|🥤 20 78 18|🛍️ 44 80 20|🧦 66 82 16|🥫 86 78 16|🐟 52 34 22 f', t: 'A Lia olhou em volta.\nHavia lixo no mar:\num copo, uma lata e até uma meia!' },
    { c: 'fundo|🧜‍♀️ 28 56 38|🐙 62 64 32|🦀 86 80 20', t: '— É muito lixo para mim — disse a Lia.\n— Mas não para todos nós! — disse o polvo.' },
    { c: 'fundo|🐙 44 58 48 r|🥤 14 42 14 f|🥫 78 42 14 f|🛍️ 84 74 16 f', t: 'O polvo tem oito braços.\nApanhou oito coisas de uma vez!' },
    { c: 'praia|🧒 30 60 34|👧 52 62 32|🗑️ 80 68 26', t: 'Na praia, dois meninos viram tudo.\nPegaram num balde e ajudaram também.' },
    { c: 'fundo|🐠 24 34 20 f|🐡 74 30 20 f|🐢 34 72 28|🧜‍♀️ 62 60 38 f|🐬 86 60 22 f', t: 'O mar ficou limpo e azul.\nTodos juntos conseguiram.' },
    { c: 'fundo|🐙 26 70 30 b|🦀 50 80 20 b|🐬 74 50 34 f|🎵 46 28 14 f', t: 'À noite houve festa.\nE sabes quem dançou melhor?\nO polvo, com oito sapatos!' }
  ],
  perguntas: [
    { p: 'O que tinha a tartaruga na pata?', o: ['🛍️ Um saco', '🧦 Uma meia', '🌸 Uma flor'], pag: 2 },
    { p: 'Quantos braços tem o polvo?', o: ['8', '2', '5'], pag: 6 },
    { p: 'Como ficou o mar limpo?', o: ['Todos ajudaram', 'Choveu muito', 'O lixo fugiu sozinho'], pag: 8 }
  ]
},
{
  id: 'banda', para: 'laura', nivel: 2, titulo: 'A banda dos bichos', autor: 'Estante Mágica', tema: 'Música', cor: '#ff5fa2',
  capa: 'palco|🐸 28 62 32 b|🐱 54 58 36 b|🐻 80 62 32 b|🎵 50 20 14 f', premio: '🎤',
  paginas: [
    { c: 'floresta|🐱 34 62 40|🎸 68 66 32 r', t: 'A gata Tita toca guitarra.\nEla quer fazer uma banda.' },
    { c: 'floresta|🐻 34 60 42|🥁 70 70 32 b', t: 'O urso toca tambor.\nBum, bum, bum!\n— Entras na banda? — Sim!' },
    { c: 'floresta|🐰 30 62 36|🎹 68 68 38', t: 'A coelha toca piano com as patas\ne também com as orelhas.\n— Entras na banda? — Sim!' },
    { c: 'floresta|🐱 22 66 28|🐸 66 66 36|🌿 88 78 18', t: 'Falta alguém para cantar.\nO sapo Beto canta bem,\nmas só canta baixinho, atrás de uma folha.' },
    { c: 'floresta|🐸 48 60 46|💧 74 34 12 f', t: '— Tenho vergonha — diz o Beto.\n— E se eu me engano?' },
    { c: 'floresta|🐻 26 60 34|🐰 52 64 28|🐱 78 64 30', t: '— Eu engano-me tantas vezes! — diz o urso.\n— Paro, respiro e começo outra vez.' },
    { c: 'floresta|🐸 30 64 34|🐱 66 62 36|🎵 48 26 14 f', t: 'O Beto canta para a Tita.\nDepois canta para dois amigos.\nDepois canta para três.' },
    { c: 'palco|🐸 50 60 38 b|🎤 70 60 18|🐱 16 66 26|🐻 86 64 28', t: 'Chega o dia da festa.\nO Beto engana-se numa palavra.\nPara, respira e... canta outra vez!' },
    { c: 'palco|🐸 26 62 30 b|🐱 48 60 30 b|🐰 68 62 26 b|🐻 88 60 28 b|💖 36 22 14 f|⭐ 66 20 14 f', t: 'Todos batem palmas.\nCroac, croac, bum, bum, bum!\nMais uma! Mais uma!' }
  ],
  perguntas: [
    { p: 'O que toca o urso?', o: ['🥁 Tambor', '🎸 Guitarra', '🎹 Piano'], pag: 2 },
    { p: 'Porque é que o Beto cantava baixinho?', o: ['Tinha vergonha', 'Tinha sono', 'Tinha fome'], pag: 5 },
    { p: 'O que fez o Beto quando se enganou?', o: ['Respirou e cantou outra vez', 'Foi-se embora', 'Zangou-se'], pag: 8 }
  ]
},
{
  id: 'carochinha', para: 'laura', nivel: 3, titulo: 'A Carochinha', autor: 'Conto tradicional português, recontado', tema: 'Conto antigo', cor: '#d97757',
  capa: 'cozinha|🐞 46 60 48 r|🪙 80 70 18 f|🎀 46 24 18', premio: '🐞',
  paginas: [
    { c: 'cozinha|🐞 40 60 42|🧹 72 58 34 r', t: 'Era uma vez uma Carochinha que varria a cozinha.\nEnquanto varria, encontrou uma moeda!' },
    { c: 'janela|🐞 50 56 38 b|🎀 50 28 16', t: 'Comprou uma fita, pôs-se à janela e perguntou:\n— Quem quer casar com a Carochinha, que é bonita e engraçadinha?' },
    { c: 'campo|🐂 50 58 52|🐞 14 30 16', t: 'Passou o boi.\n— Quero eu!\n— Como falas de noite?\n— Muuuuu!\n— Ai, que barulho! Não me deixavas dormir.' },
    { c: 'campo|🐶 34 62 38|🐓 72 60 36', t: 'Passou o cão: ão, ão!\nPassou o galo: cocorocó!\n— Ai, não, não! Não me deixavam dormir.' },
    { c: 'campo|🐭 50 62 42 b|🐞 16 30 18', t: 'Passou o João Ratão.\n— Como falas de noite?\n— Chi, chi, chi — disse ele, baixinho.\n— É contigo que eu quero casar!' },
    { c: 'cozinha|🐭 32 66 32|🍲 70 58 38', t: 'No dia da festa, havia uma panela ao lume.\nCheirava tão bem!\nO João Ratão era muito guloso.' },
    { c: 'cozinha|🍲 52 60 50|🐭 52 30 24 r|💦 78 34 16', t: 'Subiu, espreitou, esticou-se...\ne catrapus! Caiu lá dentro!' },
    { c: 'cozinha|🐞 28 60 36|🥄 56 50 28|🐭 80 68 26', t: 'A Carochinha ouviu o barulho e veio a correr.\nPuxou-o com a colher grande, com muita força.\nSalvou-o mesmo a tempo!' },
    { c: 'arco|🐞 34 58 36 b|🐭 66 60 34 b|💖 50 24 18 f', t: 'O João Ratão ficou com o rabo chamuscado\ne aprendeu a esperar pela hora de jantar.\nVitória, vitória, acabou-se a história!' }
  ],
  perguntas: [
    { p: 'O que encontrou a Carochinha?', o: ['🪙 Uma moeda', '🧦 Uma meia', '🔑 Uma chave'], pag: 1 },
    { p: 'Porque escolheu o João Ratão?', o: ['Falava baixinho', 'Era muito alto', 'Tinha um chapéu'], pag: 5 },
    { p: 'Onde caiu o João Ratão?', o: ['🍲 Na panela', '🌊 No mar', '🛁 Na banheira'], pag: 7 }
  ],
  nota: 'Na versão antiga, o João Ratão não se salva. Aqui, a Carochinha chega a tempo.'
}
);
