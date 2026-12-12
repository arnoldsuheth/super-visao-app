// Conteúdo do INSIGHT · curso "Agentes de IA" (perfil agentes.de.ia)
// Como montar uma equipe de Claudes, cada um com uma tarefa e regras próprias.
// Sem emoji. Exercícios só em múltipla escolha clicável.

window.CURSOS.push(
 {id:'agentes', nome:'Agentes de IA', user:'agentes.de.ia', sigla:'AG', cor:'#d97757', bio:'Como montar uma equipe de Claudes: cada um com uma tarefa e regras próprias. Do "o que é um agente" até escrever o seu.', modulos:['O que é','A equipe','O arquivo','Na prática'], aulas:7}
);

window.POSTS.push(
 // ---------- AULA 1 · O QUE É UM AGENTE ----------
 {id:'ag1', curso:'agentes', tipo:'carrossel', titulo:'Aula 1 · O que é um agente?', leg:'Agente = Claude + uma tarefa + regras + ferramentas.', slides:[
  {h:'Um agente é um <i>Claude com crachá</i>', p:'É o mesmo Claude que você já usa, só que com UMA tarefa, regras próprias e a lista das ferramentas que ele pode usar. Como um funcionário contratado para uma função só.'},
  {h:'Ele trabalha em <i>segundo plano</i>', p:'O Claude principal passa a tarefa, o agente trabalha sozinho, numa conversa separada, e volta com um relatório. Você não precisa ficar olhando.'},
  {h:'Por que isso <i>ajuda</i>?', p:'O agente tem a cabeça limpa, só com a tarefa dele. Não se distrai com o resto da conversa. É como mandar o fiscal olhar só a parede, sem ele precisar lembrar da obra inteira.'},
  {quiz:{q:'O que é um agente?', ops:['Um programa diferente do Claude, que precisa instalar','Um Claude com uma tarefa e regras próprias, trabalhando em segundo plano','Um atalho do teclado'], ok:1, exp:'Isso. É o próprio Claude, com crachá, regras e ferramentas definidas.'}}]},
 {id:'ag2', curso:'agentes', tipo:'desafio', q:'Você pede ao Claude principal: "revise o meu app". Ele chama um agente. O que o agente faz?', ops:['Apaga a conversa e começa do zero','Trabalha sozinho na tarefa e volta com um relatório','Fica esperando você digitar cada passo'], ok:1, exp:'O agente recebe a tarefa, trabalha numa conversa separada e entrega um relatório para o Claude principal.', dica:'Lembra: segundo plano.'},

 // ---------- AULA 2 · A EQUIPE (OBRA) ----------
 {id:'ag3', curso:'agentes', tipo:'carrossel', titulo:'Aula 2 · A sua equipe é uma obra', leg:'Cada agente tem um papel, como numa obra de verdade.', slides:[
  {h:'Pense numa <i>obra</i>', p:'Uma obra boa não tem uma pessoa só. Tem quem constrói, quem fiscaliza e quem coordena. A sua equipe de agentes funciona igual.'},
  {h:'<i>construtor</i> = o pedreiro', p:'Levanta a parede: escreve o código, monta a tela e segue o padrão que já existe no projeto.'},
  {h:'<i>revisor-visual</i> = o fiscal com a câmera', p:'Tira prints da tela no celular e no PC e procura defeito: coisa torta, texto cortado, botão pequeno.'},
  {h:'<i>revisor-de-codigo</i> = o fiscal da estrutura', p:'Lê o código procurando erro escondido: algo que quebra, que deixa lento ou que não segue as regras.'},
  {h:'<i>verificador</i> = quem confere a vistoria', p:'Os fiscais às vezes reclamam de coisa que não é problema. O verificador confere cada reclamação e corta os falsos alarmes.'},
  {h:'Claude principal = <i>mestre de obras</i>', p:'Conversa com você, divide o trabalho, chama cada agente na hora certa e junta tudo no final.'},
  {quiz:{q:'Na obra, quem é o Claude principal?', ops:['O pedreiro','O mestre de obras'], ok:1, exp:'Isso. Ele coordena: chama cada agente e junta os resultados.'}}]},
 {id:'ag4', curso:'agentes', tipo:'desafio', q:'Na sua equipe, quem tira prints da tela e procura defeitos visuais?', ops:['construtor','verificador','revisor-visual'], ok:2, exp:'O revisor-visual é o fiscal com a câmera: olha os prints como uma pessoa veria a tela.', dica:'O nome dele já diz: visual.'},
 {id:'ag5', curso:'agentes', tipo:'desafio', q:'O revisor apontou 12 problemas, mas 3 não são problema de verdade. Quem corta esses falsos alarmes?', ops:['O construtor','O verificador','Ninguém: corrige os 12 assim mesmo'], ok:1, exp:'O verificador confere cada reclamação e só deixa passar o que é problema de verdade. Assim ninguém perde tempo consertando o que não estava quebrado.', dica:'Quem confere a vistoria?'},
 {id:'ag6', curso:'agentes', tipo:'desafio', q:'Qual é a ordem certa do trabalho da equipe?', ops:['Revisa primeiro, constrói depois','Constrói, os revisores conferem, o verificador corta os falsos alarmes e o construtor corrige','O verificador constrói e o construtor confere'], ok:1, exp:'Primeiro a parede, depois a vistoria, depois a conferência da vistoria e, por último, o conserto. Só então o resultado vai para você.', dica:'Não dá para fiscalizar uma parede que não existe.'},

 // ---------- AULA 3 · O ARQUIVO DO AGENTE ----------
 {id:'ag7', curso:'agentes', tipo:'carrossel', titulo:'Aula 3 · Como é o arquivo de um agente', leg:'Um agente é só um arquivo de texto .md: uma ficha em cima e as regras embaixo.', slides:[
  {h:'É um arquivo de <i>texto</i>', p:'Um agente mora num arquivo <b>.md</b>, o mesmo tipo dos documentos do cérebro do AI Node. Nada de programa para instalar.'},
  {h:'O <i>cabeçalho</i>: a ficha do funcionário', code:'---\nname: revisor-visual\ndescription: Confere por imagem cada tela no celular e no PC. Não altera nada.\ntools: Read, Glob, Grep, Bash\nmodel: opus\n---', p:'Fica entre duas linhas de três tracinhos: <b style="white-space:nowrap">---</b>. Este é o seu revisor-visual de verdade, um pouco resumido.'},
  {h:'Cada linha da <i>ficha</i>', p:'<b>name</b>: o nome (o crachá).<br><b>description</b>: quando chamar este agente.<br><b>tools</b>: as ferramentas que ele pode usar.<br><b>model</b>: qual Claude faz o trabalho.'},
  {h:'Embaixo: as <i>regras</i>', code:'Você nunca corrige nada; só aponta.\nTire prints em 390x844 e 1280x800.\nSó reporte com confiança de 80 ou mais.', p:'É o treinamento do funcionário, escrito em português. Essas linhas são do seu revisor-visual.'},
  {h:'A <i>description</i> é a mais importante', p:'É ela que o Claude principal lê para decidir QUANDO chamar o agente. Descrição vaga = agente esquecido na gaveta.'}]},
 {id:'ag8', curso:'agentes', tipo:'desafio', q:'No cabeçalho do agente, qual linha diz QUANDO o Claude principal deve chamar ele?', ops:['description','name','model'], ok:0, exp:'A description é lida pelo Claude principal para escolher o agente certo. O name é só o crachá e o model diz qual Claude trabalha.', dica:'É a linha que descreve.'},
 {id:'ag9', curso:'agentes', tipo:'desafio', q:'O revisor-visual tem tools: Read, Glob, Grep, Bash. Ele não tem Edit nem Write. Por quê?', ops:['Porque o trabalho dele é só apontar: sem Edit e Write, ele fica sem as ferramentas de editar arquivo','Esqueceram de colocar','Porque Edit e Write são pagos'], ok:0, exp:'Menos ferramentas = menos chance de mexer onde não deve. As regras dele também dizem: "você nunca corrige nada; só aponta".', dica:'O fiscal não pega a colher de pedreiro.'},

 // ---------- AULA 4 · ONDE FICAM E COMO CHAMAR ----------
 {id:'ag10', curso:'agentes', tipo:'carrossel', titulo:'Aula 4 · Onde os agentes moram', leg:'Duas gavetas: a do projeto e a sua. E para chamar, é só pedir pelo nome.', slides:[
  {h:'Duas <i>gavetas</i>', p:'<b>Do projeto</b>: a pasta <b>.claude/agents</b> dentro do projeto. Só aquele projeto usa.<br><b>Sua</b>: a pasta .claude/agents do seu usuário. Vale para todos os projetos.'},
  {h:'No seu <i>Windows</i>', code:'%USERPROFILE%\\.claude\\agents', p:'%USERPROFILE% é o apelido da sua pasta de usuário (C:\\Users\\asuhe). Um arquivo .md ali vira um agente em todos os projetos.'},
  {h:'Chamar pelo <i>nome</i>', p:'No Claude Code, dentro do VS Code, é só pedir: "use o revisor-visual para conferir a tela de login". O Claude principal também chama sozinho quando a description combina com a tarefa.'},
  {h:'<i>/agents</i>: perguntar pela equipe', code:'/agents', p:'Digite /agents no chat do Claude Code. Conforme a versão, ele abre a lista para ver, criar e editar agentes, ou mostra as duas pastas onde eles moram.'},
  {h:'Criou um arquivo <i>novo</i>?', p:'O Claude Code percebe sozinho em poucos segundos. Se ele não achar o agente novo, feche e abra o Claude Code de novo.'}]},
 {id:'ag11', curso:'agentes', tipo:'desafio', q:'Você quer que o revisor-visual funcione em TODOS os seus projetos. Onde coloca o arquivo?', ops:['Na pasta .claude/agents de um projeto só','Na área de trabalho','Na pasta %USERPROFILE%\\.claude\\agents'], ok:2, exp:'A pasta do seu usuário vale para todos os projetos. A pasta .claude/agents de um projeto só vale para aquele projeto.', dica:'Qual gaveta é sua, e não de um projeto?'},
 {id:'ag12', curso:'agentes', tipo:'desafio', q:'Qual comando você digita no Claude Code para perguntar pela sua equipe de agentes?', ops:['/agents','/lista','/agentes'], ok:0, exp:'O comando é em inglês: /agents. Os comandos do Claude Code começam com barra.', dica:'Agentes em inglês.'},

 // ---------- AULA 5 · POR QUE UM REVISOR SEPARADO ----------
 {id:'ag13', curso:'agentes', tipo:'carrossel', titulo:'Aula 5 · Por que um revisor separado acha mais erros', leg:'Quem constrói não enxerga o próprio erro. Olhos novos enxergam.', slides:[
  {h:'Quem escreve não vê o <i>próprio erro</i>', p:'Sabe quando você relê a sua mensagem e não vê o erro, mas outra pessoa vê na hora? Com a IA é igual: quem construiu lembra do que QUIS fazer e enxerga isso, não o que ficou.'},
  {h:'Olhos <i>novos</i>', p:'O revisor chega sem saber o que o construtor pensou. Ele só vê o resultado, como um cliente entrando na loja pela primeira vez.'},
  {h:'Caso real: o <i>&amp;motion</i>', p:'Quando o seu app &amp;motion parecia pronto, o revisor-visual olhou os prints e achou 10 problemas que tinham passado batido.'},
  {h:'Por isso a <i>regra</i>', p:'Construiu, revisou, verificou, corrigiu, revisou de novo. Só depois mostra para você. Dá mais trabalho para a equipe e menos dor de cabeça para você.'}]},
 {id:'ag14', curso:'agentes', tipo:'desafio', q:'Por que um revisor separado acha mais erros do que o próprio construtor?', ops:['Porque o revisor é um Claude mais inteligente','Porque o revisor demora mais','Porque chega com olhos novos: vê o resultado, não o que o construtor quis fazer'], ok:2, exp:'Pode até ser o mesmo Claude. A diferença é a cabeça limpa: o revisor não sabe o que era para ser, só vê o que é.', dica:'Lembra do cliente entrando na loja pela primeira vez.'},
 {id:'ag15', curso:'agentes', tipo:'desafio', q:'O construtor diz: "Pronto, está perfeito!". O que fazer antes de mostrar ao Arnold?', ops:['Rodar o revisor-visual e o revisor-de-codigo, passar no verificador e corrigir o que ele confirmar','Mostrar logo, ele disse que está perfeito','Pedir para o construtor conferir o próprio trabalho de novo'], ok:0, exp:'Quem construiu não é o melhor fiscal do próprio trabalho. A vistoria vem de fora, e o verificador corta os falsos alarmes.', dica:'No &motion, "pronto" ainda tinha 10 problemas.'},

 // ---------- AULA 6 · MISSÃO: O SEU PRIMEIRO AGENTE ----------
 {id:'ag16', curso:'agentes', tipo:'carrossel', titulo:'Aula 6 · Missão: o seu primeiro agente', leg:'Missão do curso: montar, peça por peça, um revisor de post do Instagram.', slides:[
  {h:'Missão: <i>revisor de post</i>', p:'Você vai montar um agente que confere os posts do Instagram da BLESSAINT e do Studio antes de agendar.'},
  {h:'As <i>4 peças</i>', p:'1. O nome.<br>2. A description (quando chamar).<br>3. As ferramentas.<br>4. As regras.<br>Cada desafio a seguir é uma peça.'},
  {h:'Como <i>ganhar</i>', p:'Cada peça certa vale +3 seguidores e XP na Copa. Acertou as 4? O arquivo completo aparece na Aula 7, pronto para usar.'}]},
 {id:'ag17', curso:'agentes', tipo:'desafio', q:'Peça 1 de 4: qual é o melhor name para o agente?', ops:['Meu Agente Legal!!','agente 1','revisor-de-post'], ok:2, exp:'Nome curto, em minúsculas, com hífen no lugar do espaço, e que já diz o que ele faz. Igual revisor-visual.', dica:'Olhe como são os nomes da sua equipe.'},
 {id:'ag18', curso:'agentes', tipo:'desafio', q:'Peça 2 de 4: qual é a melhor description?', ops:['Ajuda com coisas.','Confere legenda, ortografia e as regras da marca de um post do Instagram antes de agendar no Meta Business Suite. Use antes de todo agendamento. Não altera nada.','Agente muito bom e inteligente que sabe tudo.'], ok:1, exp:'A boa description diz O QUE ele faz, QUANDO usar e o limite dele. Assim o Claude principal sabe a hora exata de chamar.', dica:'Qual delas responde "o quê" e "quando"?'},
 {id:'ag19', curso:'agentes', tipo:'desafio', q:'Peça 3 de 4: o revisor só lê o post e aponta problemas. Quais ferramentas (tools) ele recebe?', ops:['Read, Edit, Write e Bash: quanto mais, melhor','Read e Glob: só ler e achar os arquivos','Nenhuma ferramenta'], ok:1, exp:'Ele precisa ler o post (Read) e achar o arquivo (Glob). Editar não é o trabalho dele, então fica sem Edit e Write.', dica:'O fiscal só olha.'},
 {id:'ag20', curso:'agentes', tipo:'desafio', q:'Peça 4 de 4: as regras já dizem "confira a ortografia" e "confira o tamanho da legenda". Pelas regras da sua marca, qual regra está FALTANDO?', ops:['Sem emoji e sem ícone de WhatsApp em material de venda','Use muitos emojis para chamar atenção','Agende o post sozinho no Metricool'], ok:0, exp:'Essa é regra sua para material de venda. E o revisor não agenda nada: os posts são agendados no Meta Business Suite, nunca no Metricool.', dica:'Pense nas regras que você já passou para o Claude.'},

 // ---------- AULA 7 · O ARQUIVO PRONTO ----------
 {id:'ag21', curso:'agentes', tipo:'carrossel', titulo:'Aula 7 · Missão cumprida: o arquivo inteiro', leg:'As 4 peças juntas viram um agente de verdade. Copie, salve e use.', slides:[
  {h:'O <i>cabeçalho</i> com as peças 1, 2 e 3', code:'---\nname: revisor-de-post\ndescription: Confere legenda, ortografia e as regras da marca de um post do Instagram antes de agendar no Meta Business Suite. Use antes de todo agendamento. Não altera nada.\ntools: Read, Glob\nmodel: sonnet\n---'},
  {h:'As <i>regras</i>: a peça 4', code:'Você revisa posts da BLESSAINT e do Studio.\nVocê nunca altera nada; só aponta.\n- Confira a ortografia e os acentos.\n- Confira o tamanho da legenda.\n- Sem emoji e sem ícone de WhatsApp\n  em material de venda.\nPara cada problema: o que está errado\ne como consertar.'},
  {h:'Como <i>usar</i>', p:'1. Salve o texto como <b>revisor-de-post.md</b> na pasta %USERPROFILE%\\.claude\\agents.<br>2. No Claude Code, peça: "use o revisor-de-post neste post".<br>3. Ele devolve a lista do que consertar.'},
  {quiz:{q:'Onde você salva o revisor-de-post para ele valer em todos os projetos?', ops:['%USERPROFILE%\\.claude\\agents','Na pasta Downloads'], ok:0, exp:'Isso. A pasta do seu usuário vale para todos os projetos.'}}]}
);

