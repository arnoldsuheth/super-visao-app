/* ====================================================================
   REGRAS E NÚMEROS REAIS DO JOGO. Para atualizar, mude só este arquivo.
   ok:true  = conferido na data. ok:false = estimativa, A CONFERIR na fonte oficial.
   O jogo ensina o básico. Não substitui RH, contador, sindicato nem a convenção coletiva.
   ==================================================================== */
window.REGRAS={
 /* barraca: escolha do jogo, é aqui que se equilibra. Receita e preço de venda são os da loja (LANCHES e INGR). horas = movimento por hora; dois = chance de pedir 2 lanches (sem e com mesinhas) */
 /* liga: 1 = aparece no jogo, 0 = some sem quebrar nada. O dono ainda não aprovou estes três */
 barraca:{liga:{metas:1,curso:1,pequenas:1},din:300,nota:4.2,abre:10,fecha:18,noite:22,pacote:10,max:80,maxG:160,quente:.8,tempo:[3.4,4.4],maos:3,alcance:.68,paciencia:55,intervalo:15,burger:.5,dois:[.15,.3],
  horas:{10:.7,11:1.1,12:1.6,13:1.3,14:.7,15:.7,16:.95,17:1.25,18:1.35,19:1.6,20:1.4,21:.9},
  fiado:{parte:.3},truck:6000,notaT:4.5,loja:14000,giro:1200,revenda:4200,fama:.05,
  /* gerador: tanque cheio dura pouco mais de um dia. preco = um tanque. sem gasolina não tem refri gelado nem luz */
  gas:{preco:110,horas:14,semLuz:.35},refri:{chance:.62,segundo:.6},
  /* papéis: convite = dia em que o jogo fala do MEI; prazo em dias de jogo */
  papeis:{convite:4,curso:1,aut:{taxa:120,dias:2}},das:88.15,diaDas:20,tetoMei:110000,
  compras:{bur:{n:'Burger',c:'Burger',p:180,x:'Lanche novo, vende por R$ 24',ok:'Burger no cardápio!'},mes:{n:'Mesinhas',c:'Mesinhas',p:350,x:'Cabe mais gente e cada um pede mais',ok:'Agora dá para sentar!'},ch2:{n:'Segunda chapa',c:'2ª chapa',p:600,x:'Faz 2 lanches ao mesmo tempo',ok:'Duas chapas!'},luz:{n:'Luz',c:'Luz',p:250,x:'Fica aberta até 22h',ok:'Agora vende à noite!'},
   iso:{n:'Isopor grande',c:'Isopor',p:120,mt:2,x:'Guarda o dobro de ingredientes',ok:'Cabe o dobro no isopor!',so:1},qte:{n:'Chapa mais quente',c:'Chapa',p:320,mt:5,x:'O lanche fica pronto mais rápido',ok:'Chapa mais quente!',so:1},me3:{n:'Mais uma mesinha',c:'Mesinha',p:260,mt:4,x:'Mais um lugar para sentar',ok:'Mais uma mesinha!',so:1,de:'mes'}},
  /* metas curtas, uma por dia: cumpriu, a próxima vem amanhã. cada uma traz mais movimento (fama), e as compras pequenas abrem com elas (mt). k: b burger, r refri, at atendidos, v vendas do dia; s atendidos seguidos; z dia sem ninguém ir embora; pt pontos diferentes */
  metas:{b:[['b',15,'Venda 15 burgers no dia'],['s',25,'Atenda 25 seguidos sem ninguém ir embora'],['at',50,'Atenda 50 clientes no dia'],['v',1500,'Venda R$ 1.500 no dia'],['z',1,'Feche um dia sem ninguém ir embora'],['b',40,'Venda 40 burgers no dia']],t:[['r',20,'Venda 20 refris no dia'],['pt',3,'Trabalhe em 3 pontos diferentes'],['at',80,'Atenda 80 clientes no dia'],['v',2500,'Venda R$ 2.500 no dia'],['z',1,'Feche um dia sem ninguém ir embora'],['s',100,'Atenda 100 seguidos sem ninguém ir embora']]},
  /* ponto do dia: m = manhã e almoço (até 15h), t = tarde (até 18h), no = noite, fs = fim de semana, dias = só nesses (0 domingo) */
  pontos:{pra:{c:'Praça',n:'Praça do bairro',x:'Movimento igual o dia todo. Melhor no fim de semana',taxa:0,m:1.05,t:1.05,no:1.05,fs:1.2},esc:{c:'Escritórios',n:'Perto dos escritórios',x:'Almoço cheio e noite fraca. Fim de semana parado',taxa:30,m:1.75,t:1.05,no:.7,fs:.4},fac:{c:'Faculdade',n:'Perto da faculdade',x:'Noite cheia e manhã fraca. Fim de semana parado',taxa:30,m:.75,t:1.2,no:1.7,fs:.45},eve:{c:'Evento',n:'Evento na cidade',x:'Só sexta, sábado e domingo. Enche o dia inteiro',taxa:180,m:1.35,t:1.6,no:1.7,fs:1,dias:[0,5,6]}},
  ok:false,fonte:'Escolha do jogo (30/12/2026): preços provisórios, sem fonte'},
 porque7:{
  mei:{t:'MEI é a empresa de quem trabalha por conta própria. Abrir é de graça, pela internet. Em 2027 pode vender até R$ 110.000 no ano; quem abre no meio do ano tem um limite menor, contado pelos meses.',f:'LC 238/2026, art. 2º; LC 123/2006, arts. 4º e 18-A',em:'30/12/2026',ok:'resumo',quem:'contador'},
  das:{t:'O MEI paga uma guia por mês, o DAS, mesmo se não vender nada. Vence no dia 20 do mês seguinte. Para quem vende comida na rua, em 2027, são R$ 88,15: 5% do salário mínimo para o INSS e R$ 1 de ICMS.',f:'Receita Federal, manual do PGMEI; Agência Sebrae, 24/12/2026; tabela de ocupações do MEI',em:'30/12/2026',ok:'resumo',quem:'contador'},
  aut:{t:'O MEI não precisa de alvará de funcionamento para abrir, mas usar a rua depende da prefeitura. Cada cidade tem a sua regra, a sua taxa e o seu prazo. A taxa e o prazo daqui são do jogo.',f:'Resolução CGSIM 59/2020; taxa e prazo sem fonte',em:'30/12/2026',ok:false,quem:'a prefeitura da sua cidade'},
  curso:{t:'Quem mexe com comida precisa aprender a guardar, lavar e cozinhar do jeito certo. Em São Paulo, por exemplo, a prefeitura pede o certificado e oferece o curso de graça.',f:'Prefeitura de São Paulo, documentos para comida de rua',em:'30/12/2026',ok:'resumo',quem:'a prefeitura da sua cidade'},
  me:{t:'A loja com equipe passa do MEI: o MEI tem limite de vendas no ano e, em 2027, no máximo 2 empregados. A empresa vira ME e paga imposto sobre o que vende.',f:'LC 238/2026, arts. 2º e 10; LC 123/2006, art. 18-A',em:'30/12/2026',ok:'resumo',quem:'contador'},
  gas:{t:'O preço da gasolina e o consumo do gerador mudam muito. Aqui um tanque custa R$ 110 e dura 14 horas.',f:'Escolha do jogo, sem fonte',em:'30/12/2026',ok:false,quem:'o posto e o manual do gerador'}},

 conferido:'30/12/2026',
 /* 1 dia de jogo = 1 dia. Começa numa segunda, dia 22: o primeiro salário, dos dias trabalhados, chega em cerca de 1 hora. Para o dia durar mais ou menos, mude segundosDoDia: hora, almoço, rush e contas acompanham */
 tempo:{segundosDoDia:600,inicio:'2027-02-22',clientes:1,feriados:['1-1','4-21','5-1','9-7','10-12','11-2','11-15','11-20','12-25'],ok:true,fonte:'Escolha do Arnold (30/12/2026). Feriados nacionais fixos'},
 /* movimento: escolha do jogo, é aqui que se equilibra. comeco = antes de o relógio andar; rush em horas depois de abrir (12h e 16h); semana = domingo a sábado; gerente = quanto do movimento fica com o dono parado, por nível; grande = quanto disso a loja completa ainda perde */
 movimento:{comeco:1.8,intervalo:1.9,entrega:2.2,semana:[.85,.9,.95,1,1.05,1.15,1.2],rush:[4,8],gerente:[.6,.63,.66,.7,.74],sozinha:.43,grande:{gerente:.36,sozinha:.5}},
 trabalho:{
  minimo:{v:1743,desde:'01/01/2027',ok:'resumo',fonte:'Decreto 13.219/2026'},
  jornada:{h:42,folgas:2,domingo:3,domingoMulher:2,ate:'15/12/2027',ok:true,fonte:'Emenda Constitucional 141/2026; MTE'},
experiencia:{dias:90,partes:[30,60],ok:'resumo',fonte:'Convenção ES000650/2025, cláusula 26ª; CLT, art. 445'},
  /* PROFISSIONAL PRECISA CONFIRMAR (docs/rh.md). Meio período: 5 h por dia x 5 dias = 25 h por semana. Jornada cheia: 42 h. Conta: 25 / 42 = 0,595. Salário de R$ 1.743 vira R$ 1.037,50, nunca só a metade */
  parcial:{h:25,limite:30,intervalo:15,conta:'25 h / 42 h = 59,5%',confirmar:'RH ou advogado',ok:'resumo',fonte:'CLT, art. 58-A, caput e § 1º; piso e mínimo proporcionais: TST, OJ 358 da SDI-1. A convenção ES000650/2025 não fala de meio período'},
  parcialTroca:{confirmar:'RH ou advogado',ok:'resumo',fonte:'CLT, art. 58-A, § 2º: quem já é dia todo só vira meio período por opção prevista em acordo ou convenção. A ES000650/2025 não tem cláusula sobre isso (a jornada está na 35ª e na 36ª): o jogo não deixa'},
  parcialVales:{ok:false,fonte:'Vale-transporte e refeição por dia trabalhado, inteiros: as cláusulas 20ª e 21ª não pedem mínimo de horas. Conferir com RH'},
  parcialInss:{ok:false,fonte:'Salário abaixo do mínimo: o mês pode não contar para a aposentadoria sem complementar (Emenda 103/2019). O jogo não cobra isso. Conferir com o contador'},
  substituto:{ok:'resumo',fonte:'Convenção ES000650/2025, cláusula 9ª: quem cobre férias de 30 dias ganha como o substituído. No jogo, vale para a reserva'},
  /* escolhas do jogo: aumento mínimo ao promover, dias errando mais (saiu do nível 3, do nível 4) e chance de erro por dia. Líder e chefe: salário sobre o do atendente */
  promocao:{aumento:.1,dias:[20,10],erro:.35,ok:false,fonte:'Escolha do jogo, aprovada pelo Arnold em 30/12/2026'},
  fgts:{p:.08,ok:true,fonte:'Lei 8.036/1990'},
  decimo:{p:1/12,ok:true,fonte:'Lei 4.090/1962'},
  ferias:{p:1/12*4/3,ok:true,fonte:'Constituição, art. 7º, XVII (salário + 1/3)'},
  atestado:{dias:15,ok:true,fonte:'Lei 8.213/1991, art. 60'},
  /* o salário nunca fica abaixo do maior entre piso e mínimo */
  piso:{v:1705,desde:'01/01/2026',ok:'resumo',fonte:'Convenção ES000650/2025, cláusula 3ª. Menor que o mínimo de 2027: vale o mínimo até sair o piso novo'},
  pagamento:{diaUtil:1,limiteLei:5,ok:true,fonte:'Convenção ES000650/2025, cláusula 4ª; CLT, art. 459, § 1º. Sábado conta como dia útil: IN SRT 1/1989, já revogada, a conferir'},
  /* sobre o salário base, só enquanto for caixa */
  quebraCaixa:{p:.15,ok:true,fonte:'Convenção ES000650/2025, cláusula 17ª. Se entra em FGTS, 13º e férias: a conferir (aqui não entra)'},
  valeTransporte:{p:.03,porDia:2,ok:true,fonte:'Convenção ES000650/2025, cláusula 21ª; Lei 7.418/1985, art. 4º; Decreto 10.854/2021'},
  passagem:{v:5.1,desde:'01/2026',ok:'resumo',fonte:'Ceturb-ES, 09/01/2026. A de 2027 não foi achada'},
  refeicao:{dia:25.78,desde:'01/01/2026',ok:true,fonte:'Convenção ES000650/2025, cláusula 20ª. Falta o valor de 2027'},
  diasNoMes:{v:22,ok:false,fonte:'Dias trabalhados por mês com 2 folgas por semana: média'},
  inss:{faixas:[{ate:1621,p:.075},{ate:2902.84,p:.09},{ate:4354.27,p:.12},{ate:8475.55,p:.14}],desde:'01/2026',ok:false,fonte:'INSS, Portaria MPS/MF 13/2026. A tabela de 2027 ainda não saiu: trocar em janeiro'},
  aviso:{dias:30,porAno:3,max:90,ok:true,fonte:'CLT, art. 487; Lei 12.506/2011'},
  multaFgts:{sem:.4,acordo:.2,ok:'resumo',fonte:'Lei 8.036/1990, art. 18; CLT, art. 484-A'},
  prazoSaida:{dias:10,ok:true,fonte:'CLT, art. 477, § 6º. Atrasou: multa de um salário (§ 8º)'},
  feriasDias:{v:30,ok:true,fonte:'CLT, art. 130'},feriasAviso:{dias:30,ok:true,fonte:'CLT, art. 135'},feriasPagamento:{diasAntes:2,ok:true,fonte:'CLT, art. 145'},
  decimoDatas:{primeira:{ateMes:11,p:.5},segunda:{dia:20,mes:12},ok:'resumo',fonte:'Lei 4.749/1965, arts. 1º e 2º'},
  /* salário por mês, do nível 1 ao 5; o chapeiro ganha um pouco mais */
  niveis:{v:[1743,1920,2150,2480,2900],ok:false,fonte:'Estimativa a partir do mínimo'},
  funcao:{caixa:1,chap1:1.12,chap2:1.12,atend:1,estq:1,moto1:1.3,moto2:1.3,ger:1.69,lid:1.3,chef:1.4},
  okLider:false,fonteLider:'Líder de turno e chefe de cozinha: estimativa entre o atendente ou chapeiro e o gerente. Conferir',
  /* motoboy: salário + 30% de periculosidade sobre o salário-base. Gerente: média de R$ 2.945 no ES */
  moto:{p:.3,ok:true,fonte:'CLT, art. 193, § 4º (Lei 12.997/2014); portaria do MTE em vigor desde 03/04/2026'},
  gerente:{v:2945,ok:true,fonte:'salario.com.br, gerente de restaurante no ES, dez/2026 (média, não é o piso)'},
  admissao:{exame:90,uniforme:160,registro:0,ok:false,fonte:'Média de clínicas e confecções; eSocial não cobra'},
  diarista:{x:1.35,ok:false,fonte:'Estimativa'}},
 energia:{
  /* R$ por kWh já com ICMS (17%) e PIS/Cofins. Sem imposto: 0,844. Bandeira verde */
  tarifa:{v:1.07,sem:.844,desde:'07/08/2026',ok:false,fonte:'EDP ES, B3 comercial, baixa tensão (REH ANEEL 3.600/2026), lida em calculadoraenergia.com.br e energialivrebrasil.com.br. Falta conferir na ANEEL ou numa fatura'},
  /* v5: cada tipo de comércio usa a sua ligação */
  tipos:{lanchonete:{n:'Lanchonete',lig:'baixa',tarifa:1}},
  /* kW ligado e horas por semana (geladeira conta o motor ligando e desligando) */
  aparelhos:{geladeira:{n:'Geladeira',kw:.33,h:168},chapa:{n:'Chapa',kw:2.4,h:60,f:.4},coifa:{n:'Coifas',kw:.25,h:60},refri:{n:'Refri',kw:.3,h:168},luz:{n:'Luzes',kw:.22,h:66},vent:{n:'Ventiladores',kw:.26,h:60},pc:{n:'Computador',kw:.15,h:60},balcao:{n:'Balcão frio',kw:.28,h:168},fornop:{n:'Forno de pizza',kw:4.5,h:60,f:.35},fornoe:{n:'Forno de esfirra',kw:3,h:60,f:.35},freezer:{n:'Freezer',kw:.35,h:168},placa:{n:'Letreiro',kw:.3,h:35}},
  okAparelhos:false,fonteAparelhos:'Potências médias (tabela Procel/Unesp e fabricantes)'},
 agua:{m3:16.5,base:2.2,porCliente:.018,ok:false,fonte:'Cesan, comercial, água e esgoto: conferir a tabela em vigor'},
 gas:{kg:9.4,misto:.012,burger:.05,ok:false,fonte:'Botijão P45 perto de R$ 423; ANP publica só o P13 (R$ 101,66 em Vitória, ago/2026)'},
 /* sobe quando a loja cresce: começo, com o Natural ou a área externa, com a segunda cozinha */
 aluguel:{tam:[{m2:55,mes:1900},{m2:75,mes:2800},{m2:110,mes:4200}],ok:false,fonte:'Ponto de bairro na Grande Vitória, por tamanho: estimativa'},
 /* vencimento no mês seguinte */
 guias:{fgts:{dia:20,semBanco:null,atraso:{mesmoMes:.05,depois:.1,jurosMes:.005},ok:true,fonte:'Lei 8.036/1990, art. 15. Dia sem banco: a conferir (o jogo paga antes)'},inss:{dia:20,semBanco:'antes',ok:'resumo',fonte:'Lei 8.212/1991, art. 30'},das:{dia:20,semBanco:'depois',ok:'resumo',fonte:'Agenda do Simples Nacional'}},
 vencimento:{aluguel:5,luz:10,agua:12,gas:15,contador:10,ok:false,fonte:'Escolha do jogo: cada contrato tem o seu dia'},
 /* p = alíquota, d = parcela a deduzir, sobre a venda de 12 meses */
 simples:{faixas:[{ate:180000,p:.04,d:0},{ate:360000,p:.073,d:5940},{ate:720000,p:.095,d:13860},{ate:1800000,p:.107,d:22500}],ok:false,fonte:'LC 123/2006, Anexo I. 1ª e 2ª faixas lidas na Contabilizei (06/11/2026); 3ª e 4ª a conferir'},
 atraso:{multa:.02,jurosMes:.01,ok:'resumo',fonte:'Luz: ANEEL 1.000/2021, art. 343 (multa até 2% e juros de 1% ao mês), usada também nas outras contas. FGTS tem a sua regra em guias'},
 contador:{mes:480,ok:false,fonte:'Estimativa para Simples Nacional'},
 /* entrega: valores por pedido */
 entrega:{taxa:{v:7,ok:false,fonte:'Taxa cobrada do cliente: estimativa'},app:{p:.12,online:.035,ok:false,fonte:'Saipos: plano com entrega da loja, 12% + 3,5% do pagamento online, sobre pedido e taxa. A página não diz o ano'},
  embalagem:{v:1.8,ok:false,fonte:'Sacola e caixas: estimativa'},moto:{v:2.5,ok:false,fonte:'Combustível e desgaste por entrega: estimativa'},avulso:{v:12,ok:false,fonte:'Estimativa. Em 2025 o iFood pagava no mínimo R$ 7,50 por entrega (Tecnoblog); fora do app costuma ser mais'},tel:.3},
 /* o que aparece em "Por quê?": a regra em poucas palavras. ok:true = trecho lido na fonte */
 porque:{
  sem:{t:'Quem manda embora sem motivo grave paga o aviso (30 dias, mais 3 por ano), 13º e férias proporcionais e 40% do FGTS.',f:'CLT, arts. 477 e 487; Lei 12.506/2011; Lei 8.036/1990, art. 18',em:'30/12/2026',ok:'resumo'},
  acordo:{t:'Os dois precisam querer. Metade do aviso e metade da multa do FGTS. O trabalhador saca até 80% do FGTS e fica sem seguro-desemprego.',f:'CLT, art. 484-A',em:'30/12/2026',ok:true},
  justa:{t:'Precisa de falta grave que está na lei, e de prova. Advertência e suspensão ajudam a provar falta repetida, mas não garantem: a Justiça pode discordar. Paga os dias trabalhados e as férias vencidas.',f:'CLT, arts. 146, 482 e 818',em:'30/12/2026',ok:'resumo',quem:'RH ou advogado'},
  antes:{t:'Encerrar antes do prazo da experiência custa metade do que a pessoa ainda ia receber. Muda se o contrato tiver cláusula de saída antecipada.',f:'CLT, arts. 479 e 481',em:'30/12/2026',ok:true},
  fim:{t:'No fim do prazo combinado não há aviso nem multa. Se passar do prazo sem ninguém falar nada, o contrato fica sem prazo.',f:'CLT, arts. 445 e 451; Convenção ES000650/2025, cláusula 26ª',em:'30/12/2026',ok:'resumo'},
nasFerias:{t:'Nas férias o contrato continua e a pessoa precisa descansar. A orientação é não dar aviso de saída nem encerrar: espere a volta.',f:'Orientação da IN SRT 15/2010, art. 19, revogada em 2021 (Portaria MTP 671, art. 400). Sem texto de lei em vigor lido',em:'30/12/2026',ok:false,quem:'RH ou advogado'},
  afastado:{t:'Com atestado ou acidente, a pessoa está em tratamento: espere a volta. Depois de acidente de trabalho com benefício do INSS, o emprego fica garantido por pelo menos 12 meses.',f:'Lei 8.213/1991, arts. 60 e 118; CLT, art. 476',em:'30/12/2026',ok:'resumo',quem:'RH ou advogado'},
  palavras:{t:'FGTS é uma poupança do trabalhador: a loja deposita 8% do que paga, também sobre o aviso e o 13º. Guia é o boleto do mês em que a loja paga esse depósito.',f:'Lei 8.036/1990, art. 15',em:'30/12/2026',ok:'resumo',quem:'contador'},
  disciplina:{t:'A punição precisa caber na falta, vir logo, e a mesma falta não se pune duas vezes. Suspensão acima de 30 dias vale como demissão sem motivo.',f:'CLT, arts. 474 e 482',em:'30/12/2026',ok:'resumo'}},
 cardapio:{max:.4,ok:true,fonte:'Custo do item até 40% do preço (Saipos)'}};
