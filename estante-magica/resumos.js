/* Avaliação dos resumos. Para cada livro, as ideias importantes que um bom resumo deve ter.
   re: procurada no texto sem acentos e em minúsculas. falta: pergunta que ajuda, sem dar a resposta.
   parte: 1 = início, 2 = meio, 3 = fim. cuidado: frases que não batem certo com o livro. */
(function () {
  var IDEIAS = {
    piadas: { tipo: 'livre', min: 20, max: 110, pedido: 'Explica a alguém que livro é este: de que fala, que partes tem e qual foi a tua piada preferida (e porque tem graça).', ideias: [
      { n: 'Que tipo de livro é', re: /piada|anedota|rir|humor|engracad/, falta: 'Que tipo de livro é este? O que se encontra lá dentro?', parte: 1 },
      { n: 'Os temas das piadas', re: /futebol|escola|animais|bichos|disparate/, falta: 'As piadas estão divididas por temas. Que temas são?', parte: 1 },
      { n: 'As outras partes: adivinhas e trava-línguas', re: /adivinha|trava.?lingua/, falta: 'No fim do livro há duas coisas que não são piadas. Quais são?', parte: 2 },
      { n: 'A tua piada preferida', re: /preferid|favorit|gostei|melhor piada|mais gost/, falta: 'Qual foi a piada de que gostaste mais?', parte: 3 },
      { n: 'Porque tem graça', re: /porque|pois|graca|por causa/, falta: 'Porque é que essa piada tem graça?', parte: 3 } ], cuidado: [] },
    tome: { min: 35, max: 140, ideias: [
      { n: 'A personagem principal', re: /tome\b/, falta: 'Quem é a personagem principal? Escreve o nome.', parte: 1 },
      { n: 'O problema dele', re: /medo|receio|assustav|fechava os olhos/, falta: 'Que problema tinha ele com a bola?', parte: 1 },
      { n: 'Como foi parar à baliza', re: /sorte|papel|partiu (um|o) dedo|lesion|magoou|sem guarda/, falta: 'Ele não queria ser guarda-redes. Como é que isso aconteceu?', parte: 1 },
      { n: 'Quem o ajudou e como', re: /\bavo\b|celeste|ines|meias|melao|almofada/, falta: 'Quem o ajudou a treinar? E de que maneira?', parte: 2 },
      { n: 'O que mudou com o treino', re: /trein|habitu|olhos abertos|pouco a pouco|melhor/, falta: 'O que foi mudando enquanto ele praticava?', parte: 2 },
      { n: 'O momento decisivo', re: /penalt|defend|defes|ultimo minuto|nariz/, falta: 'Qual foi o momento mais importante, perto do fim?', parte: 3 },
      { n: 'Como acaba', re: /empat|dividi|2 ?(a|-|x) ?2|dois a dois|ninguem ganhou|taca|(ganh|venc)\w+ (a final|o torneio)/, falta: 'Como é que tudo acabou?', parte: 3 } ],
      cuidado: [{ re: /(ganh\w+|venc\w+) (a final|o torneio|a taca)|deixou de ter medo|perdeu o medo/, m: 'Volta a ler os capítulos 5 e 6. Quem ficou com a taça? E o medo do Tomé desapareceu mesmo, ou aconteceu outra coisa?' }] },
    verdade: { tipo: 'livre', min: 25, max: 120, pedido: 'Explica de que fala o livro e conta, por palavras tuas, três coisas que aprendeste.', ideias: [
      { n: 'O assunto do livro', re: /futebol/, falta: 'De que assunto fala o livro?', parte: 1 },
      { n: 'Como funciona o livro', re: /verdade|mentira|curiosidade|adivinh/, falta: 'O que é que o leitor tem de decidir em cada página?', parte: 1 },
      { n: 'Uma regra do jogo', re: /baliza|canto|lancamento|gramas|8 segundos|oito segundos|fora de jogo|metros/, falta: 'Conta uma regra que tenhas descoberto.', parte: 2 },
      { n: 'Uma história dos Mundiais', re: /1930|pickles|\bcao\b|semaforo|cartoes|cartao|11 segundos|onze segundos|pele\b|marta|48|duas bolas/, falta: 'Conta uma história dos Mundiais que te tenha surpreendido.', parte: 2 },
      { n: 'Algo sobre Portugal', re: /portugal|eusebio|eder|euro/, falta: 'O que ficaste a saber sobre Portugal?', parte: 3 } ], cuidado: [] },
    final: { min: 30, max: 130, pedido: 'Resume a TUA versão da história: o problema, as escolhas que fizeste e o final a que chegaste.', ideias: [
      { n: 'Onde e quando se passa', re: /final|taca|jogo|titas|falcoes/, falta: 'Que jogo era este? Contra quem?', parte: 1 },
      { n: 'O problema do início', re: /chuteira|bota/, falta: 'O que é que faltava no saco, logo no começo?', parte: 1 },
      { n: 'As escolhas que fizeste', re: /escolhi|decidi|optei|preferi|escolha|decid/, falta: 'Que escolhas fizeste pelo caminho?', parte: 2 },
      { n: 'Quem apareceu na história', re: /rita|horacio|joana|beto|\bivo\b|mister|treinador/, falta: 'Que personagens te ajudaram ou se cruzaram contigo?', parte: 2 },
      { n: 'O teu final', re: /acab|no fim|ganh|perd|empat|marc|defend|final foi/, falta: 'Como é que acabou a tua versão?', parte: 3 } ], cuidado: [] },
    detetive: { min: 35, max: 140, ideias: [
      { n: 'A personagem principal', re: /matilde/, falta: 'Quem é a detetive?', parte: 1 },
      { n: 'O mistério', re: /desaparec|roub|sumi|faltav/, falta: 'Que mistério havia para resolver?', parte: 1 },
      { n: 'O que tinha de estranho', re: /esquerda|canhot/, falta: 'Havia uma coisa muito estranha nas chuteiras desaparecidas. O quê?', parte: 1 },
      { n: 'Os suspeitos', re: /suspeit|abilio|graca|zeca/, falta: 'De quem se desconfiou primeiro?', parte: 2 },
      { n: 'As pistas', re: /pista|pelo|lama|janela|prateleira|risc/, falta: 'Que pistas ajudaram a resolver o caso?', parte: 2 },
      { n: 'Quem foi', re: /cadela|\bcao\b|canhota|cachorr/, falta: 'Afinal, quem levava as chuteiras?', parte: 3 },
      { n: 'O porquê', re: /cachorr|filho|cama|bebes|dormi/, falta: 'E porque é que fazia aquilo?', parte: 3 } ], cuidado: [
        { re: /(foi|era) (o zeca|a dona graca|o senhor abilio)( |\.|,)*(que|quem|o ladrao|o culpado)/, m: 'Volta a ler o capítulo «A armadilha». Quem entrou pela janela?' }] },
    herois: { min: 35, max: 150, pedido: 'Diz o que há de comum em todas as histórias e resume pelo menos duas.', ideias: [
      { n: 'O assunto do livro', re: /desport|atleta|heroi|pessoas (que|reais)|historias (reais|verdadeiras)/, falta: 'De que tipo de pessoas fala o livro?', parte: 1 },
      { n: 'O que têm em comum', re: /desist|continu|tentar|esforc|trein|persist|nunca par/, falta: 'O que têm em comum todas estas histórias?', parte: 1 },
      { n: 'Uma das histórias', conta: /lopes|rosa mota|\brosa\b|eusebio|wilma|\beric\b|derek/g, vezes: 1, falta: 'Escolhe uma pessoa do livro e diz quem é.', parte: 2 },
      { n: 'Uma segunda história', conta: /lopes|rosa mota|\brosa\b|eusebio|wilma|\beric\b|derek/g, vezes: 2, falta: 'Fala de mais uma pessoa, para se perceber que há várias histórias.', parte: 2 },
      { n: 'Que dificuldade tiveram', re: /atropel|asma|perd(ia|er|iam)|3 ?(a|-) ?0|polio|doen|aparelho|perna|lago|hotel|lent|musculo|lesion|magoou/, falta: 'Que dificuldade é que essas pessoas enfrentaram?', parte: 2 },
      { n: 'Como acabaram', re: /ganh|medalha|ouro|recorde|aplaud|publico|\bpai\b|meta|terceiro|5 ?(a|-) ?3/, falta: 'O que conseguiram no fim?', parte: 3 } ], cuidado: [
        { re: /(eric|derek) \w* ?(ganhou|venceu) (a |o |uma |um )?(medalha|ouro)/, m: 'Confere as histórias do Eric e do Derek: eles ganharam medalhas, ou ficaram conhecidos por outra razão?' }] },
    sopa: { min: 25, max: 110, ideias: [
      { n: 'A personagem principal', re: /frade/, falta: 'Quem é a personagem principal?', parte: 1 },
      { n: 'O problema dele', re: /fome|comer|comida|ninguem lhe/, falta: 'De que precisava ele?', parte: 1 },
      { n: 'A ideia que teve', re: /sopa|caldo|pedra/, falta: 'Que ideia estranha teve ele?', parte: 1 },
      { n: 'Como a sopa foi crescendo', re: /azeite|\bsal\b|couve|batata|chourico|toucinho|feij|ingrediente|pedi(u|ndo)/, falta: 'O que foi pedindo aos donos da casa?', parte: 2 },
      { n: 'Porque lhe deram as coisas', re: /curios|quer(iam|er) ver|convenc|engan|espert|truque/, falta: 'Porque é que os lavradores aceitaram ajudar?', parte: 2 },
      { n: 'Como acaba', re: /bolso|lev(ou|a)|guard(ou|a)|proxima vez|outra vez|embora/, falta: 'O que fez ele com a pedra, no fim?', parte: 3 } ], cuidado: [
        { re: /comeu a pedra/, m: 'Volta à última página: o que aconteceu à pedra?' }] }
  };

  function limpo(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[«»"“”]/g, ' ').replace(/[ \t]+/g, ' '); }
  function palavras(t) { return limpo(t).match(/[a-z0-9]+/g) || []; }
  var VAZIAS = {}; 'a o e de da do das dos em no na nos nas um uma uns umas que se com por para ao aos as os mais mas como ele ela eles elas seu sua seus suas lhe lhes nao sim ja foi era ser estar esta estava tem tinha muito muita quando onde quem porque tudo toda todo todos todas so ate depois antes entre sem sobre isso isto esse essa este num numa pelo pela pelos pelas ha ou nem me te eu tu nos vos meu minha teu tua disse diz ainda bem assim tambem outro outra outros outras cada havia vez dia dois duas tres casa coisa coisas fazer fez'.split(' ').forEach(function (p) { VAZIAS[p] = 1; });

  /* Livros que foram juntos depois: procurar nomes próprios e palavras frequentes em cada terço do livro. */
  function ideiasDeTexto(paginas) {
    var tudo = paginas.map(function (p) { return p.t || ''; }), nomes = {}, m, re = /[a-zà-ú,;] ([A-ZÀ-Ú][a-zà-ú]{2,})/g;
    var txt = tudo.join(' \n ');
    while ((m = re.exec(txt))) nomes[m[1]] = (nomes[m[1]] || 0) + 1;
    var principais = Object.keys(nomes).filter(function (n) { return nomes[n] > 2; }).sort(function (a, b) { return nomes[b] - nomes[a]; }).slice(0, 5);
    var ids = [];
    if (principais.length) ids.push({ n: 'As personagens', lista: principais.map(limpo), precisa: 1, falta: 'Quem são as personagens mais importantes? Escreve os nomes.', parte: 1 });
    var terco = Math.max(1, Math.ceil(tudo.length / 3)), partes = ['início', 'meio', 'fim'];
    for (var i = 0; i < 3; i++) {
      var c = {}; palavras(tudo.slice(i * terco, (i + 1) * terco).join(' ')).forEach(function (p) { if (p.length > 3 && !VAZIAS[p]) c[p] = (c[p] || 0) + 1; });
      var top = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 30).map(function (p) { return p.length > 5 ? p.slice(0, p.length - 2) : p; });
      if (top.length > 5) ids.push({ n: 'O que acontece no ' + partes[i], lista: top, precisa: 2, falta: ['Como começa? O que se fica a saber nas primeiras páginas?', 'O que acontece a meio do livro?', 'Como é que acaba?'][i], parte: i + 1 });
    }
    return { min: 30, max: 160, ideias: ids, cuidado: [], auto: true };
  }

  function tem(id, t, ps) {
    if (id.re) { var m = id.re.exec(t); return m ? m.index : -1; }
    if (id.conta) { var v = {}, primeiro = -1, x; id.conta.lastIndex = 0; while ((x = id.conta.exec(t))) { v[x[0].replace('rosa mota', 'rosa')] = 1; primeiro = x.index; } return Object.keys(v).length >= id.vezes ? primeiro : -1; }
    var achadas = 0, pos = -1;
    id.lista.forEach(function (w) { var k = (' ' + t).indexOf(' ' + w); if (k >= 0) { achadas++; if (pos < 0 || k < pos) pos = k; } });
    return achadas >= id.precisa ? pos : -1;
  }

  window.avaliarResumo = function (livro, texto) {
    var R = IDEIAS[livro.id] || ideiasDeTexto(livro.paginas || []);
    var t = limpo(texto), ps = palavras(texto), n = ps.length;
    var ha = [], falta = [], partes = {}, semFim = false;
    R.ideias.forEach(function (id) {
      var k = tem(id, t, ps);
      if (k >= 0) { ha.push(id.n); if (!(id.parte in partes) || k < partes[id.parte]) partes[id.parte] = k; }
      else { falta.push({ n: id.n, p: id.falta }); if (id.parte === 3) semFim = true; }
    });
    var dicas = [], fortes = [], frases = texto.split(/[.!?…]+/).filter(function (f) { return palavras(f).length > 1; });
    var min = R.min, max = R.max;
    if (n < min) dicas.push('Está muito curto (' + n + ' palavras). Junta uma ou duas frases com o que falta. Entre ' + min + ' e ' + max + ' palavras é um bom tamanho.');
    else if (n > max) dicas.push('Está comprido (' + n + ' palavras). Um resumo guarda só o essencial: que pormenores podes cortar sem estragar a história?');
    else fortes.push('Tem um bom tamanho para um resumo (' + n + ' palavras).');
    // cópia: 8 palavras seguidas iguais às do livro
    var L = ' ' + palavras((livro.paginas || []).map(function (p) { return [p.t, p.q, p.r].join(' '); }).join(' ')).join(' ') + ' ', copia = null;
    for (var i = 0; i + 8 <= n && !copia; i++) { var g = ps.slice(i, i + 8).join(' '); if (L.indexOf(' ' + g + ' ') >= 0) copia = g; }
    if (copia) dicas.push('Há uma parte igual ao livro («' + copia + '...»). Experimenta dizer o mesmo por palavras tuas.');
    else if (n >= min) fortes.push('Está escrito por palavras tuas.');
    var ordemMa = partes[1] != null && partes[3] != null && partes[3] < partes[1];
    if (R.tipo !== 'livre' && livro.id !== 'herois') {
      if (ordemMa) dicas.push('Parece que o fim aparece antes do princípio. Experimenta a ordem: como começa, o que acontece, como acaba.');
      else if (partes[1] != null && partes[3] != null) fortes.push('Segue a ordem da história: tem princípio e tem fim.');
    }
    if (n > 30 && frases.length < 2) dicas.push('Está tudo numa frase só. Põe pontos finais para o leitor poder respirar.');
    var dep = (t.match(/\bdepois\b/g) || []).length;
    if (dep > 3) dicas.push('A palavra «depois» aparece ' + dep + ' vezes. Podes trocar por «a seguir», «mais tarde», «então» ou «por fim».');
    var minus = texto.split(/[.!?]\s+/).filter(function (f) { return /^[a-zà-ú]/.test(f.trim()); }).length;
    if (minus > 0 && n > 5) dicas.push('Confere as maiúsculas: cada frase começa com letra grande.');
    if (n > 5 && !/[.!?…]\s*$/.test(texto)) dicas.push('Falta o ponto final no fim.');
    var errado = false; R.cuidado.forEach(function (c) { if (c.re.test(t)) { errado = true; dicas.unshift(c.m); } });
    var cob = R.ideias.length ? ha.length / R.ideias.length : 1, nivel;
    if (n < Math.min(12, min)) nivel = 0;
    else if (cob >= 0.8 && !semFim && n >= min && n <= max * 1.15 && !copia && !ordemMa && !errado && !(n > 30 && frases.length < 2)) nivel = 3;
    else if (cob >= 0.5) nivel = 2; else nivel = 1;
    var v = [
      ['Ainda é só um começo', 'Escreve mais um pouco e pede outra vez a avaliação.'],
      ['Ainda faltam ideias importantes', 'Quem não leu o livro ainda não percebia a história. Vê o que podes juntar.'],
      ['Está quase um bom resumo', 'As ideias principais começam a aparecer. Com mais uma volta fica completo.'],
      ['Está bem resumido', 'Quem não leu o livro fica a perceber do que se trata.']
    ][nivel];
    return { nivel: nivel, titulo: v[0], frase: v[1], ha: ha, falta: falta, dicas: dicas, fortes: fortes, total: R.ideias.length, palavras: n, auto: !!R.auto };
  };
  window.pedidoResumo = function (livro) {
    var R = IDEIAS[livro.id];
    return (R && R.pedido) || 'Conta a história a alguém que não leu o livro: quem é a personagem principal, qual era o problema, o que aconteceu e como acabou.';
  };
})();