window.STORIES.push(
 {curso:'agentes', slides:[
  {h:'Curso novo: <i>Agentes de IA</i>', p:'Você vai entender a sua equipe de Claudes: quem constrói, quem fiscaliza e quem coordena.'},
  {h:'7 aulas <i>curtas</i>', p:'Cada aula tem perguntas de escolher a resposta. No fim, você monta o seu primeiro agente.'},
  {quiz:{q:'Um agente é…', ops:['Um Claude com uma tarefa e regras próprias','Um aplicativo que precisa comprar'], ok:0, exp:'Isso. O mesmo Claude, com crachá e regras.'}}]}
);

Object.assign(window.ALT,{
 ag1:[{e:'',t:'Jeito loja',x:'O Claude principal é você na supervisão. O agente é o vendedor que você manda arrumar só a vitrine: ele vai, faz e volta contando como ficou.'},
      {e:'',t:'Jeito futebol',x:'O Claude principal é o técnico. O agente é o jogador que entra com uma função só: marcar o camisa 10. Ele não precisa pensar no jogo inteiro.'}],
 ag3:[{e:'',t:'Jeito supervisão',x:'É como a sua rota: a gerente cuida da loja (construtor), você faz a vistoria (revisor), antes do pedido de reparo alguém confere o que é problema de verdade (verificador) e tudo vira um relatório só (mestre de obras).'}],
 ag7:[{e:'',t:'Jeito ficha',x:'O cabeçalho é a ficha de contratação: nome, função, o que pode usar. As regras embaixo são o treinamento do primeiro dia.'}],
 ag13:[{e:'',t:'Jeito redação',x:'Na faculdade, quem escreveu o trabalho lê o que quis escrever. O professor lê o que está escrito. Por isso ele acha o erro que você não viu.'}]
});
