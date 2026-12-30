/* ====================================================================
   SITUAÇÕES DE RH (bloco D). Só dados. Como ler cada campo: LEIA.md
   Regra conferida em 30/12/2026. ok:true = li o trecho da lei ou da convenção.
   ok:'resumo' = a página oficial foi lida só por resumo. ok:false = não ligar.
   1 dia aqui = 1 dia do calendário do jogo (decisão de 30/12, 00h35).
   ok vale para a REGRA. Humor, reputação, chance e preço são escolha do jogo.
   O jogo ensina o básico. Não substitui RH, contador ou advogado.
   ==================================================================== */
{
const D='30/12/2026',P='https://www.planalto.gov.br/ccivil_03/',T3='https://portal.trt3.jus.br/internet/jurisprudencia/';
const clt=a=>({n:'CLT, '+a,url:P+'decreto-lei/del5452compilado.htm',em:D});
const F={
 s159:{n:'TST, Súmulas 159 e 275 (Resolução 129/2005)',url:'https://juslaboris.tst.jus.br/bitstream/handle/20.500.12178/3977/2005_res0129.pdf?sequence=1&isAllowed=y',em:D},
 s122:{n:'TST, Súmula 122 (Resolução 129/2005)',url:'https://juslaboris.tst.jus.br/bitstream/handle/20.500.12178/3977/2005_res0129.pdf?sequence=1&isAllowed=y',em:D},
 acum:{n:'TRT-15, Nota Técnica 2/2026 (acúmulo de função)',url:'https://trt15.jus.br/sites/portal/files/roles/jurisprudencia/CIPJ/NotasT%C3%A9cnicas/NT002-2026.pdf',em:D},
 temas:{n:'TST, Temas 52, 55, 58, 61 e 70 (boletim 69 do TRT-3)',url:T3+'boletim-de-precedentes-trt-mg/download/69-bp-marco-2025.pdf',em:D},
 t61:{n:'TST, Tema 61 (acórdão)',url:T3+'incidentes-suscitados-irr-iac-arginc-tst/downloads/tema-61-acordao-tst-rr-0011574-55-2023-5-18-0012.pdf',em:D},
 t62:{n:'TST, Tema 62 (acórdão)',url:T3+'incidentes-suscitados-irr-iac-arginc-tst/downloads/tema-62-acordao-tst-rrag-0000761-75-2023-5-05-0611.pdf',em:D},
 t62b:{n:'TRT-15, justa causa por atestado revertida (2025)',url:'https://trt15.jus.br/noticia/2025/3a-camara-mantem-reversao-de-justa-causa-e-reconhece-dano-moral-com-base-no-tema-62-do',em:D},
 t127:{n:'TST, Tema 127 (acórdão)',url:T3+'incidentes-suscitados-irr-iac-arginc-tst/downloads/tema-127-irr-0020923-28-2021-5-04-0017-acordao-de-merito-publicado-09-05-25.pdf',em:D},
 t205:{n:'TST, Tema 205 (admitido em 30/06/2025, sem tese na página lida)',url:T3+'incidentes-suscitados-irr-iac-arginc-tst/downloads/acordao_205-1.pdf',em:D},
 tcx:{n:'TST, AIRR-322-28.2010.5.09.0411 (4ª Turma, 19/09/2012)',url:'https://jurisprudencia-backend2.tst.jus.br/rest/documentos/172bdd7c67cfda38ffbd18e1357f7992',em:D},
 cct:a=>({n:'Convenção ES000650/2025 (bares do ES, 2026 e 2027), '+a,url:'https://www.sindbares.com.br/wp-content/uploads/2026/01/CCT-registrada-Bares-2026.2027.pdf',em:D}),
 s448:{n:'TST, Súmula 448, II (citada em ofício do Ministério do Trabalho)',url:'https://www.gov.br/fundacentro/pt-br/acesso-a-informacao/acoes-e-programas/pareceres-e-notas/arquivos_riscos-biologicos-camareiras/1-oficio-555-2021-mtp.pdf/@@display-file/file',em:D},
 s291:{n:'TST, Súmula 291 (Escola do TRT-4)',url:'https://www.trt4.jus.br/portais/escola/modulos/noticias/429624',em:D},
 freeS:{n:'TRT-4, garçom de terça a sábado (18/08/2026)',url:'https://www.trt4.jus.br/portais/trt4/modulos/noticias/51071781',em:D},
 freeN:{n:'TRT-4, garçom que podia recusar (22/06/2021)',url:'https://www.trt4.jus.br/portais/trt4/modulos/noticias/461933',em:D},
 mpt1:{n:'MPT-MG, adolescente na chapa (28/09/2023)',url:'https://www.prt3.mpt.mp.br/procuradorias/prt-belohorizonte/2806-adolescente-trabalhando-como-cozinheiro-e-ilegal',em:D},
 mpt2:{n:'MPT-Campinas, chapas e fritadeiras (24/10/2023)',url:'https://www.prt15.mpt.mp.br/2-uncategorised/1643-burger-king-e-notificado-por-submeter-adolescentes-a-atividades-perigosas',em:D},
 tip:{n:'Decreto 6.481/2008, arts. 2º e 3º',url:P+'_ato2007-2010/2008/decreto/d6481.htm',em:D},
 suco:{n:'TRT-4, resto de suco e punição em dobro (22/11/2019)',url:'https://www.trt4.jus.br/portais/trt4/modulos/noticias/277074',em:D},
 meta:{n:'TRT-4, vendedor humilhado por metas (20/10/2011)',url:'https://www.trt4.jus.br/portais/trt4/modulos/noticias/120747',em:D},
 fgts:{n:'Lei 8.036/1990, arts. 15, 18 e 22',url:P+'leis/l8036consol.htm',em:D},
 seg:{n:'Lei 7.998/1990, arts. 3º e 8º',url:P+'leis/l7998.htm',em:D},
 cp:{n:'Código Penal, art. 171, § 3º',url:P+'decreto-lei/del2848compilado.htm',em:D},
 cp2:{n:'Código Penal, arts. 298 e 304',url:P+'decreto-lei/del2848compilado.htm',em:D},
 rep:{n:'Lei 605/1949, art. 6º',url:P+'leis/l0605.htm',em:D},
 ate1:{n:'TRT-15, atestado falso confirmado na unidade (2011)',url:'https://trt15.jus.br/noticia/2011/mantida-justa-causa-de-trabalhador-que-falsificou-atestado-medico',em:D},
 cx1:{n:'Escola do TRT-4, diferença de caixa (decisão do TRT-MG)',url:'https://www.trt4.jus.br/portais/escola/modulos/noticias/433042',em:D},
 cx2:{n:'Escola do TRT-4, desconto por dano',url:'https://www.trt4.jus.br/portais/escola/modulos/noticias/415144',em:D}
};
window.SITUACOES={
 conferido:D,
 aviso:'O jogo ensina o básico. Na vida real, fale com o RH, o contador ou um advogado.',
 selos:{firme:'Regra firme',provas:'Depende das provas',convencao:'Depende da convenção'},
 /* din: v positivo entra, negativo sai. O jogo troca a unidade pelo valor da pessoa */
 unidades:{fixo:'reais',salDia:'1 dia de salário',salMes:'1 mês de salário',difMes:'1 mês da diferença entre as duas funções (no caixa, some os 15% de quebra de caixa)',minMes:'1 mês do salário mínimo',rescisao:'conta da saída sem justa causa',rescAcordo:'conta da saída por acordo',rescPedido:'conta de quem pede para sair',contaProc:'valor pedido no processo',fgtsMes:'guia do FGTS daquele mês',refMes:'1 mês de refeição da equipe toda (R$ 25,78 por pessoa e por dia trabalhado)'},
 consulta:{contador:{n:'Contador',com:0,sem:-150},rh:{n:'RH (consultoria)',com:0,sem:-200},advogado:{n:'Advogado',com:-300,sem:-300},ok:false,nota:'Preços do jogo. com = já contratado; sem = avulso'},
 provas:{contrato:'Contrato assinado',aditivo:'Mudança por escrito',recibo:'Recibo ou comprovante',ponto:'Registro de horário',conversa:'Mensagem guardada',advertencia:'Advertência por escrito',testemunha:'Testemunha',conferencia:'Conferência feita a dois',laudo:'Laudo ou perícia',clinica_sim:'Clínica confirmou o atestado',clinica_nao:'Clínica negou o atestado',meta:'Meta combinada por escrito',sindicato:'Assistência do sindicato'},
 /* papéis que pesam CONTRA a loja. Entram por ef.contra */
 contra:{mensagem:'Mensagem sua que confirma o problema',video:'Vídeo feito por cliente',extrato:'Extrato com atraso',anotacao:'Anotações da pessoa',holerite:'Desconto no recibo de pagamento',horario:'Registro de horário com o problema'},
 /* {o} {O} {ele} {Ele} {dele} {um}: pela pessoa do cartão. Com 2 no fim ({ele2}): pelo {colega} */
 genero:{o:['o','a'],O:['O','A'],ele:['ele','ela'],Ele:['Ele','Ela'],dele:['dele','dela'],um:['um','uma']},
 lista:[

/* ============ 1. COBRIR COLEGA, ATÉ O PROCESSO ============ */
{id:'cobrir_hoje',grupo:'cobrir',titulo:'Cobre o caixa hoje?',
 gatilho:{txt:'Quem fica no caixa faltou ou está de atestado e há colega de outra função no turno',cond:{faltou:1,funcao:'caixa',colegaOutraFuncao:1}},
 de:'{ausente}',recado:'Hoje não consigo ir. Alguém cobre o caixa para mim?',
 processo:{motivo:'desvio',valor:[{u:'difMes',v:12}]},
 escolhas:[
  {id:'pede',t:'Pedir para {colega}, só hoje',ef:{hum:-2},varia:[
    {p:.5,se:'humor alto',txt:'Aceitou sem pedir nada.',ef:{hum:-1}},
    {p:.35,se:'humor médio',txt:'Aceitou, mas quer algo em troca.',vai:'cobrir_troca'},
    {p:.15,se:'humor baixo',txt:'Recusou.',vai:'cobrir_recusou'}]},
  {id:'bonus',t:'Pedir e pagar um extra pelo dia',txt:'Ajudou hoje, mas a equipe pode esperar o mesmo da próxima vez.',ef:{din:[{u:'salDia',v:-.5}],hum:5,humEq:-1,provas:['recibo']},depois:[{dias:6,txt:'{quem}, {dataEscolha}: você pagou um extra. Agora mais gente quer extra para cobrir.',ef:{humEq:-2}}]},
  {id:'eu',t:'Eu fico no caixa',txt:'A equipe gostou, mas o resto da loja ficou sem você.',ef:{humEq:2,semDono:1},depois:[{dias:0,txt:'{ausente}, {dataEscolha}: você cobriu o caixa e passou o dia todo ali.'}]},
  {id:'perg',t:'Perguntar ao contador',consulta:'contador',resposta:'Um dia, em serviço parecido, costuma ser normal. Anote a data: se virar rotina, muda.',volta:1}],
 porque:'O empregado pode fazer outro serviço compatível com o que foi contratado. Cobrir um dia costuma ser normal; virar rotina muda a história.',
 selo:'provas',fonte:[clt('art. 456, parágrafo único'),F.acum],ok:true},

{id:'cobrir_troca',grupo:'cobrir',titulo:'O que eu ganho?',
 gatilho:{txt:'Veio de "Cobre o caixa hoje?" com humor médio',cond:{veioDe:'cobrir_hoje'}},
 de:'{nome}',recado:'Cubro hoje, mas queria folgar no sábado. Combinado?',
 escolhas:[
  {id:'folga',t:'Combinar a folga por mensagem',txt:'O combinado ficou guardado. Sábado você terá um a menos.',ef:{hum:6,provas:['conversa'],folgaSabado:1},depois:[{quando:'sabado',txt:'{quem}, {dataEscolha}: você combinou a folga de sábado. A loja encheu com um a menos.',ef:{rep:-.05}}]},
  {id:'boca',t:'Prometer e ver depois',txt:'Resolveu hoje, mas a promessa ficou sem data na escala.',ef:{hum:4,contra:['mensagem']},depois:[{quando:'sabado',txt:'{quem}, {dataEscolha}: você prometeu a folga por mensagem, sem pôr na escala. Chegou sábado, e não teve folga.',ef:{hum:-12}}]},
  {id:'dinheiro',t:'Oferecer dinheiro no lugar',txt:'Custou na hora, e o recibo mostra que foi pago.',ef:{din:[{u:'salDia',v:-1}],hum:2,provas:['recibo']}},
  {id:'nao',t:'Dizer que não dá e pedir a outro',ef:{hum:-4},varia:[{p:.6,txt:'Outra pessoa topou.'},{p:.4,txt:'Ninguém topou. O caixa é seu hoje.',ef:{semDono:1}}]}],
 porque:'Combinado escrito evita briga: na hora da dúvida, cada lado precisa provar o que diz. Mensagem guardada também ajuda.',
 selo:'provas',fonte:[clt('art. 818')],ok:true},

{id:'cobrir_recusou',grupo:'cobrir',titulo:'{Ele} disse não',
 gatilho:{txt:'Veio de "Cobre o caixa hoje?" com humor baixo',cond:{veioDe:'cobrir_hoje'}},
 de:'{nome}',recado:'Meu contrato não é para mexer com dinheiro. Prefiro não ir.',
 processo:{motivo:'punicao',valor:[{u:'salMes',v:1}]},
 escolhas:[
  {id:'ouve',t:'Aceitar e perguntar o motivo',txt:'A conversa ficou aberta, e hoje o caixa é com você.',ef:{hum:5,semDono:1},depois:[{dias:2,txt:'{quem}, {dataEscolha}: você perguntou o motivo. {Ele} já pagou diferença de caixa em outro emprego.',ef:{hum:4}}]},
  {id:'adv',t:'Dar advertência por escrito',ef:{hum:-16,humEq:-5,provas:['advertencia']},risco:.12,varia:[
    {p:.5,txt:'{Ele} assinou e não falou mais nada.'},{p:.5,txt:'{Ele} não assinou e guardou uma cópia.',ef:{contra:['anotacao']},risco:.08}]},
  {id:'treina',t:'Oferecer treino e tentar outro dia',txt:'O treino custa agora, e hoje o caixa fica com você.',ef:{din:[{u:'fixo',v:-120}],hum:3,semDono:1},depois:[{dias:3,txt:'{quem}, {dataEscolha}: você ofereceu treino. {Ele} topou aprender o caixa.',ef:{hum:4,sabeCobrir:1}}]},
  {id:'perg',t:'Perguntar ao advogado',consulta:'advogado',resposta:'Se o serviço foge do combinado, a punição pode cair. Se é compatível, a recusa pesa contra a pessoa.',volta:1}],
 porque:'Recusar ordem justa pode ser indisciplina, mas ninguém é obrigado a fazer serviço alheio ao contrato. O contrato e o costume decidem.',
 selo:'provas',fonte:[clt('arts. 456, 482 (h) e 483 (a)')],ok:true},

{id:'cobrir_ferias',grupo:'cobrir',titulo:'Cobrindo as férias',
 espera:'férias na escala',gatilho:{txt:'Alguém sai de férias (30 dias) e um colega de salário menor assume o lugar',cond:{ferias:1,colegaGanhaMenos:1}},
 de:'{colega}',recado:'Vou ficar no lugar de {ausente} o mês todo. Meu salário muda?',
 processo:{motivo:'substituicao',valor:[{u:'difMes',v:1}]},
 escolhas:[
  {id:'paga',t:'Pagar o salário de {ausente} no mês',txt:'O mês ficou mais caro, e o recibo prova o pagamento.',ef:{din:[{u:'difMes',v:-1}],hum:8,provas:['recibo']}},
  {id:'nao',t:'Dizer que é só um quebra-galho',txt:'Você economizou, mas a diferença pode ser cobrada depois.',ef:{hum:-9},risco:.18,depois:[{dias:30,txt:'{quem}, {dataEscolha}: você disse que era só um quebra-galho. {Ele2} anotou os dias que cobriu.',ef:{hum:-4,contra:['anotacao']}}]},
  {id:'reveza',t:'Revezar entre os colegas',txt:'O trabalho foi dividido, mas cada troca traz mais erro.',ef:{humEq:-3,erros:1,provas:['ponto']},risco:.06,depois:[{dias:5,txt:'{quem}, {dataEscolha}: você resolveu revezar. Cada dia uma pessoa {posto}: mais fila e mais erro.',ef:{rep:-.05}}]},
  {id:'perg',t:'Perguntar ao contador',consulta:'contador',resposta:'Férias não é eventual. Enquanto cobrir, a pessoa recebe o salário de quem saiu.',volta:1}],
 porque:'Quando a substituição não é eventual, como nas férias, quem cobre tem direito ao salário de quem saiu enquanto ela durar.',
 selo:'firme',fonte:[F.s159,F.cct('cláusula 9ª, parágrafo único')],ok:true},

{id:'cobrir_fixo',grupo:'cobrir',titulo:'Já virou o caixa da loja',
 gatilho:{txt:'A mesma pessoa cobriu o caixa em 6 ou mais dias (férias não contam), ou a vaga do caixa está aberta e essa pessoa ficou nela',cond:{funcao:'caixa',algum:[{diasCobrindo:6},{vagaAberta:1,ocupaVaga:1}]}},
 de:'{nome}',recado:'Toda hora eu cubro o caixa. No papel ainda sou {funcao}.',
 processo:{motivo:'desvio',valor:[{u:'difMes',v:12}],prazoDias:[30,90]},
 escolhas:[
  {id:'muda',t:'Mudar cargo e salário no papel',txt:'A folha subiu, e o papel agora mostra o que é feito.',ef:{din:[{u:'difMes',v:-1}],salario:'funcaoNova',hum:12,humEq:-2,provas:['aditivo']}},
  {id:'volta',t:'Devolver à função antiga',txt:'O caixa ficou vago, e os dias cobertos não se apagam.',ef:{hum:-7,vagaAberta:1},risco:.08,depois:[{dias:3,txt:'{quem}, {dataEscolha}: você mandou voltar à função de {funcao}. {Ele} lembra do tempo no caixa.',ef:{hum:-3,contra:['anotacao']}}]},
  {id:'promete',t:'Pedir paciência até o mês que vem',txt:'Você ganhou tempo, mas deixou uma promessa por escrito.',ef:{hum:3,contra:['mensagem']},risco:.15,depois:[{dias:30,txt:'{quem}, {dataEscolha}: você pediu paciência. O mês passou e nada mudou.',ef:{hum:-14},risco:.2}]},
  {id:'perg',t:'Perguntar ao advogado',consulta:'advogado',resposta:'Rotina em outra função dá pedido de diferença. Mude por escrito, com o aceite da pessoa.',volta:1}],
 porque:'Mudar a função exige acordo, sem prejuízo. Na convenção daqui, quem substitui por mais de 60 dias ganha o salário do outro; antes disso, depende das provas.',
 selo:'provas',fonte:[clt('art. 468'),F.cct('cláusulas 9ª e 10ª'),F.s159,F.acum],ok:true},

/* ============ O PROCESSO: serve para qualquer motivo ============ */
{id:'proc_chegou',grupo:'processo',titulo:'Chegou uma notificação',
 aoAbrir:{audiencia:6},
 gatilho:{txt:'O sorteio do risco acumulado deu processo. Só até 2 anos (730 dias) depois da saída',cond:{sorteioProcesso:1}},
 de:'Justiça do Trabalho',recado:'{nome} entrou com processo. A audiência é daqui a 6 dias.',
 mostra:'Origem: o que aconteceu no dia {diaOrigem}.',
 escolhas:[
  {id:'adv',t:'Contratar advogado',txt:'Custou mais agora, e a defesa ficou mais forte.',ef:{din:[{u:'contaProc',v:-.12,min:300}],defesa:.15},depois:[{dias:1,vai:'proc_provas'}]},
  {id:'so',t:'Ir sem advogado',txt:'Você economizou, mas a defesa ficou mais fraca.',ef:{},depois:[{dias:1,vai:'proc_provas'}]},
  {id:'propoe',so1:1,t:'Propor acordo antes da audiência',ef:{hum:2},varia:[
    {p:.4,txt:'{Ele} aceitou metade, e o juiz aprovou.',ef:{din:[{u:'contaProc',v:-.5}]},fim:'acordo'},{p:.6,txt:'{Ele} prefere falar com o juiz.',vai:'proc_chegou'}]},
  {id:'ignora',t:'Deixar para ver no dia',txt:'Nada foi pago hoje, mas a audiência continua marcada.',ef:{},depois:[{quando:'audiencia',txt:'{quem}, {dataEscolha}: você deixou a audiência para ver no dia. Era hoje, e ninguém foi.',vai:'proc_revelia'}]}],
 porque:'O trabalhador tem até 2 anos depois de sair para entrar com ação e cobra os últimos 5 anos. Quem é chamado precisa ir ou mandar um representante.',
 selo:'firme',fonte:[clt('arts. 11, 791, 841 e 843')],ok:true},

{id:'proc_provas',grupo:'processo',titulo:'O que você tem guardado?',
 gatilho:{txt:'1 dia depois da notificação',cond:{veioDe:'proc_chegou'}},
 de:'{defensor}',recado:'Preciso de papel e de gente que viu. O que você tem?',
 mostra:'Lista só o que foi guardado de verdade, em duas partes: ajuda e pesa contra.',
 escolhas:[
  {id:'junta',t:'Entregar tudo, até o que pesa contra',txt:'O juiz verá tudo, inclusive o que pesa contra você.',ef:{defesa:.05,usaProvas:'todas'},depois:[{quando:'audiencia',vai:'proc_audiencia'}]},
  {id:'sobom',precisa:'contra',t:'Entregar só o que ajuda',ef:{usaProvas:'boas'},depois:[{quando:'audiencia',vai:'proc_audiencia'}],varia:[{p:.5,txt:'Ninguém notou o que faltou, desta vez.'},{p:.5,txt:'O outro lado mostrou o que faltava.',ef:{defesa:-.2}}]},
  {id:'test',t:'Chamar alguém da equipe para contar',ef:{humEq:-3,usaProvas:'todas'},depois:[{quando:'audiencia',vai:'proc_audiencia'}],varia:[{p:.7,txt:'A testemunha confirmou a sua versão.',ef:{defesa:.15}},{p:.3,txt:'A testemunha contou o que viu, e não ajudou você.',ef:{defesa:-.1}}]},
  {id:'refaz',t:'Fazer agora os papéis que faltam',txt:'Os papéis foram feitos hoje, e a data pode ser conferida.',ef:{defesa:-.35},depois:[{quando:'audiencia',txt:'{quem}, {dataEscolha}: você fez papéis novos. A data não batia, e o juiz deixou de acreditar em você.',ef:{rep:-.1},vai:'proc_audiencia'}]}],
 porque:'Quem pede prova o que alega; a empresa prova o que apresenta em defesa, como pagamento. Papel feito depois pode virar um problema maior.',
 selo:'provas',fonte:[clt('art. 818')],ok:true},

{id:'proc_audiencia',grupo:'processo',titulo:'O juiz propõe um acordo',
 gatilho:{txt:'No dia da audiência',cond:{diaAudiencia:1}},
 de:'Juiz',recado:'Antes de começar: existe chance de acordo entre vocês?',
 escolhas:[
  {id:'metade',t:'Oferecer metade: {parcelas}',ef:{},varia:[{p:.55,txt:'{Ele} aceitou, e o juiz aprovou.',ef:{din:[{u:'contaProc',v:-.5}],parcelas:4},fim:'acordo'},{p:.45,txt:'{Ele} quer mais.',vai:'proc_final'}]},
  {id:'cheio',t:'Oferecer um pouco mais e encerrar',txt:'Acordo assinado: custou mais, e o caso terminou aqui.',ef:{din:[{u:'contaProc',v:-.6}]},fim:'acordo'},
  {id:'segue',t:'Não oferecer e seguir',txt:'O caso continua, com chance de pagar menos ou mais.',ef:{},vai:'proc_final'},
  {id:'perg',t:'Pedir um minuto com o advogado',consulta:'advogado',precisa:'advogado',resposta:'Sem papel, metade é um bom negócio. Com papel, dá para seguir.',volta:1}],
 porque:'O juiz é obrigado a propor acordo no começo da audiência e de novo no fim. Sem acordo, vem a decisão.',
 selo:'firme',fonte:[clt('arts. 846 e 850')],ok:true},

{id:'proc_final',grupo:'processo',titulo:'Última chance de acordo',
 gatilho:{txt:'Depois das testemunhas, no mesmo dia',cond:{veioDe:'proc_audiencia'}},
 de:'Juiz',recado:'Ouvi os dois lados. Última chance: acordo ou decisão?',
 escolhas:[
  {id:'acordo',t:'Fechar por um valor maior',txt:'Acordo assinado: custou mais, e o caso terminou aqui.',ef:{din:[{u:'contaProc',v:-.7}]},fim:'acordo'},
  {id:'decide',t:'Esperar a decisão',txt:'Agora é com o juiz. A decisão sai em 4 dias.',ef:{},depois:[{dias:4,sentenca:1}]},
  {id:'baixa',t:'Fazer uma oferta bem baixa',ef:{},varia:[{p:.2,txt:'{Ele} cansou e aceitou.',ef:{din:[{u:'contaProc',v:-.25}]},fim:'acordo'},{p:.8,txt:'{Ele} recusou, e o juiz não gostou.',ef:{defesa:-.15},depois:[{dias:4,sentenca:1}]}]}],
 porque:'Acordo troca uma dúvida por um valor certo. Na decisão, quem perde também pode pagar de 5% a 15% ao advogado do outro lado.',
 selo:'firme',fonte:[clt('arts. 791-A e 850')],ok:true},

{id:'proc_revelia',grupo:'processo',titulo:'Você não foi',
 gatilho:{txt:'O dia da audiência passou sem dono nem representante',cond:{faltouAudiencia:1}},
 de:'Justiça do Trabalho',recado:'A loja não apareceu. O caso segue sem a sua versão.',
 escolhas:[
  {id:'paga',t:'Pagar o que foi pedido',txt:'O pedido inteiro virou conta da loja.',ef:{din:[{u:'contaProc',v:-1}]},fim:'perdeu'},
  {id:'parcela',t:'Pedir para parcelar: {parcelas}',txt:'Cabe melhor no mês, mas o total ficou 10% maior.',ef:{din:[{u:'contaProc',v:-1.1}],parcelas:6},fim:'perdeu'},
  {id:'recorre',t:'Pagar advogado para tentar reverter',ef:{din:[{u:'contaProc',v:-.12,min:300}]},varia:[{p:.15,txt:'Você provou que não podia se mover naquele dia. Há nova data.',ef:{audiencia:6},depois:[{quando:'audiencia',vai:'proc_audiencia'}]},{p:.85,txt:'O motivo não convenceu.',ef:{din:[{u:'contaProc',v:-1.1}]},fim:'perdeu'}]}],
 porque:'Quando a empresa falta e não manda ninguém, o que o trabalhador disse sobre os fatos passa a valer, com poucas exceções.',
 selo:'firme',fonte:[clt('art. 844'),F.s122],ok:true},

/* ============ 2. AS 12 DO ARNOLD JR. (4, 7 e 9 primeiro) ============ */
{id:'bolsa',n:4,grupo:'jr',titulo:'Olhar a bolsa na saída',
 espera:'contagem do estoque com sumiço',gatilho:{txt:'Sumiu estoque: a contagem deu menor em 2 dias seguidos',cond:{sumiuEstoque:2}},
 de:'{gerente}',recado:'Sumiu queijo de novo. Posso olhar as bolsas na saída?',
 processo:{motivo:'danoMoral',valor:[{u:'salMes',v:2}]},
 escolhas:[
  {id:'todos',t:'Olhar todas, sem tocar, até a minha',txt:'A regra valeu para todos, mas a equipe ficou incomodada.',ef:{humEq:-4,provas:['conversa']},depois:[{dias:3,txt:'{gerente}, {dataEscolha}: você olhou todas as bolsas. Ninguém levava nada: o erro era na contagem.',ef:{humEq:-2}}]},
  {id:'um',t:'Olhar só a de quem eu desconfio',txt:'Uma pessoa foi exposta e pode cobrar isso na Justiça.',ef:{hum:-18,humEq:-6},risco:.25},
  {id:'mexe',t:'Pedir ao gerente para revirar tudo',txt:'A equipe se sentiu invadida, e o risco de processo subiu.',ef:{humEq:-14},risco:.35},
  {id:'conta',t:'Contar o estoque a dois todo dia',txt:'Toma tempo todo dia, mas mostra onde o estoque some.',ef:{din:[{u:'fixo',v:-80}],humEq:1,provas:['conferencia'],tempo:1},depois:[{dias:2,txt:'{gerente}, {dataEscolha}: você passou a contar a dois. O queijo saía a mais em cada lanche.',ef:{economia:1}}]}],
 porque:'Olhar bolsas é aceito quando é só visual, igual para todos e sem tocar nem constranger. Escolher uma pessoa ou mexer nas coisas muda tudo.',
 selo:'provas',fonte:[F.temas],ok:'resumo'},

{id:'mico',n:7,grupo:'jr',titulo:'Prenda para quem vende menos',
 espera:'meta de vendas da equipe',gatilho:{txt:'Meta do dia perdida 2 vezes e há gerente ou 4 pessoas na equipe',cond:{metaPerdida:2,equipe:4}},
 de:'{gerente}',recado:'Quem vender menos dança na frente dos clientes. Anima, né?',
 processo:{motivo:'danoMoral',valor:[{u:'salMes',v:4}]},
 escolhas:[
  {id:'deixa',t:'Deixar, é só brincadeira',txt:'Vendeu um pouco mais, mas a brincadeira expôs alguém.',ef:{vendas:.03,humEq:-10,rep:-.05},risco:.25,depois:[{dias:3,txt:'{gerente}, {dataEscolha}: você deixou a prenda. Um cliente filmou, e a pessoa pediu para ir embora mais cedo.',ef:{hum:-20,rep:-.15,contra:['video']}}]},
  {id:'premia',t:'Trocar por prêmio em dinheiro',txt:'Custou dinheiro, e a equipe animou sem passar vergonha.',ef:{din:[{u:'fixo',v:-150}],vendas:.03,humEq:6},depois:[{quando:'mes',txt:'{gerente}, {dataEscolha}: você trocou a prenda por prêmio. A equipe já conta com o dinheiro todo mês.',ef:{humEq:-1}}]},
  {id:'quadro',t:'Só pôr o ranking na parede',txt:'Vendeu um pouco mais, mas a comparação incomodou a equipe.',ef:{vendas:.02,humEq:-6},risco:.08},
  {id:'junto',t:'Cancelar e rever a meta com a equipe',txt:'A venda caiu um pouco, e a gerência não gostou.',ef:{vendas:-.02,humEq:5,humGer:-6}}],
 porque:'Cobrar meta pode; expor a pessoa ao ridículo, não. Humilhação no trabalho já gerou indenização, e o empregado pode até encerrar o contrato por isso.',
 selo:'provas',fonte:[clt('art. 483 (e)'),F.meta],ok:'resumo'},

{id:'banco',n:9,grupo:'jr',titulo:'Leva o dinheiro ao banco?',
 espera:'ida ao banco com o dinheiro do caixa',gatilho:{txt:'O dono está fora da loja e o caixa passou de R$ 3.000',cond:{donoFora:1,caixaMaiorQue:3000}},
 de:'{nome}',recado:'O caixa está cheio. Quer que eu leve o dinheiro ao banco?',
 processo:{motivo:'transporteValores',valor:[{u:'salMes',v:3}]},
 escolhas:[
  {id:'leva',t:'Pode levar, é aqui perto',ef:{hum:-3,contra:['mensagem']},risco:.22,varia:[{p:.93,txt:'Deu tudo certo desta vez.'},{p:.07,txt:'Assaltaram {nome} no caminho. {Ele} está bem, mas com muito medo.',ef:{caixa:0,hum:-25},risco:.4}]},
  {id:'eu',t:'Guardar no cofre e eu levo',txt:'O cofre custou, e você saiu da loja para ir ao banco.',ef:{din:[{u:'fixo',v:-350}],semDono:1,cofre:1}},
  {id:'empresa',t:'Contratar uma empresa de coleta',txt:'Vira gasto todo mês, e ninguém da equipe carrega dinheiro.',ef:{din:[{u:'fixo',v:-280}]},repete:'mes'},
  {id:'troco',t:'Mandar só uma parte, valor pequeno',txt:'O valor é menor, mas o risco no caminho continua.',ef:{hum:-2},risco:.18}],
 porque:'Mandar quem não é da área transportar valores gera indenização, em qualquer tipo de empresa. O acórdão cita decisão de que valor pequeno não afasta o direito.',
 selo:'firme',fonte:[F.t61,F.temas],ok:'resumo'},

{id:'freela',n:1,grupo:'jr',titulo:'O freela de toda semana',
 gatilho:{txt:'A mesma pessoa veio como diarista em 15 dias de trabalho num mês',cond:{diaristaNoMes:15}},
 de:'{diarista}',recado:'Venho de terça a sábado, das 12h às 18h. Vai me registrar?',
 processo:{motivo:'vinculo',valor:[{u:'salMes',v:4}]},
 escolhas:[
  {id:'registra',t:'Registrar a partir de agora',txt:'Agora há contrato, mas as semanas passadas ficaram em aberto.',ef:{din:[{u:'fixo',v:-250}],contrata:1,hum:12,provas:['contrato']},risco:.08,depois:[{dias:10,txt:'{quem}, {dataEscolha}: você registrou só a partir dali. O contrato novo não apaga as semanas anteriores.'}]},
  {id:'acerta',t:'Registrar desde o começo e acertar',txt:'Custou mais agora, e o tempo passado entrou na conta.',ef:{din:[{u:'fixo',v:-250},{u:'salMes',v:-.3}],contrata:1,hum:14,provas:['contrato','recibo']}},
  {id:'segue',t:'Continuar pagando por dia',txt:'Nada mudou no bolso, mas o risco cresce a cada semana.',ef:{hum:-8},risco:.3,depois:[{dias:21,txt:'{quem}, {dataEscolha}: você continuou pagando por dia. {Ele} guardou os comprovantes de cada semana.',ef:{contra:['anotacao']},risco:.1}]},
  {id:'solto',t:'Chamar só em dia cheio, se quiser vir',txt:'Você gasta menos, mas pode faltar gente em dia cheio.',ef:{hum:-10,diarista:-1},risco:.06,depois:[{dias:2,txt:'{quem}, {dataEscolha}: você passou a chamar só em dia cheio. Hoje {ele} não pôde vir, e a loja encheu.',ef:{rep:-.05}}]}],
 porque:'Trabalho contínuo, pago e com ordens é emprego, mesmo com nome de freela. Um garçom de terça a sábado ganhou; outro, que podia recusar chamados, perdeu.',
 selo:'provas',fonte:[clt('art. 3º'),F.freeS,F.freeN],ok:'resumo'},

{id:'chapa17',n:2,grupo:'jr',titulo:'17 anos e quer a chapa',
 espera:'idade da equipe e ajudante menor de 18',gatilho:{txt:'Há ajudante menor de 18 na equipe e falta chapeiro',cond:{menor:1,faltaChapeiro:1}},
 de:'{nome}',recado:'O chapeiro faltou. Eu sei fazer hambúrguer, posso ajudar?',
 processo:{motivo:'menor',valor:[{u:'fixo',v:10000}],fiscal:1},
 escolhas:[
  {id:'luva',t:'Deixar, com luva e avental',ef:{hum:5},risco:.3,varia:[{p:.9,txt:'Os pedidos saíram no tempo.'},{p:.1,txt:'Queimou a mão. Leve ao atendimento agora.',ef:{hum:-10,rep:-.1},risco:.4}]},
  {id:'eu',t:'Eu na chapa, {ele} no salão',txt:'O salão ganhou ajuda, e a chapa ficou com você.',ef:{hum:2,semDono:1}},
  {id:'para',t:'Tirar o burger do cardápio hoje',txt:'Ninguém se arriscou, mas a venda de hoje caiu.',ef:{vendas:-.2}},
  {id:'diar',t:'Chamar um diarista adulto',txt:'Custou uma diária, e a chapa ficou com gente adulta.',ef:{din:[{u:'salDia',v:-1.35}],hum:-1}}],
 porque:'Menor de 18 não pode fazer trabalho perigoso ou insalubre. O Ministério Público do Trabalho inclui chapa e fritadeira, pelo risco de corte e queimadura.',
 selo:'firme',fonte:[clt('art. 405, I'),F.tip,F.mpt1,F.mpt2],ok:'resumo'},

{id:'banheiro',n:3,grupo:'jr',titulo:'Rodízio do banheiro',
 espera:'banheiro e limpeza',gatilho:{txt:'Mais de 60 clientes por dia e limpeza feita pela equipe',cond:{clientesDia:60}},
 de:'{nome}',recado:'Limpo o banheiro dos clientes todo dia. Isso não paga a mais?',
 processo:{motivo:'insalubridade',valor:[{u:'minMes',v:4.8}]},
 escolhas:[
  {id:'laudo',t:'Pagar uma avaliação técnica',ef:{din:[{u:'fixo',v:-700}],provas:['laudo'],hum:4},varia:[{p:.6,txt:'Deu direito ao adicional.',ef:{adicional:.4,hum:6}},{p:.4,txt:'Aqui não deu direito.',ef:{hum:-4}}]},
  {id:'terceira',t:'Contratar limpeza de fora',txt:'Vira gasto todo mês, e a equipe saiu da limpeza.',ef:{din:[{u:'fixo',v:-900}],humEq:5},repete:'mes'},
  {id:'reveza',t:'Dividir entre todos e pronto',txt:'Ninguém recebeu a mais, e agora todos podem reclamar.',ef:{humEq:-5},risco:.2},
  {id:'luva',t:'Dar luvas e produto melhor',txt:'Protege melhor, mas a dúvida do adicional continua.',ef:{din:[{u:'fixo',v:-90}],hum:2},risco:.12}],
 porque:'Limpar banheiro público de grande circulação pode dar adicional de 40% do mínimo. O que é "grande" se discute caso a caso, com perícia.',
 selo:'provas',fonte:[F.s448,clt('arts. 192 e 195')],ok:'resumo'},

{id:'sobras',n:5,grupo:'jr',titulo:'Levou as sobras',
 espera:'lanche pronto que sobra no fim do dia',gatilho:{txt:'Sobrou lanche pronto no fim do dia 2 vezes',cond:{sobraPronta:2}},
 de:'{gerente}',recado:'{O} {nome} levou dois lanches que iam para o lixo. E agora?',
 processo:{motivo:'justaCausa',valor:[{u:'rescisao',v:1},{u:'salMes',v:3}]},
 escolhas:[
  {id:'justa',t:'Demitir por justa causa',txt:'A acusação é pesada, e a loja vai precisar provar.',ef:{demite:'justa',humEq:-14},risco:.4},
  {id:'regra',t:'Conversar e criar regra por escrito',txt:'A regra ficou clara e vale para todos daqui para a frente.',ef:{hum:3,humEq:2,provas:['conversa']},depois:[{dias:2,txt:'{quem}, {dataEscolha}: você criou a regra das sobras. Agora todos querem levar.',ef:{din:[{u:'fixo',v:-60}]}}]},
  {id:'adv',t:'Advertir por escrito',txt:'Ficou registrado, mas a equipe achou pesado para uma sobra.',ef:{hum:-10,humEq:-3,provas:['advertencia']},risco:.05},
  {id:'deixa',t:'Fingir que não viu',txt:'O dia seguiu, mas ninguém sabe se pode ou não pode.',ef:{hum:1},depois:[{dias:4,txt:'{quem}, {dataEscolha}: você fingiu que não viu. Hoje saiu um lanche que não era sobra.',ef:{din:[{u:'fixo',v:-40}]}}]}],
 porque:'A punição precisa caber na falta, e a mesma falta não se pune duas vezes. Um tribunal cancelou a justa causa de quem bebeu o resto de um suco.',
 selo:'provas',fonte:[F.suco,clt('art. 482')],ok:'resumo'},

{id:'hamburguer',n:6,grupo:'jr',titulo:'Todo dia hambúrguer?',
 espera:'refeição da equipe',gatilho:{txt:'A equipe come lanche da casa há 10 dias',cond:{comeLanche:10}},
 de:'{nome}',recado:'Todo dia hambúrguer no almoço? Queria comida de verdade.',
 processo:{motivo:'refeicao',valor:[{u:'refMes',v:3}]},
 escolhas:[
  {id:'marmita',t:'Pagar marmita para a equipe',txt:'Vira gasto todo mês, e a equipe come melhor.',ef:{din:[{u:'refMes',v:-1}],humEq:9},repete:'mes'},
  {id:'segue',t:'Manter o lanche, é de graça',txt:'Você economizou, mas o vale pode ser cobrado depois.',ef:{humEq:-6},risco:.12},
  {id:'varia',t:'Variar com salada e natural',txt:'O prato melhorou, mas ainda pode não valer como refeição.',ef:{din:[{u:'fixo',v:-120}],humEq:2},risco:.06,repete:'mes'},
  {id:'perg',t:'Perguntar ao contador',consulta:'contador',resposta:'Aqui, sem dar refeição, é vale por dia. E refeição é arroz, feijão, salada e carne.',volta:1}],
 porque:'A convenção daqui pede refeição (arroz, feijão, salada, carne) ou vale de R$ 25,78 por dia, valor de 2026. Se o lanche serve no lugar, a Justiça ainda discute.',
 selo:'convencao',fonte:[F.cct('cláusula 20ª'),F.t205],ok:true},

{id:'gravida',n:8,grupo:'jr',titulo:'Grávida e quer sair',
 espera:'gravidez contada pela funcionária',gatilho:{txt:'Funcionária que contou a gravidez, com humor abaixo de 40',cond:{mulher:1,gravida:1,humorMenor:40}},
 de:'{nome}',recado:'Estou grávida e muito cansada. Acho que vou pedir para sair.',
 processo:{motivo:'gestante',valor:[{u:'salMes',v:9}]},
 escolhas:[
  {id:'aceita',t:'Aceitar a carta e desejar sorte',txt:'Sem a assistência do sindicato, a saída pode ser anulada.',ef:{demite:'pedido'},risco:.35},
  {id:'ajusta',t:'Ajustar horário e tarefas, e esperar',txt:'O serviço anda mais devagar, e ela ficou mais tranquila.',ef:{hum:14,humEq:3,ritmo:-.2}},
  {id:'sind',t:'Marcar o sindicato para orientar ela',ef:{din:[{u:'fixo',v:-60}],hum:5,provas:['sindicato']},varia:[{p:.6,txt:'Ela conversou, pensou e decidiu ficar.',ef:{hum:8}},{p:.4,txt:'Ela confirmou a saída, com assistência.',ef:{demite:'pedido'}}]},
  {id:'perg',t:'Perguntar ao advogado',consulta:'advogado',resposta:'Ela tem emprego garantido. Pedido sem assistência do sindicato pode ser anulado.',volta:1}],
 porque:'A gestante tem o emprego protegido. O pedido de demissão dela só vale com a assistência do sindicato ou da autoridade competente.',
 selo:'firme',fonte:[F.temas,clt('arts. 391-A e 500')],ok:'resumo'},

{id:'fgts',n:10,grupo:'jr',titulo:'O FGTS atrasou',
 gatilho:{txt:'Saldo menor que a guia do FGTS no dia 20',cond:{diaDoFgts:1,saldoMenorQueGuia:1}},
 de:'{contador}',recado:'Faltou dinheiro para o FGTS deste mês. Pago ou deixo atrasar?',
 processo:{motivo:'rescisaoIndireta',valor:[{u:'rescisao',v:1}]},
 escolhas:[
  {id:'paga',t:'Pagar e atrasar o fornecedor',txt:'O FGTS ficou em dia, mas a entrega de hoje não vem.',ef:{fgts:1,fiado:1,estoque:-1}},
  {id:'mes',t:'Atrasar só este mês',txt:'Sobrou dinheiro hoje, mas a guia volta com multa e juros.',ef:{fgtsDivida:1,contra:['extrato']},risco:.08,depois:[{dias:30,txt:'Contas da loja, {dataEscolha}: você atrasou o FGTS. A guia voltou com multa de 10%, juros e mais um mês para pagar.',ef:{fgtsMulta:.1,humEq:-3}}]},
  {id:'sempre',t:'Deixar para quando sobrar',txt:'A dívida cresce, e a equipe pode ver o atraso no celular.',ef:{fgtsDivida:1,contra:['extrato']},risco:.25,depois:[{dias:45,txt:'Contas da loja, {dataEscolha}: você deixou o FGTS para quando sobrar. A equipe olhou o extrato no celular.',ef:{humEq:-15},risco:.15}]},
  {id:'reserva',t:'Usar a reserva de 13º e férias',txt:'O FGTS foi pago, mas a reserva de 13º e férias diminuiu.',ef:{reserva:-1},depois:[{dias:8,txt:'Contas da loja, {dataEscolha}: você usou a reserva no FGTS. As férias chegaram, e o dinheiro saiu do caixa.',ef:{din:[{u:'fgtsMes',v:-1}]}}]}],
 porque:'O FGTS vence no dia 20. Não depositar, ou depositar errado, já basta para o empregado sair com os direitos de quem foi demitido sem justa causa.',
 selo:'firme',fonte:[F.temas,F.fgts,clt('art. 483 (d)')],ok:'resumo'},

{id:'horaextra',n:11,grupo:'jr',titulo:'Cortar a hora extra de sempre',
 espera:'hora extra',gatilho:{txt:'Pessoa com hora extra em quase todos os dias há 1 ano, e o dono corta custo',cond:{horaExtraDias:365}},
 de:'{nome}',recado:'Faço hora extra há mais de um ano. Vai cortar assim, do nada?',
 processo:{motivo:'horaExtra',valor:[{u:'salMes',v:.4}]},
 escolhas:[
  {id:'corta',t:'Cortar tudo e pagar a indenização',txt:'Custou agora, e a folha dos próximos meses ficou menor.',ef:{din:[{u:'salMes',v:-.3}],folha:-.15,hum:-6,provas:['recibo']}},
  {id:'seco',t:'Cortar tudo e não pagar nada',txt:'A folha caiu, mas a indenização pode ser cobrada depois.',ef:{folha:-.15,hum:-16,contra:['horario']},risco:.22},
  {id:'metade',t:'Cortar só a metade',txt:'A folha caiu um pouco, mas a parte cortada pode ser cobrada.',ef:{folha:-.08,hum:-7},risco:.14},
  {id:'mantem',t:'Manter como está',txt:'Nada mudou na folha, e o cansaço continua.',ef:{hum:3,cansaco:1}}],
 porque:'Quem fez hora extra com frequência por 1 ano ou mais tem indenização quando ela é cortada, no todo ou em parte: 1 mês das horas cortadas por ano.',
 selo:'firme',fonte:[F.s291],ok:'resumo'},

{id:'papeis',n:12,grupo:'jr',titulo:'Pagou, mas esqueceu os papéis',
 gatilho:{txt:'2 dias depois de uma saída paga',cond:{saiuHa:2}},
 de:'{nome}',recado:'O dinheiro caiu, obrigado. E os papéis para o meu seguro?',
 processo:{motivo:'multaPrazo',valor:[{u:'salMes',v:1}]},
 escolhas:[
  {id:'hoje',t:'Parar tudo e resolver hoje',txt:'Você perdeu tempo de loja, e os papéis saíram no prazo.',ef:{semDono:1,provas:['recibo']}},
  {id:'contador',t:'Pedir urgência ao contador',txt:'Custou a urgência, e os papéis saíram no prazo.',ef:{din:[{u:'fixo',v:-120}],provas:['recibo']}},
  {id:'semana',t:'Ver isso quando der tempo',txt:'O prazo continua correndo, e a multa é de um salário.',ef:{},depois:[{dias:9,txt:'{quem}, {dataEscolha}: você deixou os papéis para depois. Passou do prazo, e a multa é de um salário.',ef:{din:[{u:'salMes',v:-1}]}}]},
  {id:'busca',t:'Mandar buscar com o contador',txt:'Você não gastou tempo, mas o papel pode não chegar no prazo.',ef:{rep:-.02},risco:.12}],
 porque:'O prazo de 10 dias vale para o dinheiro e também para os documentos. Pagar em dia e atrasar os papéis gera multa de um salário.',
 selo:'firme',fonte:[F.t127,clt('art. 477, §§ 6º e 8º')],ok:'resumo'},

/* ============ 3. O FUNCIONÁRIO PROVOCA UMA DECISÃO ============ */
{id:'promo',grupo:'provoca',titulo:'Quero crescer',
 gatilho:{txt:'Nível 3 ou mais, humor 60 ou mais e 90 dias sem aumento. Sinais 3 dias antes: rende mais e cobre colega',cond:{nivel:3,humorMaior:60,diasSemAumento:90},sinais:['Chegou mais cedo','Cobriu uma falta sem pedir nada']},
 de:'{nome}',recado:'Já treino os novatos e fecho a loja. Dá para virar encarregad{o}?',
 processo:{motivo:'desvio',valor:[{u:'difMes',v:12}]},
 escolhas:[
  {id:'sobe',t:'Promover, com salário no papel',txt:'A folha subiu, e o cargo novo está no papel.',ef:{salario:1.15,hum:16,provas:['aditivo']},depois:[{dias:1,vai:'promo_outros'}]},
  {id:'meta',so1:1,t:'Dar meta e data para decidir',txt:'Você não gastou nada hoje, mas agora há data para responder.',ef:{hum:4,provas:['meta']},depois:[{dias:30,txt:'{quem}, {dataEscolha}: você combinou meta e data. O dia chegou, e {ele} cumpriu. E agora?',vai:'promo'}]},
  {id:'semgrana',t:'Dar o cargo agora, o salário depois',txt:'A loja ganhou ajuda, mas a promessa ficou por escrito.',ef:{hum:6,contra:['mensagem']},risco:.15,depois:[{dias:35,txt:'{quem}, {dataEscolha}: você deixou o salário para depois. {Ele} faz o serviço novo com o salário antigo.',ef:{hum:-18},risco:.15}]},
  {id:'nao',t:'Dizer não e explicar o motivo',txt:'A conversa foi franca, mas a vontade de sair pode aparecer.',ef:{hum:-8},depois:[{dias:10,varia:[{p:.7,txt:'{quem}, {dataEscolha}: você disse não e explicou. {Ele} não gostou, mas respeitou a franqueza.',ef:{hum:4}},{p:.3,txt:'{quem}, {dataEscolha}: você disse não e explicou. {Ele} recebeu proposta de outra loja.',ef:{pedeSair:1}}]}]}],
 porque:'Cargo novo pede salário combinado e escrito. Dar a função sem o salário abre espaço para cobrar a diferença depois.',
 selo:'provas',fonte:[clt('art. 468'),F.s159],ok:'resumo'},

{id:'promo_outros',grupo:'provoca',titulo:'E eu?',
 gatilho:{txt:'1 dia depois de promover alguém, se há colega do mesmo nível. Aqui hum é o humor de {colega}',cond:{veioDe:'promo'}},
 de:'{colega}',recado:'{Ele} subiu e eu não? Estou aqui há mais tempo.',
 processo:{motivo:'equiparacao',valor:[{u:'difMes',v:12}]},
 escolhas:[
  {id:'motivo',t:'Mostrar os critérios que usei',ef:{},seTem:{provas:['meta','conversa'],sim:{txt:'{Ele2} viu a meta combinada e entendeu.',ef:{hum:2,provas:['conversa']}},nao:{txt:'Você não tinha nada anotado. Pareceu escolha de amigo.',ef:{hum:-6}}}},
  {id:'igual',t:'Dar o mesmo aumento para {ele2}',txt:'Resolveu com {ele2}, mas o resto da equipe quer saber.',ef:{salario:1.15,hum:12,humEq:-5}},
  {id:'segredo',t:'Pedir para não falar de salário',txt:'O assunto se espalhou, e a mensagem ficou guardada.',ef:{hum:-10,humEq:-6,contra:['mensagem']},risco:.04},
  {id:'plano',t:'Criar regra de promoção para todos',txt:'Custou tempo e dinheiro, e agora a regra vale para todos.',ef:{din:[{u:'fixo',v:-300}],hum:5,humEq:5,provas:['aditivo'],tempo:1}}],
 porque:'Mesma função e mesmo valor de trabalho pedem salário igual, sem diferença por sexo, etnia, idade ou origem. Função diferente pode ter salário diferente.',
 selo:'provas',fonte:[clt('art. 461')],ok:true},

{id:'corpo_mole',grupo:'provoca',titulo:'Atrasou de novo',
 gatilho:{txt:'Humor abaixo de 30: 3 atrasos em 10 dias. Em 1 de cada 3 casos há um problema em casa',cond:{humorMenor:30,atrasos:3},sinais:['Chegou 20 minutos depois','Deixou mesa suja','Ficou no celular']},
 de:'{gerente}',recado:'{O} {nome} está rendendo pouco e chegando atrasad{o}.',
 processo:{motivo:'justaCausa',valor:[{u:'rescisao',v:1}]},
 escolhas:[
  {id:'conversa',t:'Chamar para conversar em particular',ef:{tempo:1},varia:[
    {p:.35,txt:'A mãe {dele} está doente. {Ele} não sabia como contar.',ef:{hum:15}},
    {p:.35,txt:'{Ele} quer sair, mas recebendo tudo.',vai:'me_demite'},
    {p:.3,txt:'{Ele} prometeu melhorar.',ef:{hum:4},depois:[{dias:10,txt:'{quem}, {dataEscolha}: você conversou em particular. {Ele} melhorou por uns dias e voltou a atrasar.'}]}]},
  {id:'adv',t:'Advertir por escrito, com as datas',txt:'Ficou registrado com datas, e o clima esfriou.',ef:{hum:-9,provas:['advertencia','ponto']}},
  {id:'justa',t:'Demitir logo por justa causa',txt:'A acusação é pesada, e a loja vai precisar provar.',ef:{demite:'justa',humEq:-8},risco:.38},
  {id:'nada',t:'Não fazer nada por enquanto',txt:'O caso continua e pode piorar.',ef:{humEq:-5},depois:[{dias:3,txt:'{quem}, {dataEscolha}: você não fez nada. Mais alguém começou a atrasar.',ef:{humEq:-6}}]}],
 porque:'Desleixo repetido pode levar à justa causa, mas precisa de registro e de punição na medida. Suspensão acima de 30 dias vale como demissão sem motivo.',
 selo:'provas',fonte:[clt('arts. 474 e 482 (e)'),F.suco],ok:'resumo'},

{id:'me_demite',grupo:'provoca',titulo:'Me manda embora?',
 gatilho:{txt:'Veio de "Atrasou de novo", ou humor abaixo de 25 com mais de 90 dias de casa',cond:{humorMenor:25,diasCasa:90}},
 de:'{nome}',recado:'Não quero mais ficar. Dá para você me mandar embora?',
 escolhas:[
  {id:'acordo',t:'Propor a saída por acordo',ef:{din:[{u:'rescAcordo',v:-1}],demite:'acordo',provas:['recibo']},varia:[{p:.65,txt:'{Ele} aceitou.'},{p:.35,txt:'{Ele} quer o valor inteiro e o seguro.',ef:{cancela:1,hum:-5},vai:'devolve_multa'}]},
  {id:'dispensa',t:'Dispensar e pagar tudo',txt:'Custou a conta inteira, e a saída ficou resolvida.',ef:{din:[{u:'rescisao',v:-1}],demite:'sem',humEq:-3,provas:['recibo']},depois:[{dias:5,txt:'{quem}, {dataEscolha}: você dispensou e pagou tudo. Mais alguém pediu o mesmo.',ef:{humEq:-3}}]},
  {id:'fica',so1:1,t:'Perguntar o que faria {ele} ficar',ef:{},varia:[{p:.45,txt:'Era a escala. Trocou e ficou.',ef:{hum:22,escala:1}},{p:.55,txt:'{Ele} já decidiu sair. Falta combinar como.',depois:[{dias:2,vai:'me_demite'}]}]},
  {id:'espera',t:'Dizer que peça demissão, se quiser',txt:'Você não gastou nada, mas o clima piorou.',ef:{hum:-10},depois:[{dias:3,varia:[{p:.4,txt:'{quem}, {dataEscolha}: você disse para pedir demissão. {Ele} entregou a carta.',ef:{demite:'pedido',din:[{u:'rescPedido',v:-1}]}},{p:.6,txt:'{quem}, {dataEscolha}: você disse para pedir demissão. {Ele} ficou, e o serviço piorou.',ef:{ritmo:-.2,humEq:-4}}]}]}],
 porque:'A saída por acordo existe em lei: metade do aviso indenizado e da multa do FGTS, saque de até 80% e sem seguro-desemprego.',
 selo:'firme',fonte:[clt('art. 484-A')],ok:true},

{id:'devolve_multa',grupo:'provoca',titulo:'Eu devolvo a multa',
 gatilho:{txt:'A pessoa não quis o acordo',cond:{veioDe:'me_demite'}},
 de:'{nome}',recado:'Me demite e eu te devolvo a multa por fora. Todo mundo faz.',
 processo:{motivo:'fraude',valor:[{u:'rescisao',v:1}],fiscal:1},
 escolhas:[
  {id:'topa',t:'Topar, sai barato para os dois',txt:'Saiu mais barato hoje, mas a combinação deixou rastro.',ef:{din:[{u:'rescisao',v:-.6}],demite:'sem',hum:5,contra:['mensagem']},risco:.2,depois:[{dias:15,txt:'{quem}, {dataEscolha}: você topou a devolução por fora. {Ele} não devolveu, e reclamar seria contar o que vocês fizeram.',ef:{din:[{u:'rescisao',v:-.4}]}}]},
  {id:'acordo',t:'Oferecer de novo o acordo da lei',ef:{},varia:[{p:.5,txt:'{Ele} pensou melhor e aceitou.',ef:{din:[{u:'rescAcordo',v:-1}],demite:'acordo',provas:['recibo']}},{p:.5,txt:'{Ele} disse que vai esperar.',ef:{hum:-8}}]},
  {id:'nao',t:'Recusar e manter {ele} na equipe',txt:'Ninguém se arriscou, mas {ele} ficou sem vontade.',ef:{hum:-14},depois:[{dias:3,txt:'{quem}, {dataEscolha}: você recusou o combinado. O serviço caiu, e os colegas perceberam.',ef:{humEq:-5}}]},
  {id:'perg',t:'Perguntar ao advogado',consulta:'advogado',resposta:'É fraude, e sobra para os dois. O caminho é o acordo previsto em lei.',volta:1}],
 porque:'O seguro-desemprego é de quem foi mesmo dispensado. Fingir a dispensa é fraude: suspende o benefício por 2 anos e pode virar crime.',
 selo:'firme',fonte:[F.seg,F.cp,clt('arts. 9º e 484-A')],ok:'resumo'},

/* ============ 4. FALTAS E DINHEIRO ============ */
{id:'atestado',grupo:'faltas',titulo:'Atestado estranho',
 gatilho:{txt:'Atestado entregue depois de uma folga negada, ou o 3º em 60 dias. No jogo, 3 de cada 4 são verdadeiros',cond:{atestadoSuspeito:1}},
 de:'{gerente}',recado:'O atestado d{o} {nome} está borrado e veio bem na sexta. É falso?',
 processo:{motivo:'danoMoral',valor:[{u:'salMes',v:3}]},
 escolhas:[
  {id:'aceita',t:'Aceitar e desejar melhoras',ef:{hum:6},varia:[{p:.75,txt:'{Ele} voltou bem e agradeceu.'},{p:.25,txt:'Alguém viu {ele} na praia.',ef:{humEq:-6}}]},
  {id:'clinica',t:'Pedir à clínica só a confirmação',txt:'A dúvida foi para quem emitiu. A resposta leva 2 dias.',ef:{tempo:1},depois:[{dias:2,varia:[{p:.75,txt:'{quem}, {dataEscolha}: você pediu a confirmação. A clínica respondeu que é verdadeiro.',ef:{provas:['clinica_sim']}},{p:.25,txt:'{quem}, {dataEscolha}: você pediu a confirmação. A clínica respondeu que não emitiu.',ef:{provas:['clinica_nao']},vai:'atestado_falso'}]}]},
  {id:'doenca',t:'Perguntar no grupo que doença é',txt:'A equipe toda leu, e a pessoa ficou exposta.',ef:{hum:-20,humEq:-8,contra:['mensagem']},risco:.22},
  {id:'desconta',t:'Descontar o dia até {ele} provar',txt:'O desconto saiu no recibo, e isso pode pesar contra você.',ef:{din:[{u:'salDia',v:1}],hum:-15,contra:['holerite']},risco:.2,depois:[{dias:2,txt:'{quem}, {dataEscolha}: você descontou o dia. O atestado era bom, e o dia foi devolvido.',ef:{din:[{u:'salDia',v:-1}]}}]}],
 porque:'Doença comprovada por atestado justifica a falta e o dia é pago. Dúvida se tira com quem emitiu, sem expor a pessoa nem acusar antes.',
 selo:'provas',fonte:[F.rep,F.cct('cláusula 41ª'),F.ate1,F.t62b],ok:'resumo'},

{id:'atestado_falso',grupo:'faltas',titulo:'A clínica disse que não',
 gatilho:{txt:'Só com a resposta escrita da clínica negando o atestado',cond:{prova:'clinica_nao'}},
 de:'Clínica',recado:'Não atendemos essa pessoa nessa data. A assinatura não é nossa.',
 processo:{motivo:'justaCausa',valor:[{u:'rescisao',v:1},{u:'salMes',v:3}]},
 escolhas:[
  {id:'ouve',so1:1,t:'Ouvir {ele} antes de decidir',ef:{provas:['conversa'],tempo:1},varia:[{p:.3,txt:'Era erro da clínica, que corrigiu por escrito.',ef:{hum:-4,limpa:'clinica_nao',provas:['clinica_sim']},fim:'encerra'},{p:.7,txt:'{Ele} admitiu. Agora a decisão é sua.',ef:{admitiu:1},vai:'atestado_falso'}]},
  {id:'justa',t:'Justa causa, com a prova guardada',txt:'A saída tem prova guardada, mas ainda pode ir à Justiça.',ef:{demite:'justa',humEq:-4},risco:.1},
  {id:'chance',t:'Dar advertência e outra chance',txt:'A vaga continua ocupada, e a equipe estranhou.',ef:{hum:-6,humEq:-6,provas:['advertencia']}},
  {id:'perg',t:'Perguntar ao advogado',consulta:'advogado',resposta:'Com resposta escrita, é falta grave. Aja logo e não conte para a equipe.',volta:1}],
 porque:'Aqui não se pune a doença, e sim o documento falso, que é falta grave e pode ser crime. Se a acusação cair na Justiça, há indenização.',
 selo:'provas',fonte:[clt('art. 482 (a)'),F.ate1,F.cp2,F.t62],ok:'resumo'},

{id:'caixa_falta',grupo:'dinheiro',titulo:'Faltou dinheiro no caixa',
 gatilho:{txt:'Fechamento com diferença: mais comum quando duas pessoas usam o mesmo caixa',cond:{diferencaCaixa:1}},
 de:'{caixa}',recado:'Fechei o caixa e faltam R$ 80. Não sei o que aconteceu.',
 aoAbrir:{din:[{u:'fixo',v:-80}]},
 processo:{motivo:'desconto',valor:[{u:'fixo',v:400}]},
 escolhas:[
  {id:'desconta',t:'Descontar do salário',ef:{din:[{u:'fixo',v:80}],hum:-12,humEq:-4},seTem:{paga:'quebraCaixa',sim:{txt:'Você já paga a quebra de caixa. O desconto costuma valer.',risco:.03},nao:{txt:'Você não paga a quebra de caixa. O desconto é fraco.',ef:{contra:['holerite']},risco:.15}}},
  {id:'assume',t:'A loja assume o prejuízo',txt:'Custou R$ 80, e ninguém descobriu a causa.',ef:{hum:5},depois:[{dias:10,txt:'{quem}, {dataEscolha}: você assumiu o prejuízo. Faltou de novo, agora R$ 60.',ef:{din:[{u:'fixo',v:-60}]}}]},
  {id:'confere',t:'Assumir hoje e conferir a dois',txt:'Toma tempo no fechamento, mas mostra onde está o erro.',ef:{provas:['conferencia'],tempo:1,hum:3},depois:[{dias:3,txt:'{quem}, {dataEscolha}: você passou a conferir a dois. Era troco errado de outra pessoa no mesmo caixa.',ef:{humEq:2}}]},
  {id:'acusa',t:'Perguntar na frente de todos quem foi',txt:'A equipe se sentiu acusada, e a causa não apareceu.',ef:{hum:-20,humEq:-12},risco:.2}],
 porque:'Quem recebe quebra de caixa pode ter a diferença descontada, até esse valor, e pode provar que não teve culpa. Sem ela, a loja precisa provar o dano e o combinado.',
 selo:'provas',fonte:[clt('art. 462, § 1º'),F.tcx,F.cct('cláusula 17ª'),F.cx1,F.cx2],ok:'resumo'},

{id:'almoco',grupo:'jornada',titulo:'Almoço cortado',
 gatilho:{txt:'Movimento alto (rush) na hora do almoço de alguém que trabalha mais de 6 horas',cond:{rush:1,horaAlmoco:1}},
 de:'{gerente}',recado:'A loja encheu! Chamo {o} {nome} de volta do almoço?',
 processo:{motivo:'intervalo',valor:[{u:'salDia',v:6}]},
 escolhas:[
  {id:'volta',t:'Chamar, {ele} almoça depois',txt:'Vendeu mais agora, mas o almoço ficou pela metade.',ef:{vendas:.08,hum:-8,contra:['horario']},risco:.06,conta:'almocoCortado',depois:[{dias:0,txt:'{quem}, {dataEscolha}: você cortou o almoço. Não teve depois: {ele} comeu em pé.',ef:{hum:-4}}]},
  {id:'paga',t:'Chamar e pagar o tempo cortado',txt:'Vendeu mais, e o tempo cortado foi pago.',ef:{din:[{u:'salDia',v:-.2}],vendas:.08,hum:-4,provas:['recibo','ponto']},conta:'almocoCortado'},
  {id:'eu',t:'Deixar almoçar e eu ajudo',txt:'A venda caiu um pouco, e o almoço foi inteiro.',ef:{semDono:1,hum:4,vendas:-.03}},
  {id:'escala',t:'Deixar e mudar a escala amanhã',txt:'A venda de hoje caiu, e o almoço foi inteiro.',ef:{vendas:-.08,hum:3},depois:[{dias:1,txt:'{quem}, {dataEscolha}: você mudou a escala do almoço. Precisou de mais gente no pico.',ef:{din:[{u:'salDia',v:-.5}]}}]}],
 piora:{conta:'almocoCortado',de:4,emDias:30,risco:.2,txt:'Quatro almoços cortados: a equipe já fala nisso.'},
 porque:'Acima de 6 horas, o normal é 1 hora; a convenção pode reduzir para 30 minutos. O tempo cortado se paga com 50% a mais.',
 selo:'convencao',fonte:[clt('arts. 71, § 4º, e 611-A, III'),F.cct('cláusula 35ª, § 6º')],ok:true},

{id:'justa_sem_prova',grupo:'dono',titulo:'Quero mandar embora já',
 gatilho:{txt:'O jogador abriu "Justa causa" e não tem prova guardada contra a pessoa',cond:{escolheuJusta:1,provasDaFalta:0}},
 de:'{contador}',recado:'Você quer justa causa. O que temos guardado para provar?',
 processo:{motivo:'justaCausa',valor:[{u:'rescisao',v:1},{u:'salMes',v:3}]},
 escolhas:[
  {id:'segue',t:'Seguir mesmo assim',txt:'Sem prova guardada, o risco de perder na Justiça é alto.',ef:{demite:'justa',humEq:-12},risco:.55},
  {id:'sem',t:'Demitir sem justa causa e pagar',txt:'Custou a conta inteira, e o caso não depende de prova.',ef:{din:[{u:'rescisao',v:-1}],demite:'sem',humEq:-4,provas:['recibo']}},
  {id:'registra',t:'Voltar atrás e passar a registrar',txt:'Ninguém saiu hoje, e a falta antiga continua sem prova.',ef:{hum:-3,registroAberto:1},depois:[{dias:0,txt:'{quem}, {dataEscolha}: você voltou atrás. O registro vale para a próxima falta real.'}]},
  {id:'perg',t:'Perguntar ao advogado',consulta:'advogado',resposta:'Sem prova, você tende a perder, e acusar de furto sem provar ainda gera indenização.',volta:1}],
 porque:'Na justa causa, quem acusa precisa provar. Se a acusação de desonestidade cair na Justiça, a indenização por dano moral é devida.',
 selo:'provas',fonte:[clt('arts. 482 e 818'),F.t62],ok:'resumo'}
 ],

 /* ---------- como o processo termina (escolha do jogo; contas em confere.js) ---------- */
 processo:{
  prazoDias:[20,60],                /* dias entre a causa e a notificação */
  limiteDepoisDaSaida:730,          /* 2 anos: CLT, art. 11 */
  base:{firme:.10,convencao:.30,provas:.35}, /* chance de a loja se sair bem, pelo selo do cartão que originou */
  porProva:.15,maxProvas:.45,       /* cada prova que combina com o motivo */
  porContra:-.10,                   /* cada papel contra, quando usaProvas:'todas' */
  ganha:.7,parcial:.25,limite:[0,1],
  combina:{desvio:['contrato','aditivo','recibo','ponto'],substituicao:['recibo','ponto'],punicao:['advertencia','contrato','testemunha'],danoMoral:['conversa','testemunha'],transporteValores:[],vinculo:['contrato','recibo','conversa','testemunha'],menor:['contrato','ponto'],insalubridade:['laudo'],justaCausa:['advertencia','ponto','clinica_nao','testemunha','conferencia','conversa'],refeicao:['recibo'],gestante:['sindicato'],rescisaoIndireta:['recibo'],horaExtra:['ponto','recibo'],multaPrazo:['recibo'],equiparacao:['aditivo','conversa','meta'],desconto:['conferencia','contrato'],intervalo:['ponto','recibo'],fraude:[]},
  fins:{
   encerra:{txt:'O caso terminou aqui, sem processo.'},
   acordo:{txt:'Acordo assinado. O caso terminou aqui.',humEq:0,rep:0},
   ganhou:{txt:'O juiz deu razão à loja. O caso veio do dia {diaOrigem}.',din:0,humEq:-2,rep:.02},
   parcial:{txt:'O juiz deu razão em parte aos dois.',din:[{u:'contaProc',v:-.55}],honorarios:.1,humEq:-3,rep:-.05},
   perdeu:{txt:'A loja perdeu. O caso veio do dia {diaOrigem}.',din:[{u:'contaProc',v:-1}],honorarios:.1,humEq:-6,rep:-.12}},
  faixas:{ganhou:'sorteio menor que chance x 0,7',parcial:'até chance + 0,25',perdeu:'acima disso'},
  duracao:'No jogo dura poucos dias. Na vida real, costuma levar bem mais.'}
};
}
