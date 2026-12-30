/* sem o regras.js o jogo não começa: para aqui e deixa tentar de novo */
if(!window.REGRAS){const b=document.getElementById('jog');b.disabled=false;b.textContent='Tentar de novo';b.onclick=()=>location.reload()}else{
const T=THREE,$=i=>document.getElementById(i),V=(x,y,z)=>new T.Vector3(x,y,z),rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const NB='\u00a0',R$=v=>{v=Math.floor(v);return 'R$'+NB+(v>=1e6?(v/1e6).toFixed(1).replace('.',',')+NB+'mi':v.toLocaleString('pt-BR'))};
/* ---------- dados do jogo ---------- */
/* cardápio: nome, preço, tempo de preparo, lugar na cozinha e receita (ingredientes de INGR, 1 de cada) */
const LANCHES=[{n:'Misto',p:12,t:3.2,x:-3,r:[0,5,2]},{n:'Burger',p:24,t:4.2,x:1,r:[0,1,2]},{n:'Natural',p:28,t:5.2,x:5,r:[0,2,3,4]},{n:'Refri',p:7,t:2,x:-1,r:[6]},{n:'Pizza',p:34,t:6,x:8,r:[7,2,4,5]},{n:'Esfirra',p:20,t:4.6,x:10,r:[7,1]},{n:'Sorvete',p:12,t:2.4,x:12,r:[8]}];
const MESAS=[[4.2,2],[4.2,5.9],[-4.2,2],[-4.2,5.9],[4.2,11],[-4.2,11]];
const COMPRAS=[
 {id:'m1',n:'Mesa 2',p:450,x:4.2,z:5.9,f:'Mais lugar para sentar'},
 {id:'l1',n:'Burger',p:900,x:1,z:-4.7,f:'Lanche novo'},
 {id:'m2',n:'Mesa 3',p:450,x:-4.2,z:2,f:'Mais lugar para sentar'},
 {id:'beb',n:'Refri',p:1600,s:1.4,x:-1,z:-5.1,f:'Máquina de bebidas'},
 {id:'m3',n:'Mesa 4',p:450,x:-4.2,z:5.9,f:'Mais lugar para sentar'},
 {id:'l2',n:'Natural',p:2300,x:4.9,z:-4.7,f:'Lanche novo'},
 {id:'ent',n:'Entregas',p:900,s:1.6,x:2.75,z:.42,q:'l2',f:'Pedidos pelo aplicativo e telefone'},
 {id:'piz',n:'Pizza',p:2600,x:4.9,z:-4.5,q:'l2',f:'Abre a segunda cozinha'},
 {id:'esf',n:'Esfirra',p:1500,x:10,z:-4.5,q:'piz',f:'Lanche novo'},
 {id:'sor',n:'Sorvete',p:1700,x:12,z:-4.5,q:'piz',f:'Sobremesa'},
 {id:'fora',n:'Calçada',p:1900,x:1.3,z:9.6,f:'Duas mesas do lado de fora'},
 {id:'letra',n:'Letreiro',p:2600,x:1.3,z:3.9,f:'Atrai mais clientes'},
 {id:'filial',n:'Nova loja',p:36000,x:1.3,z:9.6,f:'O dobro de clientes em cada pedido'}];
const MELH={
 tenis:{a:0,n:'Tênis',d:'Você anda mais rápido',p:120},
 band:{a:0,n:'Bandeja',d:'Carrega mais lanches e caixas',p:110},
 unif:{a:-1,n:'Uniforme',d:'Mais clientes',p:90}, /* agora sobe ao comprar uniformes (UNIF) */
 auto:{a:-1,n:'Pedido automático',d:'O estoquista pede sozinho, sem gastar tudo',p:1500,q:'estq',mx:1},
 seg:{a:1,n:'Kit de segurança',d:'Quase acaba com os acidentes',p:600,mx:1},
 cont:{a:1,n:'Contador',d:'Paga contas e salários. '+R$(window.REGRAS.contador.mes)+' por mês',p:600,q:'l1',mx:1},
 c0:{a:2,n:'Chapa do misto',d:'Faz o misto mais rápido',p:160},
 c1:{a:2,n:'Fogão do burger',d:'Faz o burger mais rápido',p:280,q:'l1'},
 c2:{a:2,n:'Bancada do natural',d:'Faz o natural mais rápido',p:340,q:'l2'},
 c3:{a:2,n:'Máquina de refri',d:'Enche os copos mais rápido',p:200,q:'beb'},
 c4:{a:2,n:'Forno de pizza',d:'Assa a pizza mais rápido',p:380,q:'piz'},
 c5:{a:2,n:'Forno de esfirra',d:'Assa a esfirra mais rápido',p:300,q:'esf'},
 c6:{a:2,n:'Freezer',d:'Serve o sorvete mais rápido',p:260,q:'sor'},
 ingr:{a:2,n:'Receita da casa',d:'Tudo o que você vende vale mais',p:260},
 prat:{a:2,n:'Estoque maior',d:'Cabe mais ingrediente',p:220,q:'ing'}};
const NMAX=5,NMX=k=>MELH[k].mx||NMAX,CHAVE='sanduba-v4',ANT=['sanduba-v3','sanduba-v2','sanduba-v1'],EUK=['tenis','band'];
/* ---------- guardar ---------- */
const DIN0=1200,novo=()=>({v:1,din:DIN0,cx:0,c:{},u:{},nota:4.5,loja:1,tut:0,som:1,renda:0,vend:0,t:Date.now(),est:INGR.map(()=>0),cxs:INGR.map(()=>0),qe:INGR.map(()=>1),qc:INGR.map(()=>1),kw:{},res:0,cal:1,ac:ac0(),pot:pot0(),vm:{v:0,d:0},v12:[],mv:0,a13:0,ud:null,mx:0,mq:1,par:{},fi:0,e4:1,k4:0,an:0,avs:[],rg:[],ent:{n:0,v:0,c:0},peds:[],npd:0,entp:0,pre:[],prl:0,hl:[],ha:ha0(),arq:[],te:0,lo:{},uni:0,unis:[0],met:[],cnt:{},nov:0,semV1:0,eu:{},eqp:{},cand:{},s0:null,sem:Math.floor(Math.random()*2147483647),dia:1,hd:0,fase:'dia',ges:0,vis:0,dk:0,dc:0,contas:[],med:{l:0,a:0,g:0,v:0},fin:fin0(),hist:[],mob:{},mes:null,mar:mar0(),imp:null,suj:0,e2:1});
let S=null;
function valida(o){if(!o||typeof o!=='object')return null;const b=novo();for(const k of['din','cx','nota','loja','tut','som','renda','vend','t'])if(Number.isFinite(o[k])&&o[k]>=0)b[k]=Math.min(o[k],1e15);b.nota=cl(b.nota,1,5);b.loja=Math.max(1,Math.floor(b.loja));
 for(const c of COMPRAS){const v=o.c&&o.c[c.id];if(v===true)b.c[c.id]=true;else if(Number.isFinite(v)&&v>0)b.c[c.id]=v}
 for(const id in FUNC){const v=o.c&&o.c[id];if(v===true)b.c[id]=true;else if(Number.isFinite(v)&&v>0)b.din+=v} /* meio pago no chão: devolve */
 for(const k in MELH){const v=o.u&&o.u[k];if(Number.isInteger(v)&&v>0)b.u[k]=Math.min(NMX(k),v)}return validaV4(o,validaV3(o,validaV2(o,b)))}
/* campos da versão 3. Quem vem da v1 ou v2 fica com tudo: os treinos viram nível, cada um ganha nome, e não chega com conta atrasada */
function validaV3(o,b){const f=(v,d,a=0,m=1e15)=>Number.isFinite(v)?cl(v,a,m):d,it=(v,d,a,m)=>Math.floor(f(v,d,a,m)),ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},tx=(v,m)=>typeof v==='string'?limpaNome(v,m):'';
 const eu=ob(o.eu||o.u);for(const k of EUK){const v=eu[k];if(Number.isInteger(v)&&v>0)b.eu[k]=Math.min(NMAX,v);delete b.u[k]}
 const fic=(e,id)=>{const d=fichaN(id);return{n:it(e.n,1,1,5),x:f(e.x,0),al:HAL.includes(e.al)?e.al:d.al,nm:tx(e.nm,10)||d.nm,md:e.md==='rogue'||e.md==='mage'?e.md:d.md,vi:it(e.vi,d.vi,0,VIS.length-1),sf:f(e.sf,1,.5,2),fo:FORTE[e.fo]?e.fo:'an',hu:f(e.hu,75,0,100),pt:f(e.pt,0),fr:it(e.fr,0,0),mt:MOTF[e.mt]?e.mt:'',di:it(e.di,0,0),av:it(e.av,0,0,9),cv:it(e.cv,0,0),tb:e.tb?1:0}};
 if(o.eqp&&typeof o.eqp==='object'){for(const id in FUNC)if(b.c[id])b.eqp[id]=fic(ob(o.eqp[id]),id)}
 else{const u=ob(o.u),g=k=>it(u[k],0,0,5),de={caixa:g('tcaixa'),chap1:Math.max(g('tchap'),g('bchap')),chap2:Math.max(g('tchap'),g('bchap')),atend:g('tatend'),estq:[0,1.25,3.75,5][Math.min(3,g('festq'))]};for(const id in FUNC)if(b.c[id])b.eqp[id]=fichaN(id,1+Math.ceil((de[id]||0)*.8));if(b.vend>0||b.c.m1===true)b.nov=1;if(b.c.l1===true||Object.keys(b.eqp).length)b.ges=2}
 if('ges'in o){b.dia=it(o.dia,1,1,36500);b.hd=f(o.hd,0,0,DIA);b.fase=['dia','fim','noite'].includes(o.fase)?o.fase:'dia';b.ges=it(o.ges,0,0,2);b.vis=o.vis?1:0;b.dk=o.dk?1:0;b.s0=Number.isFinite(o.s0)&&o.s0>=0?cent(o.s0):null;b.dc=it(o.dc,0,0);b.sem=it(o.sem,b.sem,0,2147483647);b.nov=o.nov?1:o.e2?0:b.vend>0?2:0;if(o.imp&&'acr'.includes(o.imp.tp)&&b.eqp[o.imp.id])b.imp={tp:o.imp.tp,id:o.imp.id,h:f(o.imp.h,0),n:it(o.imp.n,1,0,2),f:o.imp.f?1:0};b.suj=f(o.suj,0,0,1)}
 for(const k in b.med)b.med[k]=f(ob(o.med)[k],0);for(const k of FINK)b.fin[k]=f(ob(o.fin)[k],0);
 if(Array.isArray(o.contas))for(const c of o.contas)if(c&&CONTA[c.k]&&!b.contas.some(x=>x.k===c.k&&x.d===it(c.d,b.dia,1))&&Number.isFinite(c.v)&&c.v>0)b.contas.push({k:c.k,v:cent(c.v),m:cent(f(c.m,0)),d:it(c.d,b.dia,1),n:c.n?1:0});
 if(Array.isArray(o.hist))for(const h of o.hist.slice(-62))if(h&&Number.isFinite(h.d))b.hist.push(Object.assign({d:it(h.d,1,1),b:Number.isFinite(h.b)?h.b:null},Object.fromEntries(FINK.map(k=>[k,f(h[k],0)]))));
 for(const k in MOB){const v=ob(o.mob)[k];if(Number.isInteger(v)&&v>0)b.mob[k]=Math.min(MMAX,v)}
 for(const g in VAGA){const l=ob(o.cand)[g];if(Array.isArray(l)&&l.length)b.cand[g]=l.slice(0,3).map(c=>{const e=fic(ob(c),VAGA[g].l[0]);return{n:Math.min(2,e.n),nm:e.nm,md:e.md,vi:e.vi,fo:e.fo,sf:e.sf}})}
 if(o.mes&&FUNC[o.mes.id]){const e=fic(o.mes,o.mes.id);b.mes={nm:e.nm,md:e.md,vi:e.vi,id:o.mes.id}}
 const m=ob(o.mar),lg=(v,d)=>Array.isArray(v)&&v.length===3&&v.every(Number.isInteger)&&LOGOS[v[0]]&&COR8[v[1]]&&COR8[v[2]]&&v[1]!==v[2]?v.slice():d;b.mar={n:'n'in m?tx(m.n,14):NOMEP,l:lg(m.l,b.mar.l),u:lg(m.u,b.mar.u),ig:m.ig?1:0,dono:tx(m.dono,10)};return b}

/* campos da versão 4. Quem vem das versões antigas recebe estoque dos ingredientes novos e não perde nada */
function validaV4(o,b){const v4=!!o.e4,f=(v,d,m)=>Number.isFinite(v)?cl(v,0,m):d,l=k=>INGR.map((_,i)=>v4&&Array.isArray(o[k])?f(o[k][i],1,2):1);b.qe=l('qe');b.qc=l('qc');b.mq=[0,1,2].includes(o.mq)?o.mq:1;b.k4=v4&&o.k4?1:0;b.an=v4?Math.floor(f(o.an,0,1e9)):0;b.fi=v4?f(o.fi,0,1e15):0;b.par={};if(v4&&o.par&&typeof o.par==='object')LANCHES.forEach((_,i)=>{if(o.par[i])b.par[i]=1});if(LANCHES.every((_,i)=>i===3||b.par[i]||i===6||i&&b.c[IDL[i]]!==true))delete b.par[0];
 const kw=v=>{const r={};if(v&&typeof v==='object')for(const k in RG.energia.aparelhos)if(Number.isFinite(v[k])&&v[k]>0)r[k]=Math.min(v[k],1e6);return r};b.kw=v4?kw(o.kw):{};b.res=v4?f(o.res,0,1e15):0;if(v4&&Array.isArray(o.contas))for(const c of b.contas)if(c.k==='l'){const q=o.contas.find(x=>x&&x.k==='l'&&Math.floor(x.d)===c.d);if(q&&q.kw)c.kw=kw(q.kw)}
 for(const id in b.eqp){const e=b.eqp[id],q=v4&&o.eqp&&o.eqp[id]||{};Object.assign(e,fichaT(1,'i'));e.fx=id==='estq'&&v4?Math.max(1,Math.floor(f(q.fx,1,3))):1;e.fl=v4&&q.fl?1:0;if(id==='estq'&&b.u.auto&&e.fx<2){e.fx=2;e.fl=1;delete b.u.auto}if(v4){e.ad=Math.floor(f(q.ad,1,1e6));e.ct=q.ct==='e'?'e':'i';e.cf=Math.floor(f(q.cf,0,1e6));for(const k of['fa','adv'])e[k]=Math.floor(f(q[k],0,999));for(const k of['fg','d3','fe'])e[k]=f(q[k],0,1e12)}else e.ad=Math.max(1-26,b.dia-26)}
 /* valores reais: o que custava 1 passou a custar até 10. O dinheiro de quem já joga vale 10 vezes; o que estava meio pago volta para o bolso */
 if(!v4){/* nada que ele já podia comprar subiu mais que isso; quem não tem a Mesa 2, que subiu mais, recebe até o preço dela (calend) */const X=b.vend>0||b.tut>2?4:1;b.mx=X;if(!Number.isFinite(o.din))b.din=0;for(const c of COMPRAS)if(typeof b.c[c.id]==='number'){b.din+=b.c[c.id];delete b.c[c.id]}for(const k of['din','cx','renda'])b[k]=Math.min(1e15,cent(b[k]*X));for(const k of FINK)b.fin[k]=cent(b.fin[k]*X);for(const h of b.hist)for(const k of FINK)h[k]=cent(h[k]*X);b.met=[];b.med={l:0,a:0,g:0,v:0};if(b.s0)b.s0=cent(b.s0*X);b.est=b.est.map(v=>v*Math.pow(2,b.loja-1))}
 {const nu=v=>Number.isFinite(v)?cl(v,-1e15,1e15):0,ha=v=>{const r=ha0();if(v&&typeof v==='object')for(const k in r)r[k]=nu(v[k]);return r};b.ha=v4?ha(o.ha):b.hist.reduce((a,h)=>({d:a.d+1,v:cent(a.v+h.v),l:cent(a.l+lucro(h)),x:cent(a.x+h.x)}),ha0());b.hl=v4&&Array.isArray(o.hl)?o.hl.filter(h=>Array.isArray(h)&&h.length===3).slice(-400).map(h=>h.map(nu)):b.hist.map(h=>[h.d,Math.round(lucro(h)),Math.round(h.x)]);b.arq=v4&&Array.isArray(o.arq)?o.arq.filter(a=>a&&typeof a==='object').slice(-20).map(a=>({loja:nu(a.loja),ha:ha(a.ha)})):[]}
 if(v4){b.avs=validaAvs(o.avs);if(Array.isArray(o.rg))b.rg=o.rg.filter(x=>x&&typeof x.t==='string').slice(0,20).map(x=>({t:x.t.slice(0,60),v:f(x.v,0,1e12),n:Math.floor(f(x.n,1,999))}));if(o.ent&&typeof o.ent==='object')for(const k of['n','v','c'])b.ent[k]=f(o.ent[k],0,1e15);b.entp=o.entp?1:0;b.peds=validaPeds(o.peds);b.npd=Math.max(Math.floor(f(o.npd,0,1e9)),...b.peds.map(x=>x.n));b.prl=o.prl?1:0;if(Array.isArray(o.pre))for(const x of o.pre){if(!x||typeof x!=='object'||b.pre.length>=8)continue;const k=x.k,ok=k==='c'?COMPRAS.some(c=>c.id===x.id&&c.id!=='filial'):k==='m'?!!MELH[x.id]&&MELH[x.id].a>=0:k==='r'?!!REF[x.id]:k==='u'?!!UNIF[x.id]:k==='e'?!!MOB[x.id]:k==='i'?Array.isArray(x.q):false;if(!ok||b.pre.some(y=>y.k===k&&String(y.id)===String(x.id)))continue;b.pre.push(k==='i'?{k,id:0,q:INGR.map((_,i)=>Math.floor(f(x.q[i],0,20))),mq:[0,1,2].includes(x.mq)?x.mq:1}:Object.assign({k,id:x.id},'rme'.includes(k)&&Number.isInteger(x.nv)&&x.nv>0&&x.nv<=NMAX?{nv:x.nv}:{}))}}
 if(v4)b.nov=o.nov?3:0;else{b.nov=b.vend>0?3:0;if(b.vend>0||b.tut>2){b.tut=3;b.te=4;b.est=b.est.map((v,i)=>Math.max(v,(i>4?80:40)*Math.pow(2,b.loja-1)))}else{b.tut=0;b.din=Math.max(b.din,DIN0)}}b.tut=b.tut>2?3:0;{const X=b.mx;calend(b,o,v4);if(!v4)b.mx=X}return b}

/* campos da versão 2. Quem já jogava: ganha estoque inicial e os uniformes que o nível antigo dava */
function validaV2(o,b){const li=(a,m)=>INGR.map((_,i)=>{const v=Array.isArray(a)?+a[i]:0;return Number.isFinite(v)?cl(Math.floor(v),0,m):0});b.est=li(o.est,1e7);b.cxs=li(o.cxs,12);b.te=[0,1,2,3,4].includes(o.te)?o.te:0;b.nov=o.nov?1:0;b.semV1=o.semV1?1:0;
 if(!Array.isArray(o.est)&&b.c.l1===true){b.est=INGR.map(()=>80);b.te=3}else if(b.c.l1===true&&!b.te)b.te=3;
 for(const k in REF){const v=o.lo&&o.lo[k];if(Number.isInteger(v)&&v>0)b.lo[k]=Math.min(LMAX,v)}
 const m=b.u.unif||0;b.unis=Array.isArray(o.unis)?UNIF.map((_,i)=>i).filter(i=>i===0||o.unis.includes(i)):UNIF.map((_,i)=>i).filter(i=>i<=m);b.uni=Array.isArray(o.unis)?(b.unis.includes(o.uni)?o.uni:0):m;const q=Math.max(m,Math.min(NMAX,b.unis.length-1));if(q)b.u.unif=q;
 if(o.cnt&&typeof o.cnt==='object')for(const k in METAS)if(Number.isFinite(o.cnt[k])&&o.cnt[k]>=0)b.cnt[k]=o.cnt[k];
 if(Array.isArray(o.met))for(const x of o.met)if(x&&METAS[x.k]&&b.met.length<3&&!b.met.some(y=>y.k===x.k)&&[x.n,x.i,x.r].every(v=>Number.isFinite(v)&&v>=0)&&x.n>0)b.met.push({k:x.k,n:x.n,i:x.i,r:x.r});return b}
/* V2 e VELHA são os jogos das versões 2 e 1: só são lidos, nunca gravados nem apagados */
function ler(ch=CHAVE){let o=null;try{o=JSON.parse(localStorage.getItem(ch))}catch(e){}return valida(o)}
let meuT=0;const tSalvo=()=>{try{return +(JSON.parse(localStorage.getItem(CHAVE))||{}).t||0}catch(e){return 0}};
function reler(){if(tSalvo()<=meuT)return false;const o=ler();if(!o)return false;tBD=Math.max(tBD,o.t);if(!$('avi').hidden&&!R.getContext().isContextLost()){$('avi').hidden=true;pausa=!$('ini').hidden}S=o;meuT=o.t;monta();iS();setTimeout(filaAv);return true}
/* segunda cópia (IndexedDB): vale se o espaço comum do navegador estiver cheio ou falhar */
let bd=null,semCopia=0,tBD=0,recomecou=false;const prazo=(p,ms)=>Promise.race([p,new Promise((k,n)=>setTimeout(n,ms))]);
const abreBD=()=>bd||(bd=new Promise((k,n)=>{const q=indexedDB.open('sanduba',1);q.onupgradeneeded=()=>q.result.createObjectStore('jogo');q.onsuccess=()=>{const b=q.result;b.onclose=()=>{bd=null};b.onversionchange=()=>{b.close();bd=null};k(b)};q.onerror=q.onblocked=n}));
const copiaLe=(ch=CHAVE)=>abreBD().then(b=>new Promise((k,n)=>{const q=b.transaction('jogo').objectStore('jogo').get(ch);q.onsuccess=()=>k(valida(q.result));q.onerror=n}));
/* lê e grava na mesma transação: se lá houver um jogo mais novo que o último que esta aba conhece, não grava por cima e devolve ele */
/* semV1:1 no jogo = ele começou sem conseguir ler a cópia do banco (v2 ou v1). Enquanto a marca existir, o banco é conferido antes de gravar.
   Vale o jogo com mais progresso: loja, depois total de vendas, depois dinheiro. deV1: nesta visita o jogo veio da v1 do espaço comum, então uma v2 do banco vale mais */
let deV1=0;const passa=(x,y)=>{const p=o=>[o.loja,o.vend],a=p(x),b=p(y);for(let i=0;i<2;i++)if(a[i]!==b[i])return a[i]>b[i];return false};
const decide=(o,g,v)=>{const c=g||v;return c&&((deV1&&g)||(deV1&&v&&v.eh>deV1)||passa(c,o))?c:o};
/* entre as versões velhas vale a 2; se ela começou sem conseguir ler a 1, vale a que tem mais progresso */
/* l = [v3,v2,v1]. eh = de que versão veio */
const velho=l=>{l.forEach((v,i)=>{if(v)Object.defineProperty(v,'eh',{value:3-i})});return l.reduceRight((a,v)=>v&&(!a||!v.semV1||!passa(a,v))?v:a,null)};
const poeBD=o=>abreBD().then(b=>new Promise((k,n)=>{const x=b.transaction('jogo','readwrite'),l=x.objectStore('jogo'),q=l.get(CHAVE);let novo=null,pos=false;
 const poe=()=>{l.put(Object.assign({},o,{semV1:0}),CHAVE).onsuccess=()=>{pos=true;tBD=o.t;recomecou=false}};
 q.onsuccess=()=>{const g=valida(q.result);if(o.semV1&&!recomecou){const w=ANT.map(k=>l.get(k));w[2].onsuccess=()=>{const c=decide(o,g,velho(w.map(q=>valida(q.result))));if(c!==o)novo=c;else{poe();S.semV1=0;deV1=0}};return}if(g&&g.t>tBD&&!recomecou){novo=g;return}poe()};x.oncomplete=()=>pos||novo?k(novo):n();x.onerror=x.onabort=n}));
const copiaGrava=o=>prazo(poeBD(o).catch(()=>{bd=null;return poeBD(o)}),5000);
function adota(o){S=o;tBD=o.t;meuT=Math.max(o.t,tSalvo());if(pronto){monta();iS();convite();if(!$('gav').hidden)gaveta();gravar()}}
function gravar(){if(!pronto||!$('ini').hidden)return;if(tSalvo()>meuT)return;poePeds(1);S.t=meuT=Date.now();const o=JSON.parse(JSON.stringify(S));if(S.fase!=='noite')o.vivo=vivoS();let ok=true;try{localStorage.setItem(CHAVE,JSON.stringify(o))}catch(e){ok=false}
 copiaGrava(o).then(n=>{semCopia=0;if(n&&!recomecou)adota(n)},()=>{if(!ok&&!semCopia){semCopia=1;if($('avi').hidden)aviso('Seu jogo não está salvando','Este navegador não deixa guardar. Abra o jogo no Safari ou no Chrome, fora do modo privado.','',null,'Entendi')}})}
let pronto=false;
const tem=id=>S.c[id]===true||(id==='ing'&&temIng()),nv=k=>(EUK.includes(k)?S.eu:S.u)[k]||0,sobe=k=>{(EUK.includes(k)?S.eu:S.u)[k]=nv(k)+1},mult=()=>Math.pow(2,S.loja-1),preco=c=>Math.round(c.p*Math.pow(2.3,S.loja-1)),custo=k=>Math.round(MELH[k].p*Math.pow(1.8,nv(k))*Math.pow(2.3,S.loja-1)/5)*5;
const cent=v=>Math.round(v*100)/100,R$c=v=>{v=cent(v);return Number.isInteger(v)?R$(v):'R$'+NB+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})},agil=()=>1+.04*nl('piso');
const temL=i=>i===0||tem(IDL[i]),temM=i=>i===0||(i<4?tem('m'+i):tem('fora')),valor=i=>Math.round(LANCHES[i].p*porQ(qualI(i),'v')*(1+.08*nv('ingr'))*(1+.03*nl('par'))),cap=()=>3+nv('band'),tempoL=i=>LANCHES[i].t*Math.pow(.84,nv('c'+i))*Math.pow(.94,nl('equ'));
/* ---------- valores reais (números e fontes em regras.js) ----------
   1 dia de jogo = 1 dia. Cada cliente é um cliente; na loja seguinte, vale pelo dobro */
const RG=window.REGRAS,TR=RG.trabalho,KC=RG.tempo.clientes,KS=()=>KC*mult(),VL=i=>valor(i)*KS();
/* ====================================================================
   CALENDÁRIO DE VERDADE: 1 dia de jogo = 1 dia. Salário e contas são do mês e vencem no mês seguinte.
   S.ac  = o que o mês já deve e ainda não virou conta: s salários (líquido), n INSS descontado, b vales da equipe, f FGTS, r aluguel, k contador, l a g luz, água e gás, d imposto
   S.pot = dinheiro separado para isso, fora do bolso: s equipe, f FGTS, c casa e imposto. S.res = reserva de 13º e férias
   Toda noite separa() tira do bolso a parte do dia. As contas saem primeiro do que está separado
   ==================================================================== */
const SEM3=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],MES3=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const dataD=d=>{const x=new Date(RG.tempo.inicio+'T12:00:00');x.setDate(x.getDate()+d-1);return x},diaM=d=>dataD(d).getDate(),diasMes=d=>{const x=dataD(d);return new Date(x.getFullYear(),x.getMonth()+1,0).getDate()},mesA=d=>{const x=dataD(d);return x.getFullYear()*12+x.getMonth()},dtC=d=>diaM(d)+' '+MES3[dataD(d).getMonth()],dtS=d=>SEM3[dataD(d).getDay()]+', '+dtC(d);
const dataG=d=>{const x=dataD(d);return String(x.getDate()).padStart(2,'0')+'/'+String(x.getMonth()+1).padStart(2,'0')+'/'+String(x.getFullYear()).slice(2)};
const feriado=d=>{const x=dataD(d);return RG.tempo.feriados.includes((x.getMonth()+1)+'-'+x.getDate())},banco=d=>![0,6].includes(dataD(d).getDay())&&!feriado(d);
/* d = dia 1 do mês. Sem banco no dia: paga antes ou depois */
const venceD=(d,dia,sem)=>{let v=d+dia-1;while(sem&&!banco(v))v+=sem==='antes'?-1:1;return v},salarioD=d=>{let v=d;while(dataD(v).getDay()===0||feriado(v))v++;return v};
/* ---------- quanto custa cada pessoa por mês ---------- */
const salM=(id,e)=>Math.max(TR.minimo.v,TR.piso.v||0,Math.round(TR.niveis.v[e.n-1]*TR.funcao[id]*Math.max(1,e.sf)*(id==='estq'?FAIXA[e.fx||1].x-(e.fl?FAIXA[2].x-1:0):1))),ENC=TR.fgts.p+TR.decimo.p+TR.ferias.p;
const inssD=v=>{let a=0,t=0;for(const f of TR.inss.faixas){if(v>a)t+=(Math.min(v,f.ate)-a)*f.p;a=f.ate}return cent(t+1e-7)};
const custoE=(id,e=ficha(id))=>{const b=salM(id,e),D=TR.diasNoMes.v,q=id==='caixa'?cent(b*TR.quebraCaixa.p):0,n=inssD(b),ps=cent(D*TR.valeTransporte.porDia*TR.passagem.v),dv=cent(Math.min(ps,b/(/^moto/.test(id)?1+TR.moto.p:1)*TR.valeTransporte.p)),rf=cent(D*TR.refeicao.dia),f=cent(b*TR.fgts.p),r=b*(TR.decimo.p+TR.ferias.p);return{b,q,n,ps,dv,rf,f,r,liq:cent(b+q-n-dv),vb:cent(ps+rf),tot:cent(b+q+ps-dv+rf+f+r)}};
/* imposto do Simples: a faixa vem da venda dos 12 meses fechados; com menos de 12, a média vezes 12; no primeiro mês, o ritmo dele. S.v12 = vendas dos meses fechados */
const venda12=()=>{const L=S.v12;return L.length>=12?L.slice(-12).reduce((a,v)=>a+v,0):L.length?L.reduce((a,v)=>a+v,0)/L.length*12:S.vm.d>0?S.vm.v/S.vm.d*365:0},simplesP=()=>{const a=venda12(),F=RG.simples.faixas,f=F.find(x=>a<=x.ate)||F[F.length-1];return a>0?Math.max(0,(a*f.p-f.d)/a):F[0].p};
const mediaV=()=>S.vm.d?S.vm.v/S.vm.d:S.mv;
const eqDia=()=>cent(time().reduce((a,id)=>a+custoE(id).tot,0)/diasMes(S.dia)),casaDia=()=>{if(!tem('l1'))return 0;const A=RG.energia.aparelhos;let k=0;for(const i in A)k+=temAp[i]()*A[i].kw*A[i].h/7*(A[i].f||1);return cent((aluguelM()*mult()+k*RG.energia.tarifa.v*diasMes(S.dia)+RG.agua.base*4.3*RG.agua.m3)*descA()/diasMes(S.dia)+(nv('cont')?RG.contador.mes/diasMes(S.dia):0)+mediaV()*simplesP())},custoDia=()=>S.ges<2?0:cent(eqDia()+casaDia());
/* ---------- separar toda noite ---------- */
const ac0=()=>({s:0,n:0,b:0,f:0,r:0,k:0,l:0,a:0,g:0,d:0}),pot0=()=>({s:0,f:0,c:0}),CAT={s:'s',n:'s',b:'s',f:'f',t:'r',l:'c',a:'c',g:'c',r:'c',k:'c',d:'c'};
const deve=q=>cent(Object.keys(S.ac).reduce((a,k)=>a+(CAT[k]===q?S.ac[k]:0),0)+S.contas.reduce((a,c)=>a+(CAT[c.k]===q&&c.k!=='t'?c.v:0),0)),faltaG=()=>cent(['s','f','c'].reduce((a,q)=>a+Math.max(0,deve(q)-S.pot[q]),0)),guardado=()=>cent(S.pot.s+S.pot.f+S.pot.c);
function separa(){if(S.prl)return;for(const q of['s','f','c']){const v=cent(Math.min(Math.max(0,saldo()),deve(q)-S.pot[q]));if(v>0&&gastaT(v,q))S.pot[q]=cent(S.pot[q]+v)}}
/* o que a reserva precisa ter: 13º ainda não pago e férias da equipe de hoje */
const resDeve=()=>cent(time().reduce((a,id)=>{const e=ficha(id);return a+Math.max(0,e.d3-(e.p13||0))+e.fe},0)),avos=(a,z)=>{let n=0;for(let d=a;d<=z;){const f=d-diaM(d)+diasMes(d),q=Math.min(f,z)-d+1;if(q>=15)n++;d=f+1}return n};let extraR=0;
function fechaConta(){const k=1/diasMes(S.dia),A=S.ac,c0=deve('c'),e0=deve('s')+deve('f');let r=0;S.vm.v=cent(S.vm.v+S.fin.v);S.vm.d++;
 for(const id of time()){const e=ficha(id),c=custoE(id,e);A.s+=c.liq*k;A.n+=c.n*k;A.b+=c.vb*k;A.f+=c.f*k;e.fg=cent(e.fg+c.f*k);if(S.a13!==dataD(S.dia).getFullYear())e.d3=cent(e.d3+c.b*TR.decimo.p*k);e.fe=cent(e.fe+c.b*TR.ferias.p*k);r+=c.r*k}
 if(tem('l1')){A.r+=aluguelM()*mult()*descA()*k;A.l=valorC('l');A.a=valorC('a');A.g=valorC('g');A.d=S.vm.v*simplesP()}else{S.kw={};S.med={l:0,a:0,g:0,v:0}}if(nv('cont'))A.k+=RG.contador.mes*k;
 for(const i in A)A[i]=Math.round(A[i]*1e4)/1e4;S.ud={e:cent(deve('s')+deve('f')-e0+r),c:cent(deve('c')-c0)};separa();extraR=0;const q=cent(resDeve()-S.res);if(!S.prl&&q>0){const v=cent(Math.min(q,Math.max(0,saldo())));if(v>0&&gastaT(v,'r')){S.res=cent(S.res+v);if(v>r*1.5+5)extraR=cent(v-r)}}}
/* dia 1: o que o mês passado deixou vira conta, cada uma com o seu vencimento */
function viraMes(){const d=S.dia,A=S.ac,G=RG.guias,V=RG.vencimento,x=nm('sofa')*2,p=(k,v,q)=>{v=cent(v);if(v>=.01)poeConta(k,v,q)};p('s',A.s,salarioD(d));p('b',A.b,salarioD(d));p('r',A.r,venceD(d,V.aluguel)+x);p('k',A.k,venceD(d,V.contador)+x);p('l',A.l,venceD(d,V.luz)+x);p('a',A.a,venceD(d,V.agua)+x);p('g',A.g,venceD(d,V.gas)+x);p('f',A.f,venceD(d,G.fgts.dia,G.fgts.semBanco||'antes'));p('n',A.n,venceD(d,G.inss.dia,G.inss.semBanco));p('d',A.d,venceD(d,G.das.dia,G.das.semBanco));S.ac=ac0();S.med={l:0,a:0,g:0,v:0};S.kw={};S.v12=[...S.v12,S.vm.v].slice(-12);if(S.vm.d)S.mv=cent(S.vm.v/S.vm.d);S.vm={v:0,d:0}}
/* 13º: metade no fim de novembro e o resto até 20 de dezembro, da reserva */
function decimo(){const x=dataD(S.dia),m=x.getMonth()+1,D=x.getDate(),T=TR.decimoDatas;if(m===T.primeira.ateMes&&D===20||m===T.segunda.mes&&D===10){let v=0;const um=m===T.primeira.ateMes,ano=x.getFullYear(),jan=S.dia-Math.round((x-new Date(ano,0,1,12))/864e5),fim=um?S.dia+10:S.dia+21;for(const id of time()){const e=ficha(id),tt=salM(id,e)/12*avos(Math.max(1,e.ad,jan),fim),q=Math.max(0,um?tt*T.primeira.p:tt-(e.p13||0));v+=q;if(um)e.p13=cent(q);else e.d3=e.p13=0}if(!um)S.a13=ano;if(v>=1)poeConta('t',v,S.dia+10)}}
/* fechar a loja: o que falta para contas, multas e direitos da equipe */
const acertoL=()=>cent(faltaG()+S.contas.reduce((a,c)=>a+c.m,0)+Math.max(0,resDeve()-S.res)),pisoL=()=>DIN0*2*Math.pow(2,S.loja);
const pote=c=>c.k==='t'?S.res:S.pot[CAT[c.k]],tiraP=(c,v)=>{if(c.k==='t')S.res=cent(S.res-v);else S.pot[CAT[c.k]]=cent(S.pot[CAT[c.k]]-v)},faltaC=c=>Math.max(0,cent(totC(c)-Math.min(pote(c),c.v))),atrasoS=()=>S.contas.some(c=>c.k==='s'&&devida(c)),proxC2=()=>S.contas.slice().sort((a,b)=>a.d-b.d)[0];
/* ---------- movimento: hora, dia da semana e quem está de olho ---------- */
const HORA=[1,1,.95,1.15,1.6,1.25,.7,.75,1.05,1.1],MANHA=1.3,RESTO=.945,horaM=h=>time().length?h?HORA[h]*RESTO:MANHA:HORA[h],movH=()=>S.ges<2?RG.movimento.comeco:horaM(Math.min(9,Math.floor(S.hd/HS)))*RG.movimento.semana[dataD(S.dia).getDay()],tamL=()=>['l2','fora','piz','esf','sor'].filter(tem).length/5,olho=()=>{const M=RG.movimento,g=gerNo();return parado<=60||S.ges<2?1:(g?M.gerente[nvG()]:M.sozinha)*(1-M.grande[g?'gerente':'sozinha']*tamL())};
/* ---------- sair no meio do dia sem perder nada: quem já comeu paga, e o ingrediente do que não foi entregue volta ---------- */
function vivoS(){const r={v:0,g:0,n:0,k:0,e:INGR.map(()=>0)},dv=t=>{for(const g of LANCHES[t].r)r.e[g]+=KS()},m=KS(),gd=tem('atend')&&!foraH('atend')?.5:1;for(const e of EST){for(let i=0;i<e.q+(e.c?1:0);i++)dv(e.i)}for(const p of[...JOGS.map(j=>j.p),...Object.values(EQ)])p.leva.forEach(dv);
 for(const c of GENTE)if(c.fase==='come'||c.fase==='paga'){r.v+=c.vl;r.n+=c.itens.filter(prato_).length||1;if(c.fase==='come')r.g+=c.vl*.1*gd}else if(c.fase==='espera')c.dados.forEach(dv);for(const s of SEATS)r.g+=(s.gor||0)*gd;
 for(const k of['v','g','k'])r[k]=cent(r[k]);return r}
function poeVivo(b,o){const w=o.vivo,f=(v,m)=>Number.isFinite(v)?cl(v,0,m):0;if(!w||typeof w!=='object')return;const v=cent(f(w.v,1e9)),g=cent(f(w.g,1e8)),k=Math.min(v,cent(f(w.k,1e8)));b.din=cent(b.din+v+g-k);b.fin.v=cent(b.fin.v+v);b.fin.g=cent(b.fin.g+g);b.fin.k=cent(b.fin.k+k);b.vend+=Math.floor(f(w.n,99));if(Array.isArray(w.e))b.est=b.est.map((q,i)=>q+Math.floor(f(w.e[i],1e4)))}
/* jogo de antes do calendário: começa no dia 1 de um mês novo, sem nada a pagar. Equipe, compras e nível continuam */
function calend(b,o,v4){const f=(v,m=1e12)=>Number.isFinite(v)?cl(v,0,m):0;b.ac=ac0();b.pot=pot0();b.vm={v:0,d:0};b.mx=0;b.v12=[];b.mv=0;b.a13=0;b.ud=null;
 if(o.cal){for(const [k,z] of[['ac',b.ac],['pot',b.pot],['vm',b.vm]])if(o[k]&&typeof o[k]==='object')for(const i in z)z[i]=f(o[k][i]);b.mx=f(o.mx,99);if(Array.isArray(o.v12))b.v12=o.v12.slice(-12).map(v=>f(v));b.mv=f(o.mv,1e9);b.a13=f(o.a13,9999);if(o.ud&&typeof o.ud==='object')b.ud={e:f(o.ud.e,1e9),c:f(o.ud.c,1e9)};for(const id in b.eqp)b.eqp[id].p13=f(o.eqp&&o.eqp[id]&&o.eqp[id].p13);poeVivo(b,o);return}
 if(v4)b.est=b.est.map(v=>Math.min((120+40*(b.u.prat||0))*Math.pow(2,b.loja-1),Math.round(v/5)));
 if(b.ha.d)b.arq=[...b.arq,{loja:b.loja,ha:b.ha}].slice(-20);b.ha=ha0();b.hl=[];b.hist=[];b.fin=fin0();b.avs=[];b.rg=[];b.imp=null;b.contas=[];b.kw={};b.med={l:0,a:0,g:0,v:0};b.res=0;b.dc=0;b.dia=1;b.hd=0;b.fase='dia';b.din=cent(b.din+b.cx);b.cx=0;b.renda=0;if(!v4&&(b.vend>0||b.tut>2)&&b.c.m1!==true)b.din=Math.max(b.din,Math.round(COMPRAS.find(c=>c.id==='m1').p*Math.pow(2.3,b.loja-1)));b.s0=b.din;b.met=[];if(b.ges<2&&Object.keys(b.eqp).length)b.ges=2;
 for(const id in b.eqp){const e=b.eqp[id];Object.assign(e,{ad:1-182,ct:'i',cf:0,fg:0,d3:0,fe:0,p13:0,fr:0,di:0,cv:0,av:0,mt:'',hu:Math.max(60,e.hu)})}b.nov=b.vend>0?3:0}
/* ficha de trabalho: ad entrada, ct contrato (e experiência, i sem prazo), cf fim da experiência, fa faltas, adv advertências, fg FGTS, d3 13º e fe férias guardados */
const fichaT=(ad,ct)=>({ad,ct,cf:ct==='e'?ad+TR.experiencia.dias-1:0,fa:0,adv:0,fg:0,d3:0,fe:0});
/* ---------- cena ---------- */
const tela=$('tela');let R;
try{R=new T.WebGLRenderer({canvas:tela,antialias:true,powerPreference:'high-performance'})}catch(e){$('jog').textContent='Este aparelho não abre 3D';throw e}
const NOVA='outputColorSpace' in R,srgb=t=>{if(NOVA)t.colorSpace='srgb';else t.encoding=T.sRGBEncoding;return t};
if(NOVA)R.outputColorSpace='srgb';else R.outputEncoding=T.sRGBEncoding;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const hx=c=>{const k=new T.Color(c);if(!NOVA)k.convertSRGBToLinear();return k};
const C=new T.Scene();C.background=new T.Color('#8ccfb6');
const cam=new T.PerspectiveCamera(42,1,1,90);let dist=24;
const LZ=NOVA?Math.PI:1;
const hemi=new T.HemisphereLight('#fff4e2','#c9a58c',.55*LZ);C.add(hemi);
const sol=new T.DirectionalLight('#fff1d6',.55*LZ);sol.position.set(9,20,11);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-15,right:15,top:18,bottom:-18,near:1,far:60});sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;C.add(sol);C.add(sol.target);
let pr=Math.min(devicePixelRatio||1,2);
let sobra=0;const altT=()=>innerHeight+sobra;
function tam(){sobra=0;if(navigator.standalone&&innerHeight>innerWidth){const d=screen.height-innerHeight;if(d>0&&d<=90)sobra=d}document.documentElement.classList.toggle('ios',sobra>0);tela.style.height=sobra?altT()+'px':'';const w=innerWidth,h=altT();R.setPixelRatio(pr);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dist=cl(11.4/(2*Math.tan(cam.fov*Math.PI/360)*cam.aspect),22,31)}
addEventListener('resize',tam);
function canv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
const texC=c=>{const t=srgb(new T.CanvasTexture(c));t.anisotropy=4;return t};
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* ---------- modelos ---------- */
const PECA={},BASE={},CLIP={};let matK;const PX={};
const FONTE="'Baloo 2',ui-rounded,'Arial Rounded MT Bold',system-ui,sans-serif";
const glb=u=>new Promise((o,n)=>new T.GLTFLoader().load(u,o,undefined,n)),img=u=>new Promise((o,n)=>{const i=new Image();i.onload=()=>o(i);i.onerror=n;i.src=u});
function peca(n,x=0,y=0,z=0,ry=0,s=1,pai=C){const g=new T.Group(),m=PECA[n].clone();g.add(m);g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);if(pai)pai.add(g);return g}
const CEL={rogue:{r:[[0,2],[1,2],[2,2],[3,2]],r2:[[0,3],[1,3],[2,3],[3,3]],c:[[6,4],[7,4]],h:[[2,0],[3,0],[2,1],[3,1]],p:[[0,0],[1,0],[0,1],[1,1]]},
 mage:{r:[[0,2],[1,2],[2,2],[3,2]],r2:[[0,3],[1,3],[2,3],[3,3]],c:[[14,3],[15,3]],h:[[2,0],[3,0],[2,1],[3,1]],p:[[0,0],[1,0],[0,1],[1,1],[14,5],[15,5]]},
 knight:{r:[[6,1],[7,1],[6,0],[7,0]],r2:[[14,0],[15,0],[0,3],[1,3]],c:[[14,3],[15,3],[14,2],[15,2]],h:[[2,0],[3,0],[2,1],[3,1]],p:[[0,0],[1,0],[0,1],[1,1]]},
 barbarian:{r:[[12,1],[13,1],[12,0],[13,0],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3],[14,0],[15,0],[14,1],[15,1]],r2:[[4,2],[5,2],[4,3],[5,3]],c:[[6,4],[7,4],[6,5],[7,5],[14,3],[15,3],[14,2],[15,2]],h:[[2,0],[3,0],[2,1],[3,1]],p:[[0,0],[1,0],[0,1],[1,1],[14,4],[15,4],[14,5],[15,5]]}};
const matP={};
function roupa(mod,cor){const k=mod+JSON.stringify(cor);if(matP[k])return matP[k];
 const c=canv(256,256,(g,w,h)=>{g.drawImage(PX[mod],0,0,w,h);for(const q in cor){const n=new T.Color(cor[q]);if(NOVA)n.convertLinearToSRGB();const a=[n.r*255,n.g*255,n.b*255];for(const [x,y] of CEL[mod][q]||[]){const d=g.getImageData(x*w/16,y*h/8,w/16,h/8),p=d.data;let m=0;for(let i=0;i<p.length;i+=4)m+=p[i]*.3+p[i+1]*.6+p[i+2]*.1;m=Math.max(20,m/(p.length/4));for(let i=0;i<p.length;i+=4){const l=cl((p[i]*.3+p[i+1]*.6+p[i+2]*.1)/m,.6,1.3);for(let j=0;j<3;j++)p[i+j]=a[j]*l}g.putImageData(d,x*w/16,y*h/8)}}});
 const t=texC(c);t.flipY=false;return matP[k]=new T.MeshLambertMaterial({map:t,skinning:true})}
function clona(o){const s=[],d=[];const n=o.clone();o.traverse(x=>s.push(x));n.traverse(x=>d.push(x));const M=new Map(s.map((x,i)=>[x,d[i]]));s.forEach((x,i)=>{if(x.isSkinnedMesh){const y=d[i];y.skeleton=x.skeleton.clone();y.skeleton.bones=x.skeleton.bones.map(b=>M.get(b));y.bindMatrix.copy(x.bindMatrix);y.bind(y.skeleton,y.bindMatrix);y.frustumCulled=false}});return n}
const matSom=new T.MeshBasicMaterial({map:null,transparent:true,depthWrite:false,opacity:.34}),geoP=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
class Pessoa{
 constructor(mod,cor,x,z){this.g=new T.Group();this.b=clona(BASE[mod]);this.g.add(this.b);this.b.traverse(o=>{if(o.isMesh){if(/Hat|Helmet/.test(o.name))o.visible=false;else o.material=roupa(mod,cor)}});this.mod=mod;
  this.sb={};this.g.position.set(x,0,z);C.add(this.g);
  this.os={};this.b.traverse(o=>{if(o.isBone)this.os[o.name.replace(/[._]/g,'').toLowerCase()]=o});
  this.mx=new T.AnimationMixer(this.b);this.ac={};this.an='';this.anima('Idle');this.vel=3;this.rota=[];this.pilha=new Pilha(this.g,0,1.02,.78,.5);this.leva=[];this.cx=[];this.cxg=null;this.dir=0;this.mx.update(Math.random()*2)}
 anima(n,v=1){let a=this.ac[n];if(!a){a=this.ac[n]=this.mx.clipAction(CLIP[n])}a.timeScale=v;if(this.an===n)return;const o=this.ac[this.an];a.reset().play();if(o)a.crossFadeFrom(o,.16,false);this.an=n}
 poe(l){this.leva=l;this.pilha.poe(l);if(l.length&&!this.bdj){this.bdj=new T.Mesh(bandeja(),matV);this.bdj.position.set(0,.99,.78);this.g.add(this.bdj)}if(this.bdj)this.bdj.visible=l.length>0}
 poeCx(l){this.cx=l;descarta(this.cxg);this.cxg=null;if(!l.length)return;const M=mont(),g=this.cxg=new T.Group();l.slice(-2).forEach((i,k)=>{caixaI(M,i,0,k*.33,0,0,.4);etiqueta(M,0,k*.33,0,.4)});g.add(M.fim());if(l.length>1){const s=new T.Sprite(numCx(l.length));s.scale.setScalar(.72);s.position.set(.72,.42,.1);s.renderOrder=7;g.add(s)}g.position.set(0,.74,.8);this.g.add(g)}
 ir(pts){this.rota=pts.map(p=>[p[0],p[1]])}
 get andando(){return this.rota.length>0}
 anda(dt){if(!this.rota.length)return true;const [x,z]=this.rota[0],p=this.g.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),q=this.vel*dt;if(d<=q){p.x=x;p.z=z;this.rota.shift();return !this.rota.length}p.x+=dx/d*q;p.z+=dz/d*q;this.olha(Math.atan2(dx,dz),dt);return false}
 olha(a,dt){let d=a-this.dir;d=Math.atan2(Math.sin(d),Math.cos(d));this.dir+=d*Math.min(1,dt*13);this.g.rotation.y=this.dir}
 mexe(dt){this.mx.update(dt);if(this.aus==='bra'){this.g.updateMatrixWorld(true);for(const [l,q] of[['l',1],['r',-1]]){mira(this.os['upperarm'+l],this.os['lowerarm'+l],this.dir,q*.45,-.8,.35);mira(this.os['lowerarm'+l],this.os['wrist'+l]||this.os['hand'+l],this.dir,-q*.95,.12,.42)}}else if(this.leva.length||this.cx.length||this.comSac){this.g.updateMatrixWorld(true);for(const l of['l','r']){mira(this.os['upperarm'+l],this.os['lowerarm'+l],this.dir,l==='l'?.1:-.1,-.62,.8);mira(this.os['lowerarm'+l],this.os['wrist'+l]||this.os['hand'+l],this.dir,l==='l'?-.1:.1,.12,1)}}}
 fora(){C.remove(this.g);this.mx.stopAllAction();this.b.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton.boneTexture){o.skeleton.boneTexture.dispose();o.skeleton.boneTexture=null}})}
}
const v1=V(0,0,0),v2=V(0,0,0),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion();
function mira(o,f,dir,x,y,z){if(!o||!f)return;o.updateWorldMatrix(true,true);v1.setFromMatrixPosition(o.matrixWorld);v2.setFromMatrixPosition(f.matrixWorld).sub(v1).normalize();const c=Math.cos(dir),s=Math.sin(dir);v1.set(x*c+z*s,y,-x*s+z*c).normalize();q1.setFromUnitVectors(v2,v1);o.getWorldQuaternion(q2);o.parent.getWorldQuaternion(q3);o.quaternion.copy(q3.invert().multiply(q1).multiply(q2));o.updateMatrixWorld(true)}
class Pilha{constructor(pai,x,y,z,esc=.62,col=1){this.col=col;this.g=new T.Group();this.g.position.set(x,y,z);pai.add(this.g);this.e=esc;this.m=[];this.k=''}
 poe(l){const k=l.join();if(k===this.k)return;this.k=k;for(const m of this.m)this.g.remove(m);this.m=l.map((t,i)=>{const m=lanche(t);m.scale.setScalar(this.e);m.position.y=Math.floor(i/this.col)*this.e*.78;if(this.col>1)m.position.x=(i%2-.5)*this.e*(this.dx||1.05);m.rotation.y=i*.7;this.g.add(m);return m})}}
let MISTO;
/* copo com tampa e canudo */
const copoG=()=>guardaG('copo',M=>{M.geo(torno([[0,0],[.19,0],[.2,.02],[.25,.5],[.25,.52]],22),'#e0304a').geo(torno([[.213,.16],[.242,.4]],22),'#fff6e8',0,0,0,0,0,0,V(1.02,1,1.02)).geo(torno([[.275,.5],[.28,.53],[.27,.57],[.2,.6],[0,.6]],22),'#fff8ee').geo(cil(.026,.026,.36,8),'#2d7ff0',.05,.74,0,0,0,-.16)});
const natG=()=>guardaG('natural',M=>{const tri=(e,h)=>{const f=new T.Shape(),P=[[-.5,.32],[.5,.32],[0,-.5]].map(([x,y])=>[x*e,y*e]),q=.16;for(let i=0;i<3;i++){const a=P[i],b=P[(i+1)%3],c=P[(i+2)%3],m=(u,v)=>[u[0]+(v[0]-u[0])*q,u[1]+(v[1]-u[1])*q],p=m(a,b),r=m(b,a),s=m(b,c);i?f.lineTo(...p):f.moveTo(...p);f.lineTo(...r);f.quadraticCurveTo(b[0],b[1],...s)}return new T.ExtrudeGeometry(f,{depth:h,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:5}).rotateX(-Math.PI/2)};
 M.geo(tri(1.02,.1),'#8a5a33',0,.03,0).geo(tri(1.2,.035),'#6fbf3f',0,.17,0,0,.1).geo(tri(1.06,.06),'#e23d32',0,.25,0,0,-.05).geo(tri(1.14,.02),'#ffcf3f',0,.35,0,0,.06).geo(tri(1.22,.03),'#58a832',0,.41,0,0,-.08).geo(tri(1.02,.1),'#8a5a33',0,.5,0);for(const [x,z] of[[-.2,-.12],[.18,-.14],[.02,.12],[-.03,-.2]])M.geo(esf(.03,6),'#d9a866',x,.635,z);M.geo(cil(.015,.015,.4,6),'#f3dcae',0,.78,-.04).geo(esf(.075,10),'#5f9b34',0,.93,-.04)});
function lanche(t){const g=new T.Group();if(NOVOG[t]){const c=new T.Mesh(NOVOG[t](),matV);c.castShadow=c.receiveShadow=true;g.add(c);return g}if(t===3){const c=new T.Mesh(copoG(),matV);c.castShadow=c.receiveShadow=true;g.add(c)}else if(t===0)g.add(MISTO.clone());else if(t===1)g.add(PECA.food_burger.clone());else{const c=new T.Mesh(natG(),matV);c.castShadow=c.receiveShadow=true;g.add(c)}return g}
/* ---------- som ---------- */
let AC=null;
function toca(n){if(!S.som||!AC||AC.state!=='running')return;try{const t=AC.currentTime,f={pega:[[520,.05]],poe:[[380,.05]],din:[[880,.05],[1320,.09]],compra:[[523,.08],[659,.08],[784,.08],[1046,.2]],ruim:[[240,.12],[170,.2]],ok:[[660,.07],[880,.1]],buzina:[[392,.1],[494,.18]]}[n];let d=0;for(const [h,l] of f){const o=AC.createOscillator(),g=AC.createGain();o.type=n==='ruim'?'sawtooth':'triangle';o.frequency.value=h;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(n==='ruim'?.05:.11,t+d+.008);g.gain.exponentialRampToValueAtTime(.001,t+d+l+.05);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+l+.08);d+=l}}catch(e){}}
function ligaSom(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume().catch(()=>{})}catch(e){}}
/* ---------- estado vivo ---------- */
let tSalva=0,mcx,J,EST=[],FILA=[],GENTE=[],EQ={},SEATS=[],PADS=[],loja,notas,seta,tCheg=1,tServe=0,sujoT=0,ganhoJ=0,tRenda=0,pausa=true,relogio=0,placaL=null;
const CAIXA=[-.7,.3],CXC=[.3,.3],noCx=p=>perto(p,CAIXA[0],CAIXA[1],1.15)||perto(p,CXC[0],CXC[1],.85);
const VOOS=[];
function voa(o,de,para,t=.28,fim){if(VOOS.length>26){fim&&fim();return}o.position.copy(de);C.add(o);VOOS.push({o,de:de.clone(),para,t:0,T:t,fim})}
function junta(l){const P=[],N=[],K=[];for(const [g0,cs] of l){const gs=g0.groups.slice(),ix=g0.index,p=g0.attributes.position,n=g0.attributes.normal;for(const q of gs){const c=hx(cs[q.materialIndex]);for(let i=q.start;i<q.start+q.count;i++){const a=ix?ix.getX(i):i;P.push(p.getX(a),p.getY(a),p.getZ(a));N.push(n.getX(a),n.getY(a),n.getZ(a));K.push(c.r,c.g,c.b)}}g0.dispose()}const g=new T.BufferGeometry();[['position',P],['normal',N],['color',K]].forEach(([k,v])=>g.setAttribute(k,new T.Float32BufferAttribute(v,3)));return g}
const nota=v=>notaV(v||20*mult());
/* balões de pedido */
const BALAO={},FUB=[['#fff','#f1e6d2'],['#fff3c2','#ffd35c'],['#ffd9d6','#ff8f8f']];let ICO=[];
/* corta a sobra em volta do desenho e amplia para o quadro todo */
function enche(c){const n=c.width,d=c.getContext('2d').getImageData(0,0,n,n).data;let a=n,b=0,e=n,f=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(d[(y*n+x)*4+3]>30){a=Math.min(a,x);b=Math.max(b,x);e=Math.min(e,y);f=Math.max(f,y)}const m=Math.max(b-a,f-e)+1,k=n*.96/m;return canv(n,n,g=>g.drawImage(c,n/2-(a+b+1)/2*k,n/2-(e+f+1)/2*k,n*k,n*k))}

function balao2(t,q,h,b){const k='b'+t+'-'+q+'-'+h+'-'+b;if(BALAO[k])return BALAO[k];const w=q>1?420:360,c=canv(w,256,g=>{const cor=['#2fae66','#f2a516','#e0304a'][h],m=w/2;{const q=g.createLinearGradient(0,60,0,204);q.addColorStop(0,FUB[h][0]);q.addColorStop(1,FUB[h][1]);g.fillStyle=q}g.strokeStyle=cor;g.lineWidth=13;rr(g,14,14,w-28,190,46);g.fill();g.stroke();g.fillStyle=cor;g.beginPath();g.moveTo(m-32,204);g.lineTo(m,248);g.lineTo(m+32,204);g.fill();g.fillStyle=FUB[h][1];g.beginPath();g.moveTo(m-20,196);g.lineTo(m,228);g.lineTo(m+20,196);g.fill();g.drawImage(ICO[t],26,34,146,146);if(q>1){g.fillStyle='#33211a';g.font='800 84px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText(q,200,116)}g.drawImage(ICO[b],w-172,34,146,146)});return BALAO[k]=new T.SpriteMaterial({map:texC(c),depthTest:false,transparent:true})}

function balao(t,q,h){const k=t+'-'+q+'-'+h;if(BALAO[k])return BALAO[k];const c=canv(256,256,g=>{const cor=['#2fae66','#f2a516','#e0304a'][h];{const q=g.createLinearGradient(0,60,0,204);q.addColorStop(0,FUB[h][0]);q.addColorStop(1,FUB[h][1]);g.fillStyle=q}g.strokeStyle=cor;g.lineWidth=13;rr(g,14,14,228,190,46);g.fill();g.stroke();g.beginPath();g.moveTo(98,204);g.lineTo(128,246);g.lineTo(158,204);g.closePath();g.fill();g.fillStyle=cor;g.beginPath();g.moveTo(96,204);g.lineTo(128,248);g.lineTo(160,204);g.fill();g.fillStyle=FUB[h][1];g.beginPath();g.moveTo(108,196);g.lineTo(128,228);g.lineTo(148,196);g.fill();const w=q>1?138:168;g.drawImage(ICO[t],q>1?20:44,q>1?40:25,w,w);if(q>1){g.fillStyle='#33211a';g.font='800 84px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText(q,196,116)}});return BALAO[k]=new T.SpriteMaterial({map:texC(c),depthTest:false,transparent:true})}
let BRAVO,FELIZ;
function simb(cor,f){return new T.SpriteMaterial({map:texC(canv(128,128,g=>{g.fillStyle=cor;g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(64,64,54,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.fillStyle='#fff';g.lineCap='round';g.lineWidth=10;f(g)})),depthTest:false,transparent:true})}
function icones(){const n=192,rt=new T.WebGLRenderTarget(n,n);if(NOVA)rt.texture.colorSpace='srgb';const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#e8c9ae',.95*LZ));const d=new T.DirectionalLight('#fff',.55*LZ);d.position.set(2,4,3);s.add(d);const k=new T.PerspectiveCamera(26,1,.1,20);k.position.set(0,1.75,2.6);k.lookAt(0,.36,0);
 ICO=LANCHES.map((_,t)=>{const o=lanche(t);if(t===4||t===5){o.rotation.x=.62;o.position.y=.16;o.scale.setScalar(1.12)}s.add(o);R.setClearColor(0,0);R.setRenderTarget(rt);R.clear();R.render(s,k);const b=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,b);s.remove(o);const c=canv(n,n,g=>{const i=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=(y*n+x)*4,e=((n-1-y)*n+x)*4,al=b[a+3];for(let j=0;j<3;j++){let v=al?Math.min(255,b[a+j]*255/al):0;i.data[e+j]=ICOLIN?255*Math.pow(v/255,1/2.2):v}i.data[e+3]=al}g.putImageData(i,0,0)});return c});ICO[6]=enche(ICO[6]);R.setRenderTarget(null);rt.dispose()}
const ICOLIN=true;
/* ---------- BLOCO B: pizza, esfirra e sorvete, com a segunda cozinha ----------
   peças do KayKit pintadas por vértice (uma só peça na tela) + massas e coberturas no mesmo estilo: cantos redondos, cores chapadas, degradê leve */
const IDL=['','l1','l2','beb','piz','esf','sor'],EXTRA=[3,6],prato_=t=>!EXTRA.includes(t);
const ANX={x0:6.5,x1:13,z0:-8,z1:-1},temAnx=()=>tem('piz');
/* peça do kit com a cor da textura gravada nos vértices; f muda a cor (ex.: assar) */
const PVC={};let pixK=null;function kitV(n,f){const k=n+(f||'');if(PVC[k])return PVC[k];if(!pixK){const i=matK.map.image,c=canv(i.width,i.height,g=>g.drawImage(i,0,0));pixK={d:c.getContext('2d').getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height}}
 const G=new T.Group(),o=PECA[n].clone();o.updateMatrixWorld(true);const mu=f&&new T.Color(f);o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry.clone(),u=lerA(g.attributes.uv),q=g.attributes.uv.count,C3=new Float32Array(q*3);for(let i=0;i<q;i++){const x=cl(Math.floor(u[0](i)*pixK.w),0,pixK.w-1),y=cl(Math.floor(u[1](i)*pixK.h),0,pixK.h-1),e=(y*pixK.w+x)*4,c=hx('rgb('+pixK.d[e]+','+pixK.d[e+1]+','+pixK.d[e+2]+')');if(mu)c.multiply(mu);C3[i*3]=c.r;C3[i*3+1]=c.g;C3[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(C3,3));const r=new T.Mesh(g,matV);r.applyMatrix4(m.matrixWorld);G.add(r)});return PVC[k]=G}
/* disco com a borda um pouco torta, para não parecer carimbo */
function massa(r,h,tr,s=0,n=36){const g=torno([[0,0],[r-.03,0],[r,h*.35],[r-.012,h*.8],[r-.05,h],[0,h]],n),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+tr*(Math.sin(a*3+s)+.6*Math.sin(a*7+s*2));p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();return g}
function anelT(r,t,tr,s=0){const g=new T.TorusGeometry(r,t,9,40),p=g.attributes.position;g.rotateX(Math.PI/2);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),k=1+tr*(Math.sin(a*3+s)+.6*Math.sin(a*7+s*2)),y=p.getY(i);p.setXYZ(i,x*k,(y>0?y*1.15:y*.6)*(1+.14*Math.sin(a*6+s)),z*k)}g.computeVertexNormals();return g}
const pizzaG=()=>guardaG('pizza',M=>{const R1=.47;M.geo(massa(R1-.02,.07,.008),'#d9933f').geo(anelT(R1-.05,.062,.008),'#eeb060',0,.075,0);
 for(const [a,s] of[[.4,1],[1.5,.7],[2.7,1.1],[3.9,.8],[5.2,1]])M.geo(esf(.05,8),'#c47a33',Math.cos(a)*(R1-.045),.128,Math.sin(a)*(R1-.045),0,-a,0,V(.75*s,.32,1.3*s));
 M.geo(massa(R1-.095,.03,.012,1),'#d23c28',0,.066,0).geo(massa(R1-.13,.035,.03,2),'#ffcf4a',0,.078,0);
 for(const [x,z,r] of[[-.14,.09,.075],[.12,-.15,.09],[.16,.13,.06],[-.13,-.17,.06]])M.geo(massa(r,.014,.05,x*9,16),'#ffe28c',x,.108,z);
 [[-.19,-.05],[.02,.21],[.2,-.02],[-.02,-.06],[-.04,-.25]].forEach(([x,z],i)=>M.obj(kitV('food_ingredient_tomato_slice'),x,.112+(i%2)*.004,z,i*1.3,.24));
 for(const [x,z,a] of[[-.12,.18,.4],[.12,.09,2],[.08,-.21,3.6],[-.23,-.19,5]])M.geo(esf(.05,8),'#3f9a45',x,.14,z,0,a,0,V(1.35,.28,.7)).geo(cub(.1,.006,.01,.002),'#2d7a35',x,.154,z,0,a);
 for(const [x,z] of[[.24,.13],[-.08,.06],[.1,-.1]])M.geo(new T.TorusGeometry(.026,.013,7,12),'#3a3140',x,.13,z,Math.PI/2)});
/* esfirra aberta, triangular, com a borda dobrada e carne no meio */
function esfirra1(M,X,Z,ry,s,Y=0){const P=(r,q)=>{const l=[];for(let i=0;i<36;i++){const a=i/36*Math.PI*2,k=r*(1+.2*Math.cos(3*a)-.02*Math.cos(6*a));l.push([Math.sin(a)*k,Math.cos(a)*k])}return l},T1=(g,c,x,y,z,sc=1,e)=>{const co=Math.cos(ry),si=Math.sin(ry);M.geo(g,c,X+(x*co+z*si)*s,Y+y*s,Z+(-x*si+z*co)*s,0,ry,0,e?e.clone().multiplyScalar(s):s*sc)};
 const f=new T.Shape(P(.3).map(q=>new T.Vector2(q[0],q[1])));T1(new T.ExtrudeGeometry(f,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}).rotateX(-Math.PI/2),'#d18d3e',0,.02,0);
 const c=new T.CatmullRomCurve3(P(.275).map(q=>V(q[0],0,-q[1])),true),b=new T.TubeGeometry(c,54,.058,8,true);T1(b,'#efb364',0,.1,0,1,V(1,.95,1));
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3;T1(esf(.062,8),'#cf8638',Math.sin(a)*.315,.12,-Math.cos(a)*.315,1,V(1,.7,1))}
 const m=new T.Shape(P(.235).map(q=>new T.Vector2(q[0],q[1])));T1(new T.ExtrudeGeometry(m,{depth:.03,bevelEnabled:false}).rotateX(-Math.PI/2),'#7a3f24',0,.075,0);
 [[0,0,.075],[.1,.05,.062],[-.1,.06,.066],[.03,-.11,.06],[-.04,.12,.055],[.09,-.05,.055],[-.1,-.04,.058],[.02,.17,.0001],[-.15,.1,.045],[.15,.1,.045],[0,-.18,.045]].forEach(([x,z,r],i)=>r>.01&&T1(esf(r,8),['#8f4b2b','#a35a34','#7d4225'][i%3],x,.112,z,1,V(1,.62,1)));
 for(const [x,z,k] of[[.05,.05,'#e0452f'],[-.06,-.09,'#e0452f'],[-.11,.02,'#4aa551'],[.08,-.12,'#4aa551'],[.01,.13,'#4aa551']])T1(cub(.045,.03,.045,.008),k,x,.158,z)}
const esfG=()=>guardaG('esf',M=>{esfirra1(M,0,-.2,Math.PI,.78);esfirra1(M,-.24,.17,.15,.78);esfirra1(M,.24,.17,-.15,.78)});
/* taça de sorvete: três bolas, calda, canudo de biscoito e cereja */
const bola=(M,c,x,y,z,r)=>{const g=new T.SphereGeometry(r,16,11),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),a=Math.atan2(Z,X),k=Y<-.25*r?1+.13*(1+.5*Math.sin(a*6+x*20)):1;p.setXYZ(i,X*k,Math.max(Y,-.62*r),Z*k)}g.computeVertexNormals();M.geo(g,c,x,y,z)};
const sorvG=()=>guardaG('sorv',M=>{M.geo(torno([[0,0],[.17,0],[.18,.03],[.06,.06],[.055,.13],[.1,.16],[.31,.3],[.345,.4],[.32,.4],[.285,.31],[0,.27]],24),'#dff3fb').geo(torno([[.3,.0],[.352,.0],[.352,.035],[.3,.035]],24),'#ffffff',0,.385,0);
 bola(M,'#ff9fb6',-.135,.47,.07,.165);bola(M,'#7b4a32',.135,.47,.07,.165);bola(M,'#fff0cf',0,.5,-.12,.17);bola(M,'#fff0cf',0,.665,.02,.15);
 const cal=massa(.115,.05,.12,1,20);M.geo(cal,'#5a2f1e',0,.757,.02).geo(esf(.058,10),'#e0304a',0,.845,.02).geo(cil(.008,.008,.1,5),'#4c8a3c',.02,.925,.02,0,0,-.35);
 M.geo(cil(.038,.038,.44,10),'#e2a659',.24,.68,-.1,0,0,-.42).geo(cil(.04,.04,.05,10),'#b9762f',.29,.79,-.1,0,0,-.42).geo(cil(.04,.04,.05,10),'#b9762f',.235,.67,-.1,0,0,-.42);
 for(const [x,y,z,k] of[[-.2,.6,.16,'#3f86c4'],[-.09,.62,.17,'#ffd23f'],[.09,.62,.16,'#ffd23f'],[.19,.6,.15,'#ff7a2f'],[.13,.63,.05,'#5ac27d']])M.geo(cub(.045,.018,.018,.005),k,x,y,z,.5,x*9)});
const tacaS=()=>guardaG('taca',M=>{M.geo(torno([[0,0],[.17,0],[.18,.03],[.06,.06],[.055,.13],[.1,.16],[.31,.3],[.345,.4],[.32,.4],[.285,.31],[0,.27]],24),'#dff3fb').geo(massa(.2,.02,.12,2,18),'#f3b6bd',0,.265,0).geo(cil(.016,.016,.4,6),'#c9d3d9',.16,.48,0,0,0,-.5)});
/* ingredientes que o kit não tem: massa em bolas e pote de sorvete */
const bolaM=()=>guardaG('bolam',M=>{M.geo(massa(.42,.03,.05,1,20),'#fffaf0',0,0,0);for(const [x,z,r] of[[-.17,.08,.2],[.18,.1,.19],[.01,-.17,.2]])M.geo(esf(r,16),'#f3dcae',x,r*.68,z,0,0,0,V(1,.74,1)).geo(esf(r*.55,10),'#fbeccb',x-.02,r*1.12,z+.03,0,0,0,V(1,.42,1))});
const poteS=()=>guardaG('pote',M=>{M.geo(torno([[0,0],[.24,0],[.25,.02],[.3,.4],[0,.4]],20),'#ff9fb6').geo(torno([[.262,.12],[.29,.31]],20),'#fff6e8',0,0,0,0,0,0,V(1.02,1,1.02)).geo(torno([[0,0],[.315,0],[.325,.03],[.315,.08],[0,.09]],20),'#e0304a',0,.39,0);bola(M,'#ff9fb6',0,.2,.285,.07)});
const NOVOG={4:pizzaG,5:esfG,6:sorvG},ingG={o:()=>copoG(),m:bolaM,s:poteS},ingO=i=>{const m=new T.Mesh(ingG[INGR[i].g](),matV);const g=new T.Group();g.add(m);return g};
/* ---------- estações novas ---------- */
const letreiro=(M,t,x,y,z,w,c)=>M.mais(chapa(w,.34,matT(canv(320,96,(g,W,H)=>{g.fillStyle='#fff6e8';rr(g,3,3,W-6,H-6,26);g.fill();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';cabeT(g,t,W/2,H/2+5,W-40,64)}),1,1,true,{alphaTest:.5}),x,y,z,0));
const FRC=['#d63c35','#3f7fb3','#d9483b','#8b98a1','#2b2f37'],MTC=n=>n===4?'#e2b757':'#dfe6ea';
/* forno de pizza: câmara com boca acesa em cima da bancada */
function fornoP(M,x,z,n){const c=FRC[n],m=MTC(n);M.geo(cub(1.86,1.2,1.15,.12),c,x,1.62,z-.42).geo(cub(1.62,.62,.08,.04),m,x,1.5,z+.14).geo(cub(1.4,.4,.06,.02),'#2a1a14',x,1.47,z+.17).geo(cub(1.3,.08,.02,.005),'#ff8a2a',x,1.33,z+.2,0,0,0,1,matL).geo(cub(1.1,.05,.02,.005),'#ffd166',x,1.4,z+.2,0,0,0,1,matL).geo(cub(1.7,.08,.34,.03),m,x,1.06,z+.22).geo(cub(1.9,.09,1.2,.04),m,x,2.24,z-.42).geo(cil(.17,.17,.9,14),m,x+.55,2.66,z-.7).geo(cil(.24,.24,.09,14),'#33383f',x+.55,3.1,z-.7);
 for(const a of[-.72,.72])M.geo(cil(.055,.055,.05,12),'#33383f',x+a,1.96,z+.16,Math.PI/2);letreiro(M,'PIZZA',x,1.98,z+.166,1.1,n===4?'#8a6420':c)}
/* forno de esfirra: estufa de duas bandejas, com esfirras dentro */
function fornoE(M,x,z,n){const c=FRC[n],m=MTC(n);M.geo(cub(1.6,1.3,.16,.06),c,x,1.68,z-.86);for(const s of[-1,1])M.geo(cub(.14,1.3,.86,.05),c,x+s*.76,1.68,z-.45);M.geo(cub(1.68,.12,.98,.05),m,x,2.36,z-.45).geo(cub(1.6,.1,.9,.04),m,x,1.07,z-.45);for(const y of[1.2,1.74])M.geo(cub(1.36,.05,.74,.02),'#4a3a30',x,y,z-.44).geo(cub(1.3,.02,.02,.004),'#ffb35c',x,y+.42,z-.75,0,0,0,1,matL);for(const y of[1.23,1.77])for(const a of[-.42,0,.42])esfirra1(M,x+a,z-.32,a*2,.62,y);letreiro(M,'ESFIRRA',x,2.12,z-.01,1.15,n===4?'#8a6420':c);M.geo(cub(1.5,.26,.05,.02),c,x,2.12,z-.045)}
/* freezer de sorvete: balcão frio com cubas à vista */
function freezerS(M,x,z,n){const c=['#4aa3c9','#3f7fb3','#f2a0b2','#8b98a1','#2b2f37'][n],m=MTC(n);M.geo(cub(1.9,.86,1.9,.12),'#fdfefe',x,.5,z+.02).geo(cub(1.93,.3,1.93,.08),c,x,.3,z+.02).geo(cub(1.8,.1,1.2,.04),'#cfdde3',x,.93,z-.28);[['#ff9fb6',-.56,-.55],['#fff0cf',0,-.55],['#7b4a32',.56,-.55],['#b7e08a',-.56,-.02],['#ffcf5a',0,-.02],['#b58be0',.56,-.02]].forEach(([k,a,b],i)=>{M.geo(cub(.5,.1,.48,.04),m,x+a,.97,z+b).geo(massa(.2,.09,.07,i,16),k,x+a,.99,z+b).geo(esf(.09,9),k,x+a+.05,1.06,z+b-.03,0,0,0,V(1.3,.6,1))});M.geo(cub(1.86,.46,.03,.008),'#c4ecf8',x,1.2,z+.34,-.35,0,0,1,matGl);for(const s of[-1,1])M.geo(cub(.06,.5,.08,.02),m,x+s*.93,1.2,z+.34,-.35);M.geo(cub(1.94,.07,.12,.03),m,x,1.42,z+.24).geo(cub(1.9,.08,.5,.03),m,x,.97,z+.68);
 M.geo(cub(1.5,.5,.08,.03),c,x,1.75,z-.84);for(const s of[-1,1])M.geo(cub(.07,.9,.07,.02),m,x+s*.68,1.3,z-.86);letreiro(M,'SORVETE',x,1.76,z-.79,1.35,n===4?'#8a6420':['#2f7ea3','#3f7fb3','#c9485f','#5f707b'][n])}
/* ---------- a segunda cozinha ---------- */
function paredeAnx(M,n,m){const A=ANX,w=A.x1-A.x0,cx=(A.x0+A.x1)/2,cz=(A.z0+A.z1)/2,p=w/2;M.kit('wall',A.x0+p/2,0,-8.25,0,V(p/4,1,1),m).kit('wall_window_closed',A.x0+p*1.5,0,-8.25,0,V(p/4,1,1),m);for(const z of[-6.25,-2.75])M.kit('wall',A.x1+.25,0,z,-Math.PI/2,V(.875,.3,1),m);for(const s of[-1,1])M.kit('wall',cx+s*w/4,0,A.z1+.2,Math.PI,V(w/8,.3,1),m);
 const f=n?PARF[n]:'#e8cba8';if(n){const e=96,j=A.x0+p*1.5;M.mais(chapa(w,4,matT(canv(Math.round(w*e),4*e,g=>{PAREDE[n](g,e);g.clearRect((j-p/4-A.x0)*e,e,p/2*e,2*e)}),1,1,false,{alphaTest:.5}),cx,2,-7.985,0))}
 M.geo(cub(w+.5,.14,.62,.04),f,cx+.1,4.04,-8.25).geo(cub(.62,.1,A.z1-A.z0+.5,.04),f,A.x1+.25,1.22,cz).geo(cub(w+.5,.1,.62,.04),f,cx+.1,1.22,A.z1+.2);for(const z of PORTA)M.geo(cub(.62,1.5,.16,.04),f,6.25,.75,z)}
const dentroA=(x,z)=>x>6.2&&z<-.6,PASSA=[[7,-3.35],[5.1,-3.35]];
/* rota que sabe entrar e sair da segunda cozinha */
function rotaT(p,x,z){const a=p.g.position,de=dentroA(a.x,a.z),pa=dentroA(x,z);if(de===pa)return de?[[x,z]]:rotaT0(p,x,z);if(pa){const r=naCoz(a.z)?[]:rotaT0(p,5,-3.35);return[...r,PASSA[1],PASSA[0],[x,z]]}const q={g:{position:{x:5.1,z:-3.35}}};return[...PASSA,...rotaT0(q,x,z)]}
const tacaO=()=>{const g=new T.Group();g.add(new T.Mesh(tacaS(),matV));return g};
/* ---------- loja ---------- */
/* ====================================================================
   VERSÃO 2: ingredientes e caminhão, reforma da loja, uniformes, metas e rush
   ==================================================================== */
/* ---------- montador: junta várias peças numa só (menos trabalho para o celular) ---------- */
const matV=new T.MeshLambertMaterial({vertexColors:true}),matL=new T.MeshBasicMaterial({vertexColors:true}),matVid=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.42,depthWrite:false}),matGl=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.36,depthWrite:false});let matC;
const lerA=a=>{const r=a.array||a.data.array,d=!a.normalized?1:r instanceof Int8Array?127:r instanceof Uint8Array?255:r instanceof Int16Array?32767:65535;return[i=>a.getX(i)/d,i=>a.getY(i)/d,i=>a.getZ(i)/d,i=>a.getW(i)/d]};
function mont(){const B=new Map(),ex=[],v=V(0,0,0),n3=new T.Matrix3();
 const mt=(x,y,z,rx,ry,rz,s)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),s.isVector3?s:V(s,s,s));
 const mete=(g,M,mat,c)=>{let b=B.get(mat);if(!b)B.set(mat,b={P:[],N:[],U:[],K:[]});const p=lerA(g.attributes.position),n=lerA(g.attributes.normal),u=!c&&lerA(g.attributes.uv),ix=g.index,q=ix?ix.count:g.attributes.position.count;n3.getNormalMatrix(M);
  for(let i=0;i<q;i++){const a=ix?ix.getX(i):i;v.set(p[0](a),p[1](a),p[2](a)).applyMatrix4(M);b.P.push(v.x,v.y,v.z);v.set(n[0](a),n[1](a),n[2](a)).applyMatrix3(n3).normalize();b.N.push(v.x,v.y,v.z);if(c===1)b.K.push(g.attributes.color.getX(a),g.attributes.color.getY(a),g.attributes.color.getZ(a));else if(c)b.K.push(c.r,c.g,c.b);else b.U.push(u[0](a),u[1](a))}};
 const geom=b=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));if(b.K.length)g.setAttribute('color',new T.Float32BufferAttribute(b.K,3));else g.setAttribute('uv',new T.Float32BufferAttribute(b.U,2));g.userData.meu=1;return g};
 const M={kit(nome,x,y,z,ry=0,s=1,mat=matK){const o=PECA[nome],m=mt(x,y,z,0,ry,0,s);o.updateWorldMatrix(true,true);o.traverse(k=>{if(k.isMesh)mete(k.geometry,m.clone().multiply(k.matrixWorld),mat)});return M},
  obj(o,x,y,z,ry=0,s=1){const m=mt(x,y,z,0,ry,0,s);o.updateWorldMatrix(true,true);o.traverse(k=>{if(k.isMesh)mete(k.geometry,m.clone().multiply(k.matrixWorld),k.material,k.geometry.attributes.color?1:null)});return M},
  geo(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1,mat=matV){mete(g,mt(x,y,z,rx,ry,rz,s),mat,hx(c));g.dispose();return M},
  tex(g,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1){mete(g,mt(x,y,z,rx,ry,rz,s),mat);g.dispose();return M},
  mais(o){ex.push(o);return M},so(){return geom(B.get(matV))},
  fim(){const G=new T.Group();for(const [mat,b] of B){const o=new T.Mesh(geom(b),mat);if(mat!==matL&&mat!==matVid&&mat!==matGl)o.castShadow=o.receiveShadow=true;if(mat===matVid||mat===matGl)o.renderOrder=2;G.add(o)}for(const o of ex)G.add(o);return G}};return M}
function descarta(g){if(!g)return;if(g.parent)g.parent.remove(g);g.traverse(o=>{if(!o.isMesh)return;if(o.geometry.userData.meu)o.geometry.dispose();const m=o.material;if(m.userData.meu){if(m.map)m.map.dispose();m.dispose()}})}
const cil=(a,b,h,n=20,ab=false)=>new T.CylinderGeometry(a,b,h,n,1,ab),esf=(r,n=14)=>new T.SphereGeometry(r,n,Math.round(n*.7)),torno=(l,n=24)=>new T.LatheGeometry(l.map(a=>new T.Vector2(a[0],a[1])),n);
function cub(w,h,d,r=.05){r=Math.min(r,w/2-.004,h/2-.004,d/2-.004);const f=new T.Shape(),a=w/2-r,b=h/2-r;f.moveTo(-a,-b);f.lineTo(a,-b);f.lineTo(a,b);f.lineTo(-a,b);const g=new T.ExtrudeGeometry(f,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:1});return g.translate(0,0,-(d-2*r)/2)}
const matT=(c,rx=1,ry=1,basic,op)=>{const t=texC(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);const m=new(basic?T.MeshBasicMaterial:T.MeshLambertMaterial)(Object.assign({map:t},op));m.userData.meu=1;return m};
const chapa=(w,h,mat,x,y,z,rx=-Math.PI/2)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.geometry.userData.meu=1;m.position.set(x,y,z);m.rotation.x=rx;m.receiveShadow=!mat.isMeshBasicMaterial;return m};
/* troca as cores da folha de cores do kit, sem mexer nas outras peças */
const TINTA={};
function tinta(cs){const k=JSON.stringify(cs);if(TINTA[k])return TINTA[k];const t=texC(canv(256,256,g=>{g.drawImage(matK.map.image,0,0,256,256);for(const q in cs){const [x,y]=q.split(',').map(Number),d=g.createLinearGradient(0,y*64,0,y*64+64);d.addColorStop(0,cs[q][0]);d.addColorStop(1,cs[q][1]);g.fillStyle=d;g.fillRect(x*32,y*64,32,64)}}));t.flipY=false;return TINTA[k]=new T.MeshLambertMaterial({map:t})}
/* cada boneco vira uma peça só: 1 desenho em vez de 6 */
function uneBase(raiz){const L=[],fora=[];raiz.updateMatrixWorld(true);raiz.traverse(o=>{if(o.isSkinnedMesh)L.push(o);else if(o.isMesh)fora.push(o)});for(const o of fora)o.parent.remove(o);const A=L[0],P=[],N=[],U=[],I=[],W=[],v=V(0,0,0),n3=new T.Matrix3(),b0=new T.Matrix4().multiplyMatrices(A.skeleton.boneInverses[0],A.bindMatrix).invert();
 for(const o of L){const X=b0.clone().multiply(o.skeleton.boneInverses[0]).multiply(o.bindMatrix),g=o.geometry,[p,n,u,si,sw]=['position','normal','uv','skinIndex','skinWeight'].map(k=>lerA(g.attributes[k])),ix=g.index,q=ix?ix.count:g.attributes.position.count,mapa=o.skeleton.bones.map(b=>A.skeleton.bones.indexOf(b));n3.getNormalMatrix(X);for(let i=0;i<q;i++){const a=ix?ix.getX(i):i;v.set(p[0](a),p[1](a),p[2](a)).applyMatrix4(X);P.push(v.x,v.y,v.z);v.set(n[0](a),n[1](a),n[2](a)).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);U.push(u[0](a),u[1](a));for(let j=0;j<4;j++){I.push(mapa[si[j](a)]);W.push(sw[j](a))}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(I,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4));
 const m=new T.SkinnedMesh(g,A.material);m.name='corpo';A.parent.add(m);m.position.copy(A.position);m.quaternion.copy(A.quaternion);m.scale.copy(A.scale);m.updateMatrixWorld(true);m.bind(A.skeleton,A.bindMatrix);for(const o of L)o.parent.remove(o)}
/* foto de um objeto 3D para usar nos botões e janelas */
const FS={};
function fotoO(o,w,h,p,alvo,fov=26){if(!FS.s){const s=FS.s=new T.Scene();s.add(new T.HemisphereLight('#fff','#e8c9ae',.8*LZ));const d=new T.DirectionalLight('#fff',.5*LZ);d.position.set(2,4,3);s.add(d);FS.k=new T.PerspectiveCamera(26,1,.1,80)}const k=FS.k,W=w*2,H=h*2,rt=new T.WebGLRenderTarget(W,H);k.fov=fov;k.aspect=w/h;k.position.set(...p);k.lookAt(...alvo);k.updateProjectionMatrix();FS.s.add(o);R.setClearColor(0,0);R.setRenderTarget(rt);R.clear();R.render(FS.s,k);const b=new Uint8Array(W*H*4);R.readRenderTargetPixels(rt,0,0,W,H,b);R.setRenderTarget(null);FS.s.remove(o);rt.dispose();
 const c=canv(W,H,g=>{const i=g.createImageData(W,H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=(y*W+x)*4,e=((H-1-y)*W+x)*4,al=b[a+3];for(let j=0;j<3;j++)i.data[e+j]=al?255*Math.pow(b[a+j]/255,1/2.2):0;i.data[e+3]=al}g.putImageData(i,0,0)});return canv(w,h,g=>{g.imageSmoothingQuality='high';g.drawImage(c,0,0,w,h)})}
/* ---------- reforma da loja: 6 partes, 4 níveis ---------- */
const lin=(g,c,l,...p)=>{g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const dXad=(a,b)=>(g,s)=>{g.fillStyle=a;g.fillRect(0,0,s,s);g.fillStyle=b;g.fillRect(0,0,s/2,s/2);g.fillRect(s/2,s/2,s/2,s/2)};
const dTab=(cs,l)=>(g,s)=>{const w=s/4;for(let i=0;i<4;i++){const y0=[.1,.6,.35,.85][i]*s;for(let j=-1;j<2;j++){g.fillStyle=cs[(i*2+j+1)%2+(i%2)*2];g.fillRect(i*w,y0+j*s,w,s);g.fillStyle='rgba(90,50,20,.07)';for(let k=0;k<3;k++)g.fillRect(i*w+w*(.2+.27*k),y0+j*s+s*.08*k,s*.008,s*.7)}lin(g,l,s*.008,i*w,0,i*w,s);for(let j=-1;j<2;j++)lin(g,l,s*.008,i*w,y0+j*s,i*w+w,y0+j*s)}};
const dEsp=(cs,l)=>(g,s)=>{const h=s/8;for(const d of[0,1])for(let i=-6;i<14;i++){const y=i*h,x0=d*s/2,x1=x0+s/2,a=d?y:y+s/2,b=d?y+s/2:y;g.fillStyle=cs[(i+16+d*2)%4];g.beginPath();g.moveTo(x0,a);g.lineTo(x1,b);g.lineTo(x1,b+h);g.lineTo(x0,a+h);g.fill();lin(g,l,s*.006,x0,a,x1,b)}};
const dMar=(a,b,o,v)=>(g,s)=>{const m=s/2;for(let i=0;i<4;i++){const x=(i%2)*m,y=(i>>1)*m;g.fillStyle=(i===0||i===3)?a:b;g.fillRect(x,y,m,m);g.save();g.beginPath();g.rect(x,y,m,m);g.clip();for(let k=0;k<3;k++){g.strokeStyle=v;g.lineWidth=s*(.012-.003*k);g.beginPath();g.moveTo(x-m*.1,y+m*(.2+.3*k+.1*i));g.bezierCurveTo(x+m*.3,y+m*(.05+.4*k),x+m*.5,y+m*(.6-.1*i+.2*k),x+m*1.1,y+m*(.1+.35*k));g.stroke()}g.restore()}for(const p of[0,m,s]){lin(g,o,s*.012,p,0,p,s);lin(g,o,s*.012,0,p,s,p)}g.fillStyle=o;for(const x of[0,m,s])for(const y of[0,m,s]){const r=s*.055;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.fill()}};
const dLaj=(a,b,l)=>(g,s)=>{dXad(a,b)(g,s);for(const p of[0,s/2,s]){lin(g,l,s*.02,p,0,p,s);lin(g,l,s*.02,0,p,s,p)}};
/* [desenho, tamanho] do salão e da cozinha */
const PISO=n=>[null,[dTab(['#efcf9b','#e6bf85','#f3d8a9','#dfb478'],'#b98a55'),4,dLaj('#f4f6f5','#e3ecea','#c3d2cf'),2],[dXad('#fff3dc','#ea8a72'),2.4,dLaj('#ffffff','#a9d6d3','#dfeceb'),1.5],[dEsp(['#8a5633','#9c6540','#7a4a2b','#93603b'],'#5b3520'),3,dLaj('#5d6872','#6a7580','#47515a'),2],[dMar('#fbf8f2','#efe9df','#c99f4a','rgba(150,140,128,.15)'),4,dMar('#f4f5f5','#e2e6e8','#b9c1c6','rgba(130,140,150,.25)'),3]][n];
/* parede do fundo, 12 x 4, com buraco nas janelas. e = pontos por metro */
const PAREDE=[null,
 (g,e)=>{g.fillStyle='#fff7e6';g.fillRect(0,0,12*e,2*e);const t=e*.5;for(let y=0;y<4;y++)for(let x=0;x<24;x++){const X=x*t,Y=2*e+y*t;g.fillStyle=(x+y)%2?'#ffffff':'#e9f3fb';g.fillRect(X,Y,t,t);g.fillStyle='#3f86c4';g.beginPath();g.moveTo(X+t/2,Y+t*.18);g.lineTo(X+t*.82,Y+t/2);g.lineTo(X+t/2,Y+t*.82);g.lineTo(X+t*.18,Y+t/2);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(X+t/2,Y+t/2,t*.12,0,7);g.fill();g.strokeStyle='#b9cfe2';g.lineWidth=e*.02;g.strokeRect(X,Y,t,t)}},
 (g,e)=>{for(let i=0;i<24;i++){g.fillStyle=i%2?'#fff1da':'#f6b79c';g.fillRect(i*e*.5,0,e*.5,2*e)}g.fillStyle='#c9463a';g.fillRect(0,2*e,12*e,2*e);for(let i=0;i<12;i++){g.strokeStyle='#a53329';g.lineWidth=e*.05;rr(g,i*e+e*.14,2.25*e,e*.72,1.5*e,e*.1);g.stroke()}},
 (g,e)=>{g.fillStyle='#d9b7a0';g.fillRect(0,0,12*e,2*e);const h=e*.2,w=e*.5,cs=['#b7573d','#c4654a','#a94c35','#bd5f42','#cf7356'];for(let y=0;y<10;y++)for(let x=-1;x<25;x++){g.fillStyle=cs[(x*7+y*3+70)%5];g.fillRect(x*w+(y%2)*w/2+e*.015,y*h+e*.015,w-e*.03,h-e*.03)}for(let i=0;i<24;i++){g.fillStyle=['#5f3c29','#6a4430','#563523'][i%3];g.fillRect(i*e*.5,2*e,e*.5,2*e);lin(g,'#3f2618',e*.02,i*e*.5,2*e,i*e*.5,4*e)}},
 (g,e)=>{g.fillStyle='#1f5d4d';g.fillRect(0,0,12*e,2*e);g.fillStyle='#143f35';g.fillRect(0,2*e,12*e,2*e);g.strokeStyle='#d9ae55';for(let i=0;i<8;i++){g.lineWidth=e*.045;g.strokeRect(i*1.5*e+e*.2,e*.3,e*1.1,e*1.4);g.lineWidth=e*.03;g.strokeRect(i*1.5*e+e*.2,2.3*e,e*1.1,e*1.35)}}];
const PARC=[{},{'2,1':['#6aa9dd','#2f6da6'],'4,1':['#fffaf0','#e9d9bd']},{'2,1':['#e2604f','#a8352b'],'4,1':['#fff3de','#f1b79d']},{'2,1':['#7a4f37','#4d2f1f'],'4,1':['#cf7356','#a94c35']},{'2,1':['#1d5a4b','#0f342c'],'4,1':['#2a7360','#184a3e']}],PARF=[0,'#ffffff','#fff1da','#e8c9a0','#d9ae55'];
const MESC=[{},{'6,3':['#b87a4a','#7d4b2a']},{'6,3':['#f0523f','#b3261c'],'3,0':['#f2f6f8','#aebcc4']},{'6,3':['#35a79c','#1c6f69'],'3,0':['#8d5f3e','#5e3b24']},{'6,3':['#2b6a57','#143f35'],'3,0':['#f3d58a','#b1842f']}];
const EQC=[{},{'6,3':['#e8c08a','#b88550'],'5,3':['#a9d3ee','#5f9cc6'],'7,3':['#8fbfe0','#5590ba'],'1,1':['#5b9fd0','#2f6da6'],'2,1':['#7dbbe3','#3a7cb0']},{'6,3':['#fff8ea','#dcc9a8'],'5,3':['#f0705c','#b83b2e'],'7,3':['#dd5846','#a53329'],'1,1':['#fff4de','#dcc39a'],'2,1':['#fff4de','#e3c99e']},{'6,3':['#f2f6f8','#aab7bf'],'5,3':['#c6d1d8','#8796a0'],'7,3':['#b3c0c8','#77868f'],'1,1':['#9fb0ba','#5f707b'],'2,1':['#dbe4e9','#8c9ba5'],'3,0':['#eef3f5','#93a2ab']},{'6,3':['#ffffff','#d6d0c5'],'5,3':['#3a3f47','#1c1f24'],'7,3':['#2d3138','#15171b'],'1,1':['#2f333b','#15171b'],'2,1':['#343942','#17191e'],'3,0':['#f3d58a','#a87c2c']}];
const REF={
 piso:{n:'Piso',p:330,e:'Mais agilidade',s:['Original','Madeira clara','Xadrez retrô','Madeira nobre','Mármore'],f:[0,3.4]},
 par:{n:'Paredes',p:260,e:'Mais valor',s:['Original','Azulejo','Listras','Tijolinho','Verde nobre'],f:[0,-7.6]},
 mes:{n:'Mesas e cadeiras',p:360,e:'Mesa livre antes',s:['Originais','Madeira','Retrô','Toalha e vela','Mármore'],f:[1.8,3.6]},
 equ:{n:'Equipamentos',p:480,e:'Mais velocidade',s:['Originais','Azul e madeira','Creme retrô','Inox','Preto e dourado'],f:[0,-6]},
 dec:{n:'Decoração',p:200,e:'Mais paciência',s:['Sem decoração','Plantas','Tapete e abajur','Quadros e flores','Varal de luzes'],f:[0,2.4]},
 fac:{n:'Fachada',p:400,e:'Mais clientes',s:['Sem fachada','Toldo','Letreiro','Vitrine','Luxo'],f:[0,5.8]}};
const LMAX=4,nl=k=>S.lo[k]||0,custoR=k=>Math.round(REF[k].p*.85*Math.pow(2.25,nl(k))*Math.pow(2.3,S.loja-1)/5)*5;
const FOLHA=['#4fae5a','#3f9a4d','#66c06a'];
function mato(M,x,y,z,w,flor){for(let i=0,n=Math.round(w/.26);i<n;i++){const t=(i+.5)/n-.5;M.geo(esf(.17+.04*(i%2),9),FOLHA[i%3],x+(flor.v?0:t*w),y,z+(flor.v?t*w:0),0,i,0,V(1,.85,1));if(i%2===0)M.geo(esf(.075,7),flor.c[(i/2)%flor.c.length|0],x+(flor.v?.08:t*w+.04),y+.16,z+(flor.v?t*w+.04:.08))}}
function mesaUm(M,n,x,z,i){const m=n?tinta(MESC[n]):matK,cd=n===1?'chair_B':'chair_A';M.kit('table_round_A_small',x,0,z,0,1,m);
 for(const s of[-1,1]){M.kit(cd,x,0,z+s*1.35,s<0?0:Math.PI,1,n===1?matK:m);if(n>=3)M.geo(cub(.78,.52,.13,.055),n===3?'#48c0b3':'#e9c877',x,1,z+s*1.72)}
 if(n===0){if(i%2===0)M.kit('ketchup',x+.05,1,z,.3,.5)}
 else if(n===1){M.geo(torno([[0,0],[.09,0],[.11,.1],[.06,.2],[.075,.24]],14),'#ffffff',x,1,z);for(const [a,c] of[[0,'#ff7a5c'],[2.1,'#ffd166'],[4.2,'#ff9db0']]){M.geo(esf(.065,8),c,x+Math.cos(a)*.07,1.33,z+Math.sin(a)*.07);M.geo(cil(.012,.012,.14,5),'#3f9a4d',x+Math.cos(a)*.04,1.25,z+Math.sin(a)*.04)}}
 else if(n===2){M.geo(cil(.66,.66,.02,32),'#fff8ec',x,1.005,z);M.kit('ketchup',x-.07,1,z,.3,.42);M.kit('mustard',x+.08,1,z,0,.42)}
 else if(n===3){const l=[[0,1.016],[.77,1.016],[.8,1],[.83,.9],[.86,.72]];const g=torno(l.reverse(),40),p=g.attributes.position;for(let k=0;k<p.count;k++)if(p.getY(k)<.95){const a=Math.atan2(p.getZ(k),p.getX(k)),f=1+.045*Math.cos(a*10);p.setX(k,p.getX(k)*f);p.setZ(k,p.getZ(k)*f)}g.computeVertexNormals();M.geo(g,'#fff6e6',x,0,z);M.geo(cil(.09,.11,.05,14),'#d9ae55',x,1.04,z);M.geo(cil(.045,.045,.2,10),'#fff3da',x,1.15,z);M.geo(esf(.04,8),'#ffb52e',x,1.29,z,0,0,0,V(1,1.7,1),matL)}
 else{M.geo(cil(.7,.7,.02,36),'#fbf8f2',x,1.006,z);M.geo(new T.TorusGeometry(.73,.035,8,36),'#e2b757',x,.99,z,Math.PI/2);M.geo(cil(.08,.11,.04,14),'#e2b757',x,1.03,z);M.geo(cil(.02,.02,.22,8),'#e2b757',x,1.14,z);M.geo(cil(.06,.13,.14,14),'#fff0b8',x,1.29,z,0,0,0,1,matL)}}
function plantaV(M,x,z,s=4.4){M.kit('bush',x,0,z,.4,s,matC)}
function abajur(M,x,z){M.geo(cil(.24,.28,.07,18),'#4a3a30',x,.035,z);M.geo(cil(.035,.035,1.75,8),'#4a3a30',x,.9,z);M.geo(cil(.17,.33,.42,18),'#ffe3a3',x,1.95,z,0,0,0,1,matL);M.geo(cil(.18,.18,.03,18),'#c98a3d',x,2.17,z);M.geo(cil(.34,.34,.03,18),'#c98a3d',x,1.74,z)}
function quadros(M,l){const c=canv(384,128,g=>{[['#ffd166',1],['#f28b6b',0],['#8fd0b9',2]].forEach(([f,t],i)=>{g.fillStyle=f;g.fillRect(i*128,0,128,128);g.drawImage(ICO[t],i*128+14,12,100,100)})}),mat=matT(c,1,1);l.forEach(([x,y,s],i)=>{M.geo(cub(s+.14,s+.14,.08,.03),'#8a5a33',x,y,-7.94);const p=chapa(s,s,mat,x,y,-7.89,0),u=p.geometry.attributes.uv;for(let k=0;k<4;k++)u.setX(k,(u.getX(k)+i)/3);M.mais(p)})}
function varal(M,a,b,q,cai=.5){const cs=['#ffe08a','#ffb35c','#fff3c4','#ff8f6b'];let ant=null;for(let i=0;i<=q*2;i++){const t=i/(q*2),x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*cai,z=a[2]+(b[2]-a[2])*t,p=V(x,y,z);if(ant){const d=p.clone().sub(ant),L=d.length(),o=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()),e=new T.Euler().setFromQuaternion(o);M.geo(cil(.016,.016,L,4),'#3b2f28',(x+ant.x)/2,(y+ant.y)/2,(z+ant.z)/2,e.x,e.y,e.z)}ant=p;if(i%2)M.geo(esf(.095,8),cs[(i>>1)%4],x,y-.12,z,0,0,0,V(1,1.25,1),matL)}}
/* 1 toldo, 2 letreiro, 3 vitrine, 4 luxo */
const FACS=[null,{mu:'#e2b27a',tr:'#a86b3c',to:['#ff7a2f','#fff6e8'],f:'#ff7a2f',b:'#fff6e8',l:'#fff',w:4.4,h:1},{mu:'#d9483b',tr:'#fff1da',to:['#d63c35','#fff6e8'],f:'#c5342f',b:'#ffd166',l:'#fff6e8',w:7,h:1.5},{mu:'#b7573d',tr:'#5f3c29',to:['#1f8f73','#fff6e8'],f:'#0f5746',b:'#e8c9a0',l:'#ffe9c4',w:7.6,h:1.5},{mu:'#24272d',tr:'#d9ae55',to:['#24272d','#d9ae55'],f:'#1a1c21',b:'#d9ae55',l:'#ffe08a',w:8.4,h:1.7}];
function placa(F,n){return canv(1024,Math.round(1024*F.h/F.w),(g,w,h)=>{g.fillStyle=F.f;rr(g,8,8,w-16,h-16,n===1?h*.45:h*.2);g.fill();g.lineWidth=h*.055;g.strokeStyle=F.b;g.stroke();const de=nomeL()===NOMEP&&n>1;letr(g,w*.07,n===1?h*.2:de?h*.17:h*.22,w*.86,h*(n===1?.6:de?.48:.56),F.l,n===4?'#ffb52e':null);if(de){g.textBaseline='middle';g.font='800 '+Math.round(h*.18)+'px '+FONTE;g.fillStyle=F.b;g.fillText('DA ESQUINA',w/2,h*.79)}if(n===2||n===4){g.fillStyle='#fff3b0';for(let i=0;i<22;i++)for(const y of[h*.1,h*.9]){g.beginPath();g.arc(w*.06+i*w*.88/21,y,h*.028,0,7);g.fill()}}})}
function estacao(M,i,x,z){const n=nl('equ'),m=n?tinta(EQC[n]):matK,k=(p,a,y,b,r,s)=>M.kit(p,x+a,y,z+b,r,s,m);if(i===0){k('stove_single',0,0,0);k('extractorhood',0,0,-1);if(n>=1)k('pan_A',-.45,1.2,-.35,2.4,.55)}
 if(i>3){if(i<6)k(i===4?'kitchencounter_straight_B':'kitchencounter_straight_A',0,0,0);[fornoP,fornoE,freezerS][i-4](M,x,z,n)}
 if(i===1){k('stove_multi',0,0,0);k('extractorhood',0,0,-1);if(n>=2)k('pot_A_stew',-.5,1.2,-.45,.3,.55)}if(i===3){k('kitchencounter_straight_B',0,0,0);refri(M,x,z,n)}if(i===2){k('kitchencounter_straight_B',0,0,0);k('kitchencabinet',0,0,-1);k('jar_A_medium',-.65,1,-.5);k('jar_C_medium',.7,1,-.5);if(n>=3)k('cuttingboard',0,1,-.3,0,.7)}}
/* máquina de refrigerante, em cima do balcão, na cor do nível dos equipamentos */
const REFC=['#d63c35','#3f7fb3','#d9483b','#8b98a1','#2b2f37'];
function refri(M,x,z,n){const c=REFC[n],m=n===4?'#e2b757':'#dfe6ea';M.geo(cub(1.5,1.3,.72,.09),c,x,1.68,z-.5).geo(cub(1.24,.62,.06,.02),'#2a2f36',x,1.5,z-.15).geo(cub(1.4,.09,.5,.03),m,x,1.06,z-.02).geo(cub(1.52,.08,.76,.03),m,x,2.35,z-.5);
 [['#e0304a',-.38],['#ffb52e',0],['#3fae5a',.38]].forEach(([k,a])=>{M.geo(cub(.24,.16,.2,.04),m,x+a,1.76,z-.06).geo(cil(.035,.045,.12,10),'#33383f',x+a,1.64,z-.04).geo(cil(.065,.065,.03,14),k,x+a,1.77,z+.05,Math.PI/2)});
 const p=chapa(1.2,.36,matT(canv(320,96,(g,w,h)=>{g.fillStyle='#fff6e8';rr(g,3,3,w-6,h-6,26);g.fill();g.fillStyle=n===4?'#8a6420':c;g.textAlign='center';g.textBaseline='middle';g.font='800 66px '+FONTE;g.fillText('REFRI',w/2,h/2+5)}),1,1,true,{alphaTest:.5}),x,2.09,z-.128,0);M.mais(p)}
const FAZ={
 piso(M,n){if(n===0){const P=PISOS[(S.loja-1)%PISOS.length];M.mais(chapa(12,8.6,matT(canv(128,128,g=>dXad(P[0],P[1])(g,128)),6,4.3),0,0,3.7)).mais(chapa(12,7.4,matT(canv(128,128,g=>dXad('#ffffff','#d5e6e2')(g,128)),8,4.9),0,0,-4.3));if(temAnx())M.mais(chapa(6.5,7,matT(canv(128,128,g=>dXad('#ffffff','#d5e6e2')(g,128)),4.33,4.67),9.75,0,-4.5));return}
  const [d,u,k,q]=PISO(n);M.mais(chapa(12,8.6,matT(canv(512,512,g=>d(g,512)),12/u,8.6/u),0,0,3.7)).mais(chapa(12,7.4,matT(canv(256,256,g=>k(g,256)),12/q,7.4/q),0,0,-4.3));if(temAnx())M.mais(chapa(6.5,7,matT(canv(256,256,g=>k(g,256)),6.5/q,7/q),9.75,0,-4.5))},
 par(M,n){const m=n?tinta(PARC[n]):matK;for(let i=0;i<3;i++)M.kit(i===1?'wall':'wall_window_closed',-4+i*4,0,-8.25,0,1,m);for(const s of[-1,1])for(let i=0;i<4;i++)if(i===1&&(s<0?temEsc():temAnx()))M.kit('wall',s*6.25,0,-1.29,s*-Math.PI/2,V(.645,.3,1),m);else M.kit('wall',s*6.25,0,-6+i*4,s*-Math.PI/2,V(1,.3,1),m);
  if(temAnx())paredeAnx(M,n,m);if(!n)return;M.mais(chapa(12,4,matT(canv(1152,384,g=>{PAREDE[n](g,96);for(const x of[1,7+2])g.clearRect(x*96,96,192,192)}),1,1,false,{alphaTest:.5}),0,2,-7.985,0));
  const f=PARF[n];M.geo(cub(12.9,.14,.62,.04),f,0,4.04,-8.25);M.geo(cub(12,.2,.08,.03),f,0,.1,-7.95);for(const [a,b] of[[-6,-5],[-3,3],[5,6]])M.geo(cub(b-a,.12,.09,.03),f,(a+b)/2,2,-7.95);if(temEsc())M.geo(cub(.62,.1,3.95,.04),f,-6.25,1.22,-6.03).geo(cub(.62,.1,10.6,.04),f,-6.25,1.22,2.7);else M.geo(cub(.62,.1,16,.04),f,-6.25,1.22,0);if(temAnx())M.geo(cub(.62,.1,3.95,.04),f,6.25,1.22,-6.03).geo(cub(.62,.1,10.6,.04),f,6.25,1.22,2.7);else M.geo(cub(.62,.1,16,.04),f,6.25,1.22,0)},
 mes(M,n){MESAS.forEach((m,i)=>{if(temM(i))mesaUm(M,n,m[0],m[1],i)})},
 equ(M,n){const m=n?tinta(EQC[n]):matK,k=(p,x,y,z,r,s)=>M.kit(p,x,y,z,r,s,m);k('fridge_A_decorated',-5,0,-7);if(!tem('beb'))k('kitchencounter_sink',-1,0,-7);for(let i=0;i<4;i++)k(i===1?'kitchencounter_straight_B':'kitchencounter_straight_A',-3+i*2,0,-1.6);
  for(let i=0;i<LANCHES.length;i++)if(temL(i)&&i!==pulaE)estacao(M,i,LANCHES[i].x,-7);if(temAnx())for(const i of[5,6])if(!temL(i)&&i!==pulaE)k('kitchencounter_straight_A',LANCHES[i].x,0,-7);
  if(n>=2&&!tem('beb'))k('jar_D_medium',-1.75,1,-7.6,0,.8);
  if(n>=1){const c=[0,'#5f9cc6','#fff1da','#dfe8ec','#e2b757'][n];M.geo(cub(8.12,.09,.09,.03),c,0,.93,-.52)}
  {const c=['#fff1da','#5f9cc6','#d9483b','#b9c4cb','#d9ae55'][n];M.geo(cub(8.3,.1,.1,.03),c,0,2.02,-1.5).geo(cub(8.2,.08,.1,.03),c,0,1.32,-1.5);for(let i=0;i<5;i++)M.geo(cub(.1,1.05,.1,.03),c,-4.1+i*2.05,1.5,-1.5);for(let i=0;i<4;i++)M.geo(cub(1.95,.66,.03,.008),'#c4ecf8',-3.075+i*2.05,1.68,-1.5,0,0,0,1,matGl);for(const x of[-5.92,5.92])M.geo(cub(.12,2.04,.12,.03),c,x,1.02,-1.5);if(PTS.length)montaPortas()}
  if(n===4)for(let i=0;i<8;i++)M.geo(esf(.05,8),'#f3d58a',-3.5+i,.5,-.5)},
 dec(M,n){if(n>=1)for(const s of[-1,1]){plantaV(M,s*5.55,3.95);plantaV(M,s*5.55,7.35)}
  if(n>=2){const g=(w,d,c,y)=>M.geo(cub(w,.012,d,.004),c,-.7,y,4);g(3,4.6,'#b9382f',.008);g(2.7,4.3,'#ffe1a8',.012);g(2.45,4.05,'#d65745',.016);for(let i=-1;i<2;i++)M.geo(cil(.42,.42,.01,4),'#ffe1a8',-.7,.021,4+i*1.25);for(const s of[-1,1])abajur(M,s*5.6,5.9)}
  if(n>=3){quadros(M,[[2.5,3.35,.6],[2.5,2.5,.6]]);for(const s of[-1,1])for(let z of[-4,0,4]){if(z===-4&&(s<0||temAnx()))z=-5.9;M.geo(cub(.42,.3,2.2,.05),'#8a5a33',s*6.25,1.4,z);mato(M,s*6.25,1.6,z,2,{v:1,c:['#ff7a8a','#ffd166','#ffffff']})}}
  if(n>=4){varal(M,[-6,4,-7.75],[-2,4,-7.75],5);varal(M,[-2,4,-7.75],[2,4,-7.75],5);varal(M,[2,4,-7.75],[6,4,-7.75],5);for(const s of[-1,1]){M.geo(cil(.06,.07,2.6,8),'#5f3c29',s*6.25,2.5,0);M.geo(cil(.06,.07,2.6,8),'#5f3c29',s*6.25,2.5,7.6);varal(M,[s*6.25,4,-7.9],[s*6.25,3.7,0],7,.6);varal(M,[s*6.25,3.7,0],[s*6.25,3.7,7.6],7,.6)}}},
 fac(M,n,A){if(!n)return;const F=FACS[n],a=A;for(const s of[-1,1]){M.geo(cub(2.9,.72,.4,.05),F.mu,s*5.1,.36,8.15);M.geo(cub(3.05,.12,.54,.05),F.tr,s*5.1,.78,8.15);
   if(n===3)for(let y=0;y<3;y++)for(let i=0;i<5;i++)M.geo(cub(.5,.17,.03,.01),y%2?'#c9694c':'#a94c35',s*5.1-1.16+i*.58,.14+y*.22,8.36);
   if(n>=2){M.geo(cub(2.6,.34,.4,.05),n===4?'#d9ae55':'#8a5a33',s*5.1,.17,8.62);mato(M,s*5.1,.4,8.62,2.4,{c:n===4?['#fff','#ffe08a']:['#ff7a8a','#ffd166','#fff']})}
   for(const x of[3.75,6.45])if(n===4){a.geo(cil(.2,.2,2.1,18),'#f7f3ea',s*x,1.9,8.15);for(const y of[.9,2.9])a.geo(cil(.26,.26,.12,18),'#d9ae55',s*x,y,8.15)}else a.geo(cub(.3,2.2,.3,.05),F.tr,s*x,1.9,8.15);
   if(n>=3){a.geo(cub(2.45,2,.04,.01),'#bfe6f2',s*5.1,1.85,8.12,0,0,0,1,matVid);a.geo(cub(.07,2,.09,.02),F.tr,s*5.1,1.85,8.15);a.geo(cub(2.45,.07,.09,.02),F.tr,s*5.1,1.95,8.15);M.kit('bench',s*5.95,0,9.25,0,4.6,matC)}
   if(n===4){M.kit('streetlight',s*7.9,0,8.9,s>0?0:Math.PI,4.6,matC);M.kit('bush',s*7.05,0,8.5,.3,4.6,matC)}}
  a.geo(cub(13.4,.3,.5,.05),F.tr,0,3.05,8.15);const q=14,L=13.3/q;for(let i=0;i<q;i++){const x=-6.65+L*(i+.5),c=F.to[i%2];a.geo(cub(L,.06,1.02,.02),c,x,2.8,8.78,.5);a.geo(cub(L-.02,.2,.05,.02),c,x,2.47,9.22)}
  const y=3.2+F.h/2;a.geo(cub(F.w-.1,F.h-.1,.16,.05),F.tr,0,y,8.22,-.28);const p=chapa(F.w,F.h,matT(placa(F,n),1,1,true,{transparent:true}),0,y+.03,8.33,-.28);p.renderOrder=3;a.mais(p);
  if(n>=2)a.kit('food_burger',0,3.2+F.h,7.35,.5,n===4?2.1:1.8);
  if(n>=3)for(const x of[-2.6,0,2.6]){if(x)a.geo(cil(.1,.2,.2,12),'#ffe08a',x*1.1,3.2+F.h+.06,8.5,.5,0,0,1,matL)}}};
/* GL guarda o que está montado agora; refaz() troca uma parte só */
const GL={};let vFac=0;
function refaz(k,anim){const v=GL[k],n=nl(k),M=mont(),A=k==='fac'&&mont();FAZ[k](M,n,A);const g=M.fim();if(A){g.userData.alta=A.fim();g.add(g.userData.alta);g.userData.alta.visible=vFac>.01}loja.add(g);GL[k]=g;
 if(anim){g.scale[k==='piso'?'x':'y']=.02;CRESCE.push({g,v,t:0,e:k==='piso'?'x':'y'})}else descarta(v);R.shadowMap.needsUpdate=true}
const CRESCE=[],AMO={};
function amostra(k,n){const q=k+n+(k==='piso'&&!n?S.loja:'');if(AMO[q])return AMO[q];const c=112;let r;
 if(k==='piso')r=canv(c,c,g=>{if(!n){const P=PISOS[(S.loja-1)%PISOS.length];dXad(P[0],P[1])(g,c)}else PISO(n)[0](g,c*(n===2?1:1.15))});
 else if(k==='par')r=canv(c,c,g=>{if(!n){g.fillStyle='#ecc9a6';g.fillRect(0,0,c,c/2);g.fillStyle='#1c8069';g.fillRect(0,c/2,c,c/2)}else{g.translate(0,-c*.55);PAREDE[n](g,c*.52)}});
 else{const M=mont();let p=[2.6,3,4.2],a=[0,.75,0],f=30;
  if(k==='mes')mesaUm(M,n,0,0,0),f=33;
  if(k==='equ'){const m=n?tinta(EQC[n]):matK;M.kit('stove_single',-1,0,0,0,1,m).kit('kitchencounter_straight_A',1,0,0,0,1,m);p=[2.4,3.6,6];f=27}
  if(k==='dec'){if(n<2)M.kit('bush',0,0,0,.4,4.4,matC);if(n===2){abajur(M,0,0);M.geo(cub(1.8,.02,1.4,.005),'#d65745',0,0,.2)}if(n===3){M.geo(cub(2.2,.3,.42,.05),'#8a5a33',0,.7,0);mato(M,0,.92,0,2,{c:['#ff7a8a','#ffd166','#fff']})}if(n===4)varal(M,[-1.3,1.5,0],[1.3,1.5,0],4,.7),a=[0,.9,0],p=[0,1.4,6];else a=[0,n===2?1.05:.9,0]}
  if(k==='fac'){const A=mont();if(n){FAZ.fac(M,n,A);M.mais(A.fim())}else M.geo(cub(12,.2,2,.05),'#d8ccb8',0,0,8);p=[5,8,27];a=[0,2.4,8.2];f=29}
  const g=M.fim();r=fotoO(g,c,c,p,a,f);descarta(g)}
 return AMO[q]=r}
const PISOS=[['#f7e3c0','#efd2a4'],['#dcefe6','#bfe0d2'],['#f9d9cf','#f0c0b1'],['#e6e0f3','#d2c8ea']];
function plano(w,h,x,y,z,mat){const m=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-Math.PI/2),mat);m.position.set(x,y,z);m.receiveShadow=true;loja.add(m);return m}
function xadrez(a,b,rx,ry){const t=texC(canv(128,128,g=>{g.fillStyle=a;g.fillRect(0,0,128,128);g.fillStyle=b;g.fillRect(0,0,64,64);g.fillRect(64,64,64,64)}));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return new T.MeshLambertMaterial({map:t})}
const cor=c=>new T.MeshLambertMaterial({color:hx(c)});
function montaBase(){
 loja=new T.Group();C.add(loja);const F=mont();
 matCeu=new T.MeshBasicMaterial({color:hx('#8ccfb6')});luzT=-1;plano(200,160,0,-.12,10,matCeu);plano(150,6.6,15,-.06,11.2,xadrez('#e9e1d3','#ddd3c2',56.7,2.5));plano(15.873,10.56,14.074,-.07,3.94,xadrez('#e9e1d3','#ddd3c2',6,4));plano(150,.42,15,-.03,14.62,cor('#c9bda9'));plano(150,12.6,15,-.1,20.5,cor('#5d6470'));for(let i=-9;i<18;i++)F.geo(cub(2.4,.02,.25,.005),'#f4efe4',i*5,-.085,20.6);
 F.kit('kitchencounter_straight_A',DESK[0],0,DESK[1],0,V(.85,.95,.6)).kit('menu',-1.35,.95,1.72,0,.7);
 // caixa registradora
 F.geo(cub(.75,.34,.6,.05),'#d9433f',-0.400,1.120,1.320).geo(cub(.66,.4,.1,.03),'#33383f',-0.400,1.510,1.440,.25).geo(cub(.54,.26,.02,.005),'#8ff0b0',-0.400,1.520,1.380,.25,0,0,1,matL);
 for(let i=0;i<9;i++)F.geo(cub(.085,.03,.07,.012),i===8?'#3fae5a':'#fff6e8',-.58+(i%3)*.11,1.305,1.08+Math.floor(i/3)*.1);F.geo(cub(.66,.1,.02,.008),'#a82f2c',-0.400,1.030,1.015).geo(cub(.16,.025,.03,.01),'#ffd166',-0.400,1.040,1.000).geo(cub(.8,.03,.66,.012),'#33383f',-0.400,0.965,1.320).geo(cub(.12,.02,.2,.005),'#ffffff',-0.170,1.320,1.170,-.3);
 plano(2.6,1.3,-1,.012,8.7,cor('#b9382f'));
 for(const s of[-1,1])F.kit('crate_tomatoes',s*7.28,-.05,6.35,0,.75).kit('crate_lettuce',s*7.28,-.05,4.75,0,.75);
 loja.add(F.fim());
 for(let i=0;i<LANCHES.length;i++){EST[i]={i,q:0,t:0,c:0,k:-1,on:false,x:LANCHES[i].x,z:-7};EST[i].p=new Pilha(loja,EST[i].x+(i>1?0:.42),i>1?1.02:1.2,-6.35,.6,2)}
 EST[3].p.dx=.65;montaCom();montaPortas();
 notas=new T.Group();notas.position.set(-1.35,.98,1.22);notas.scale.setScalar(.8);loja.add(notas); 
 // marcas no chão: caixa, prateleira do estoque e caixas na calçada
 mcx=marcaR(CXC[0],CXC[1],1.5);mcx.visible=!tem('caixa');marcaP=marcaR(PRAT[0],PRAT[1],1.4);marcaC=marcaR(ZC[0]-.35,ZC[1],1.3);
 SEATS=[];MESAS.forEach((m,i)=>{for(const s of[-1,1])SEATS.push({m:i,x:m[0],z:m[1]+s*1.32,s,quem:null,sujo:0,gor:0,pr:null,din:null})});
}
const marcaR=(x,z,s)=>{const m=plano(s,s,x,.018,z,new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texC(canv(128,128,g=>{g.strokeStyle='rgba(255,122,47,.95)';g.lineWidth=9;g.setLineDash([22,14]);g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='rgba(255,122,47,.2)';g.fill()}))}));m.receiveShadow=false;m.visible=false;return m};
function surge(g,fim){g.userData.e=g.scale.x;g.scale.setScalar(.01);SURGE.push({g,t:0,fim})}
const SURGE=[];
let pulaE=-1;
/* peça nova: aparece crescendo sozinha e depois entra no conjunto da parte dela */
function novaPeca(k,x,z,f){const M=mont();f(M);const g=M.fim();g.position.set(x,0,z);loja.add(g);surge(g,()=>{descarta(g);refaz(k)})}
function ergue(id,anim){const m=/^m[123]$/.test(id)?[+id[1]]:id==='fora'?[4,5]:[];if(anim)for(const i of m)novaPeca('mes',MESAS[i][0],MESAS[i][1],M=>mesaUm(M,nl('mes'),0,0,i));
 if(id==='l0')EST[0].on=true;if(id==='ent')montaEnt();if(IDL.indexOf(id)>0){const i=IDL.indexOf(id);EST[i].on=true;if(anim){if(id==='piz'){for(const k of['piso','par','dec'])refaz(k);if(LOJ.fundo){descarta(LOJ.fundo);LOJ.fundo=null}}kPrat='';pulaE=i;refaz('equ');pulaE=-1;novaPeca('equ',LANCHES[i].x,-7,M=>estacao(M,i,0,0));if(i===1)pintaPrat();if(i===2){kPrat='';pintaPrat()}}}
 if(FUNC[id])EQ[id]=funcionario(id,...{caixa:[-.7,.2],chap1:[3.4,-3.9],chap2:[-4.6,-4.4],atend:[1.3,1],estq:CASA,moto1:[-3.6,14.5],moto2:[-5.8,14.5],ger:[2.3,7.3]}[id]);
 if(id==='letra'){const c=canv(1024,256,()=>{});pintaLetra(c);const m=new T.Mesh(new T.PlaneGeometry(6.4,1.6),new T.MeshBasicMaterial({map:texC(c),transparent:true}));const o=new T.Group();o.add(m);letM=m;o.position.set(0,4.95,-8);m.rotation.x=-.5;loja.add(o);if(anim)surge(o)}
 if(!anim)R.shadowMap.needsUpdate=true}
function sombra(o){o.traverse(m=>{if(m.isMesh&&!m.geometry.userData.meu){m.castShadow=true;m.receiveShadow=true}})}
function funcionario(id,x,z){const p=vesteP(new Pessoa(ficha(id).md,{},x,z),id);p.casa=[x,z];p.moto=/^moto/.test(id);p.fase='livre';p.t=0;p.vel=3.4;p.aus=p.quer=p.depois='';return p}
/* quadrados de compra */
class Pad{constructor(c){this.c=c;this.cv=canv(256,256,()=>{});this.tx=texC(this.cv);const s=c.s||2.1;this.m=new T.Mesh(new T.PlaneGeometry(s,s).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:this.tx,transparent:true,depthWrite:false}));this.m.position.set(c.x,.05,c.z);this.m.renderOrder=1;C.add(this.m);this.pinta()}
 pinta(k=0){const g=this.cv.getContext('2d'),c=this.c,P=preco(c),pg=S.c[c.id]||0,f=cl(pg/P,0,1);g.clearRect(0,0,256,256);g.save();rr(g,12,12,232,232,44);g.fillStyle='rgba(38,26,20,.8)';g.fill();g.clip();g.fillStyle='#1f9d57';g.fillRect(0,256-256*f,256,256*f);g.restore();rr(g,12,12,232,232,44);g.lineWidth=11;g.strokeStyle='#ffc53d';g.setLineDash([30,16]);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let s=54;do g.font='800 '+s+'px '+FONTE;while(g.measureText(c.n).width>200&&--s>24);if(k>0){g.strokeStyle='#fff';g.setLineDash([k*852,900]);g.stroke();g.setLineDash([])}g.fillText(c.n,128,98);const v=R$(Math.ceil(P-pg));s=50;do g.font='800 '+s+'px '+FONTE;while(g.measureText(v).width>204&&--s>24);{const l=Math.min(216,g.measureText(v).width+30);g.fillStyle='#ffdf80';rr(g,128-l/2,134,l,60,16);g.fill();g.fillStyle='#33211a';g.fillText(v,128,167)}this.tx.needsUpdate=true}
 tira(){C.remove(this.m);this.tx.dispose();this.m.material.dispose();this.m.geometry.dispose()}}
/* até 3 compras abertas de cada vez, em qualquer ordem; a Nova loja só depois de tudo da loja (nunca depende de contratar) */
function proximas(){const l=COMPRAS.filter(c=>!tem(c.id)),r=[];if(S.tut<3)return r;for(const c of l){if(r.length>2)break;if(c.q&&!tem(c.q))continue;if(c.id==='filial'&&l.length>1)break;if(c.id!=='m1'&&!tem('m1'))break;if(r.some(o=>o.x===c.x&&o.z===c.z))continue;r.push(c)}return r}
function fazPads(){const p=proximas();PADS=PADS.filter(q=>{if(p.includes(q.c))return true;q.tira();return false});for(const c of p)if(!PADS.some(q=>q.c===c))PADS.push(new Pad(c))}
/* ---------- começar / trocar de loja ---------- */
function limpa(){limpaRua();carG=null;kCar='';nNotas=-1;for(const b of BRI)if(b.o)C.remove(b.o);BRI.length=CRESCE.length=0;if(loja){loja.traverse(o=>{if(o.isMesh&&o.geometry.userData.meu){o.geometry.dispose();if(o.material.userData.meu){if(o.material.map)o.material.map.dispose();o.material.dispose()}}});for(const e of EST)if(e.sp)loja.remove(e.sp)}for(const k in GL)delete GL[k];pratG=chaoG=null;kPrat='';if(loja)loja.traverse(o=>{if(o.isMesh&&!o.geometry.userData.meu&&/^(Plane|Box)Geometry$/.test(o.geometry.type)){o.geometry.dispose();const m=o.material;if(!m.length){if(m.map&&m.map.isCanvasTexture)m.map.dispose();m.dispose()}}});for(const p of[...GENTE,...Object.values(EQ),...SAINDO,...JOGS.map(j=>j.p),CONT])p&&p.fora();SAINDO=[];CONT=null;POSTOS=[];escM=quaG=quaL=marcaE=null;for(const q of PADS)q.tira();for(const v of VOOS)C.remove(v.o);VOOS.length=0;SURGE.length=0;if(loja)C.remove(loja);if(AVU){AVU.fora();AVU=null}ENT=[];MOTOG={};POAV=null;GENTE=[];FILA=[];ESP=[];EQ={};PADS=[];PTS=[];comG=null;EST=[]}
function monta(){limpa();montaBase();sombra(loja);for(const m of loja.children)if(m.isMesh&&m.geometry.type==='PlaneGeometry')m.castShadow=false;notas.traverse(o=>o.castShadow=false);
 ergue('m0');ergue('l0');for(const c of COMPRAS)if(tem(c.id))ergue(c.id);for(const id in FUNC)if(tem(id))ergue(id);if(!S.cand.caixa)novosCand();else for(const g in VAGA)if(!S.cand[g]){const u=[...time().map(nomeE),...Object.values(S.cand).flatMap(l=>l.map(c=>c.nm))],a=candidato(g,u);S.cand[g]=[Object.assign(a,{n:1}),candidato(g,u,a)]}for(const k in REF)refaz(k);
 CAMI.f='';if(CAMI.g)CAMI.g.visible=false;TRANS=[];kCom='-';CHAO=[];S.cxs.forEach((n,i)=>{for(let k=0;k<n;k++)CHAO.push(i)});pintaPrat();pintaChao();pintaFalta();poeMetas();foco=null;tRush=0;if(esperaR<=0)esperaR=rnd(DIA*1.1,DIA*1.6);
 for(const j of JOGS){j.p=vesteP(new Pessoa('mage',{},1,-3.6),'J');j.pad=j.po=null}J=JOGS[0].p;pintaMarca();if(temEsc()){montaEsc();montaQuaL();pintaQuadro()}poeEquipe();voltaPeds();luzT=-1;pintaCard();camP.set(0,0,-2.6);fazPads();tCheg=.4;pintaNotas();R.shadowMap.needsUpdate=true;hud(true)}
/* ---------- uniformes ---------- */
const UNIF=[
 {n:'Clássico',p:0,r:'#ff7a2f',r2:'#7a3416',c:'#33415c',h:'bone',hc:'#ff7a2f',tq:'#f4f4f4'},
 {n:'Retrô',p:240,r:'#fff4e4',r2:'#d63c35',c:'#7a1f1f',a:'#d63c35',at:'#fff4e4',h:'papel',hc:'#fff8ee',hf:'#d63c35',tq:'#d63c35'},
 {n:'Violeta',p:340,r:'#8a5cf0',r2:'#4b2f96',c:'#2d2350',a:'#f3ecff',at:'#8a5cf0',h:'boina',hc:'#5b34c4',tq:'#f3ecff'},
 {n:'Marinheiro',p:480,r:'#ffffff',r2:'#2456ad',c:'#16294f',a:'#2d66c9',at:'#ffffff',h:'bone',hc:'#2456ad',tq:'#ffffff'},
 {n:'Feira',p:700,r:'#3fa45b',r2:'#7a4f2f',c:'#4d3020',a:'#e8c890',at:'#8a5a33',h:'palha',hc:'#f0cd83',hf:'#c8402f',tq:'#f7efdc'},
 {n:'Chef',p:1200,r:'#2b2f37',r2:'#15171b',c:'#15171b',a:'#f7f3ea',at:'#d9ae55',h:'toque',hc:'#2b2f37',hf:'#d9ae55',tq:'#2b2f37'}];
const custoU=i=>Math.round(UNIF[i].p*Math.pow(2.3,S.loja-1)/5)*5;
const GEOR={},guardaG=(k,f)=>GEOR[k]||(GEOR[k]=(()=>{const M=mont();f(M);return M.so()})());
const CHAP={
 cap:(c)=>guardaG('cp'+c,M=>{M.geo(new T.SphereGeometry(.67,24,16,0,7,0,1.95),c,0,.02,-.02,0,0,0,V(1,1,1.06)).geo(new T.SphereGeometry(.685,20,8,Math.PI/2-1.05,2.1,1.12,.62),'#26364f',0,.02,0).geo(new T.TorusGeometry(.625,.055,8,28),'#fff6e8',0,-.2,-.02,Math.PI/2,0,0,V(1,1.05,1))}),
 bone:(c)=>guardaG('b'+c,M=>{M.geo(new T.SphereGeometry(.6,24,12,0,7,0,1.5),c,0,0,0,0,0,0,V(1,.72,1));M.geo(cil(.42,.42,.06,24),c,0,.05,.42,0,0,0,V(1,1,.9));M.geo(esf(.06,8),c,0,.44,0)}),
 papel:(c,f)=>guardaG('p'+c+f,M=>{const g=new T.SphereGeometry(1,30,20),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*.44,z=p.getZ(i)*.56;let y=p.getY(i)*.33;if(y>0)y*=1-.52*Math.exp(-x*x/.012);p.setXYZ(i,x,y,z)}g.computeVertexNormals();M.geo(g,c,0,.27,-.02);M.geo(torno([[.99,0],[1.03,.02],[1.03,.11],[.99,.13]],32),f,0,.21,-.02,0,0,0,V(.46,1,.58))}),
 boina:(c)=>guardaG('n'+c,M=>{M.geo(new T.SphereGeometry(.68,24,14),c,.07,.3,-.03,.06,0,-.12,V(1,.34,1));M.geo(cil(.55,.57,.12,24),c,0,.12,0);M.geo(cil(.03,.04,.12,8),c,.1,.56,-.03)}),
 palha:(c,f)=>guardaG('l'+c+f,M=>{M.geo(torno([[.5,.1],[.68,.05],[.73,.06],[.71,.1],[.52,.2],[.46,.5],[.3,.6],[0,.62]],30),c,0,.02,0);M.geo(cil(.525,.545,.12,28),f,0,.26,0)}),
 toque:(c,f)=>guardaG('t'+c+f,M=>{M.geo(torno([[.3,0],[.29,.2],[.42,.34],[.44,.5],[.34,.62],[.16,.68],[0,.69]],20),c);if(f)M.geo(cil(.315,.315,.1,20),f,0,.07,0)})};
/* avental: mede o corpo do boneco em volta e veste o pano por cima, com faixa e laço atrás */
const MED={},MT=48,MY=18,Y0=.24,Y1=1.04;
function medida(mod){if(MED[mod])return MED[mod];const raiz=BASE[mod];raiz.updateMatrixWorld(true);let k;raiz.traverse(o=>{if(o.isSkinnedMesh)k=o});const D=k.skeleton.bones[0].matrixWorld.clone().multiply(k.skeleton.boneInverses[0]).multiply(k.bindMatrix),g=new T.BufferGeometry();g.setAttribute('position',k.geometry.attributes.position.clone());g.applyMatrix4(D);const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide})),rc=new T.Raycaster();let G=[];
 for(let y=MY-1;y>=0;y--){G[y]=[];for(let t=0;t<MT;t++){const a=t/MT*2*Math.PI,s=Math.sin(a),c=Math.cos(a);rc.set(V(s*1.5,Y0+(Y1-Y0)*y/(MY-1),c*1.5),V(-s,0,-c));const h=rc.intersectObject(m)[0];G[y][t]=h?Math.min(.6,1.5-h.distance):y<MY-1?G[y+1][t]:.3}}
 const viz=f=>{G=G.map((l,y)=>l.map((_,t)=>{const v=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const q=G[y+i];if(q)v.push(q[(t+j+MT)%MT])}return f(v)}))};viz(v=>Math.max(...v));viz(v=>v.reduce((a,b)=>a+b)/v.length);viz(v=>v.reduce((a,b)=>a+b)/v.length);g.dispose();
 return MED[mod]=(a,y)=>{const u=((a/(2*Math.PI)%1)+1)%1*MT,w=cl((y-Y0)/(Y1-Y0),0,1)*(MY-1),t=Math.floor(u),l=Math.min(MY-2,Math.floor(w)),p=u-t,q=w-l,h=(i)=>G[i][t%MT]*(1-p)+G[i][(t+1)%MT]*p;return h(l)*(1-q)+h(l+1)*q}}
const avental=(U,mod)=>guardaG('a'+mod+U.a+U.at,M=>{const r=medida(mod);
 const pano=(c,e,nu,nv,f)=>{const P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [a,y]=f(i/nu*2-1,j/nv),R=r(a,y)+e;P.push(Math.sin(a)*R,y-.6,Math.cos(a)*R)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;I.push(k,k+nu+1,k+1,k+1,k+nu+1,k+nu+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();M.geo(g,c)};
 const p4=u=>u*u*u*u,meia=v=>1.02+.1*v,barra=u=>.31+.1*p4(u),topo=u=>.985-.07*p4(u),peito=v=>.5+.1*(1-v);
 pano(U.a,.03,20,8,(u,v)=>[u*meia(v),.64+(barra(u)-.64)*v]);pano(U.a,.03,12,8,(u,v)=>[u*peito(1-v),topo(u)+(.62-topo(u))*v]);
 pano(U.at,.037,20,1,(u,v)=>[u*meia(1),barra(u)+.04*(1-v)]);pano(U.at,.037,12,1,(u,v)=>[u*peito(1),topo(u)-.035*v]);
 pano(U.at,.042,48,1,(u,v)=>[u*Math.PI,.665-.075*v]);pano(U.at,.04,6,3,(u,v)=>[u*.2,.52-.1*v]);
 for(const s of[-1,1]){M.geo(esf(.1,12),U.at,s*.1,.035,-r(Math.PI,.63)-.07,0,0,s*.35,V(1.15,.72,.5));pano(U.at,.055,2,5,(u,v)=>[Math.PI+s*(.07+.16*v)+u*.075,.61-.23*v])}
 M.geo(esf(.05,10),U.at,0,.03,-r(Math.PI,.63)-.1,0,0,0,V(1,1,.8))});
const UM={caixa:['#e5484d','#8f2430'],chap1:['#ffffff','#c9d3d8'],chap2:['#ffffff','#c9d3d8'],atend:['#1fa38a','#0f5e50'],estq:['#f0b323','#8a5f12'],cont:['#3f5f8f','#26364f'],moto1:['#ff7a2f','#2b2f37'],moto2:['#ff7a2f','#2b2f37'],av:['#3f86c4','#26364f'],ger:['#2b4a63','#f4f4f4']};
/* aparência: o dono é sempre o mesmo; funcionário usa a ficha dele */
const cara=(id,e)=>{if(id==='J')return{h:'#3a2519'};if(id==='cont')return{h:'#8d8a86',p:'#d99a6c'};const v=VIS[(e||aparE(id)).vi]||VIS[0];return{h:v[0],p:v[1]}};
function traje(id,u=S.uni,mod='mage',e){const U=UNIF[u],co=/^chap/.test(id),o=!u&&UM[id];return{cor:Object.assign({r:o?o[0]:U.r,r2:o?o[1]:U.r2,c:U.c},cara(id,e)),ch:/^moto|^av$/.test(id)?CHAP.cap(o?o[0]:U.r):co?CHAP.toque(U.tq,u?U.hf||U.at:null):CHAP[U.h](o?o[0]:U.hc,U.hf),hk:/^moto|^av$/.test(id)?'cap':co?'toque':U.h,tq:co||U.h==='toque'&&!/^moto|^av$/.test(id),av:u&&!/^moto|^av$/.test(id)?avental(U,mod):null}}
function vesteP(p,id,u,e){const t=traje(id,u,p.mod,e);p.b.traverse(o=>{if(o.isSkinnedMesh)o.material=roupa(p.mod,t.cor)});if(!p.ch){p.ch=new T.Mesh(t.ch,matV);p.os.head.add(p.ch)}p.ch.geometry=t.ch;p.ch.position.set(0,(t.tq?-.06:-.24)+(p.mod==='rogue'?.98:.95),-.02);if(t.av&&!p.av){p.av=new T.Mesh(t.av,matV);p.os.spine.add(p.av)}if(p.av){p.av.visible=!!t.av;if(t.av)p.av.geometry=t.av}p.toq=t.tq;if(id!=='cont')poeLogo(p,t.hk);return p}
/* roupas que ninguém está usando saem da memória quando juntam muitas */
function limpaRoupa(){if(Object.keys(matP).length<80)return;const u=new Set();for(const p of[...GENTE,...Object.values(EQ),...SAINDO,...JOGS.map(j=>j.p),CONT])if(p)p.b.traverse(o=>{if(o.isSkinnedMesh)u.add(o.material)});for(const k in matP)if(!u.has(matP[k])){matP[k].map.dispose();matP[k].dispose();delete matP[k]}}
function vesteTodos(){for(const j of JOGS)if(j.p)vesteP(j.p,'J');for(const k in EQ)vesteP(EQ[k],k)}
const UFO={};
function fotoU(i){if(UFO[i])return UFO[i];const p=vesteP(new Pessoa('mage',{},0,0),'J',i);C.remove(p.g);p.sb.visible=false;p.g.rotation.y=.35;p.mx.setTime(.4);const c=fotoO(p.g,184,216,[0,2.1,9.7],[0,1.42,0],18);p.fora();return UFO[i]=c}
/* ---------- estoque ---------- */
const INGR=[{n:'Pão',p:1.2,k:'food_ingredient_bun',c:'crate_buns'},{n:'Carne',p:4.8,k:'food_ingredient_burger_uncooked',c:'crate_steak'},{n:'Queijo',p:1.5,k:'food_ingredient_cheese',c:'crate_cheese'},{n:'Alface',p:1.6,k:'food_ingredient_lettuce',c:'crate_lettuce'},{n:'Tomate',p:1.8,k:'food_ingredient_tomato',c:'crate_tomatoes'},{n:'Presunto',p:1.4,k:'food_ingredient_ham',c:'crate_ham'},{n:'Refri',p:3.2,g:'o'},{n:'Massa',p:2.2,g:'m'},{n:'Sorvete',p:3.8,g:'s'}];
const RECEITA=LANCHES.map(l=>l.r),INGR0=INGR.map(()=>0),CXU_=40,CXU=()=>CXU_*mult(),PRAT=[3,-5.05],ZC=[2.05,12.75];let ICOI=[];
const capE=()=>(120+40*nv('prat'))*mult(),usaI=i=>LANCHES.some((l,j)=>temL(j)&&l.r.includes(i)),usaV=i=>LANCHES.some((l,j)=>temV(j)&&l.r.includes(i)),precoC=(i,m=S.mq)=>Math.round(INGR[i].p*MARCAS[m].c*CXU()),cabe=i=>usaI(i)?Math.max(0,Math.floor((capE()-S.est[i])/CXU())-S.cxs[i]):0;
const soma=a=>a.reduce((x,y)=>x+y,0),custoP=q=>Math.round(soma(q.map((n,i)=>n*precoC(i)))*dE);
const falta=()=>INGR.map((_,i)=>i).filter(i=>usaV(i)&&S.est[i]<KS());
let CHAO=[],TRANS=[],CAMI={f:'',x:-30,t:0,carga:[]},tAuto=0,pratG=null,chaoG=null,marcaP=null,marcaC=null;
const capCx=j=>3+Math.floor(nv('band')/2);
function pede(q,gratis){const c=gratis?0:custoP(q);if(!soma(q))return false;if(!gratis){if(S.din+1e-6<c)return false;gasta(c,'i')}q.forEach((n,i)=>{if(!n)return;S.qc[i]=(S.qc[i]*S.cxs[i]+S.mq*n)/(S.cxs[i]+n);S.cxs[i]+=n;for(let k=0;k<n;k++)TRANS.push(i)});return true}
/* pedido sozinho: usa no máximo 40% do dinheiro que existe */
function pedeSo(){if(CAMI.f||TRANS.length)return;const pj=i=>S.est[i]+CXU()*S.cxs[i],us=INGR.map((_,i)=>i).filter(usaV);if(!us.some(i=>pj(i)<=capE()*.5))return;let b=Math.max(us.some(i=>pj(i)<KS())?(S.din+S.cx)*.25:0,Math.min((S.din+S.cx)*.5,saldo()-guarda()))/(naPosto('estq')&&faixaE()>1?1:CAROG[nvG()])-.5;const q=INGR.map(()=>0);for(;;){const i=us.filter(i=>cabe(i)-q[i]>0&&precoC(i)<=b).sort((x,y)=>pj(x)+q[x]*CXU()-pj(y)-q[y]*CXU())[0];if(i===undefined)break;q[i]++;b-=precoC(i)}
 const pg=!(naPosto('estq')&&faixaE()>1),c=Math.round(custoP(q)*(pg?CAROG[nvG()]:1)),k=Math.min(S.cx,c);if(!c||saldo()<c)return;if(pg)conta_g('Repôs o estoque',c);S.cx=cent(S.cx-k);S.din=cent(S.din-c+k);anota('i',c);pintaNotas();pede(q,true)}
function pilhaC(M,i,n,x,y,z,s){for(let k=0;k<Math.max(1,n);k++)k===n-1?caixaI(M,i,x,y+k*.8*s,z,0,s):M.kit('crate',x,y+k*.8*s,z,0,s)}
let kPrat='';
function pintaPrat(){const us=INGR.map((_,i)=>i).filter(i=>usaI(i)&&i<7),n=us.map(i=>S.est[i]<KS()?0:Math.min(3,Math.ceil(S.est[i]/capE()*3-.01))),k=us.join()+'|'+n.join();if(k===kPrat&&pratG)return;kPrat=k;descarta(pratG);const M=mont();M.geo(cub(1.96,1.02,.98,.05),'#a86b3c',3,.51,-7.47).geo(cub(1.96,.42,.92,.05),'#c98a54',3,.21,-6.52).geo(cub(1.98,.06,1.02,.02),'#e2b27a',3,1.02,-7.47).geo(cub(1.98,.06,.96,.02),'#e2b27a',3,.42,-6.52);
 const a=us.slice(0,Math.ceil(us.length/2)),b=us.slice(a.length),li=(l,y,z)=>l.forEach((i,j)=>{const s=Math.min(.31,.95/l.length);pilhaC(M,i,n[us.indexOf(i)],3+(j-(l.length-1)/2)*(1.92/l.length),y,z,s)});li(a,1.05,-7.45);li(b,.45,-6.52);pratG=M.fim();loja.add(pratG);R.shadowMap.needsUpdate=true}
const lugCx=k=>[2.95+Math.floor(k/3)*.92,(k%3)*.33,13.22];
function pintaChao(){descarta(chaoG);chaoG=null;marcaC.visible=CHAO.length>0;if(!CHAO.length){R.shadowMap.needsUpdate=true;return}const M=mont();CHAO.forEach((i,k)=>{const [x,y,z]=lugCx(k),tampa=k%3<2&&k+1<CHAO.length;tampa?M.kit('crate',x,y,z,0,.42):caixaI(M,i,x,y,z,0,.42);etiqueta(M,x,y,z,.42)});chaoG=M.fim();loja.add(chaoG);R.shadowMap.needsUpdate=true}

function pegaCx(p){const i=CHAO.pop(),k=p.cx.length;pintaChao();const de=lugCx(CHAO.length);voa(umaCx(i),V(...de),()=>V(p.g.position.x,.9+k*.33,p.g.position.z),.2);p.poeCx([...p.cx,i])}
function guardaCx(p){const l=p.cx.slice(),i=l.pop();p.poeCx(l);S.qe[i]=(S.qe[i]*S.est[i]+S.qc[i]*CXU())/(S.est[i]+CXU());S.est[i]+=CXU();S.cxs[i]=Math.max(0,S.cxs[i]-1);conta('cx');if(p===EQ.estq)ganhaXP('estq',4);voa(umaCx(i),V(p.g.position.x,1.2,p.g.position.z),()=>V(3,1.2,-6.9),.22);pintaPrat()}
/* furgão: carroceria própria, rodas do KayKit City Builder */
function montaCami(){const M=mont(),cr='#fff3df',la='#ff7a2f',vi='#2b4a63';M.geo(cub(1.96,1.72,2.75,.17),cr,0,1.42,-.85).geo(cub(1.99,.3,2.6,.05),la,0,.86,-.85).geo(cub(1.7,.26,4.5,.08),'#33383f',0,.46,.05);
 const f=new T.Shape();f.moveTo(.38,.5);f.lineTo(2.2,.5);f.quadraticCurveTo(2.4,.52,2.4,.78);f.quadraticCurveTo(2.4,1.16,2.1,1.2);f.lineTo(1.86,1.26);f.lineTo(1.36,2);f.quadraticCurveTo(1.28,2.1,1.1,2.1);f.lineTo(.38,2.1);const cab=(w,b)=>new T.ExtrudeGeometry(f,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:6}).translate(0,0,-(w-2*b)/2).rotateY(-Math.PI/2);M.geo(cab(1.86,.08),la);
 M.geo(cub(1.5,.86,.06,.02),vi,0,1.67,1.72,-.6).geo(cub(1.99,.56,.72,.1),vi,0,1.62,.98).geo(cub(1.9,.2,.22,.07),'#c9d3d9',0,.52,2.45);for(const s of[-1,1])M.geo(esf(.13,12),'#fff6c9',s*.66,.84,2.44,0,0,0,V(1,1,.5),matL).geo(cub(.12,.2,.05,.02),'#d63c35',s*.8,.75,-2.24).geo(cub(.14,.22,.1,.03),'#33383f',s*1.06,1.42,1.5);M.geo(cub(1.5,1.2,.04,.01),'#f0dfc4',0,1.45,-2.24).geo(cub(.03,1.2,.05,.01),'#c9b594',0,1.45,-2.26);
 M.kit('food_burger',0,2.26,-.85,.4,1.25);const mt=matFur;for(const s of[-1,1]){const p=chapa(2.5,1.25,mt,s*.995,1.645,-.85,0);p.rotation.y=s*Math.PI/2;M.mais(p)}
 const g=M.fim(),sb=new T.Mesh(geoP,matSom);sb.scale.set(2.9,1,6);sb.position.y=.02;g.add(sb);CAMI.r=[];PECA.car_stationwagon.traverse(o=>{if(o.isMesh&&/wheel/.test(o.name)){const w=new T.Mesh(o.geometry,matC),e=o.name.includes('left')?1:-1,fr=o.name.includes('front');w.scale.setScalar(5.6);w.position.set(e*.84,.4,fr?1.42:-1.5);g.add(w);CAMI.r.push(w)}});g.rotation.y=Math.PI/2;g.traverse(o=>{o.castShadow=o.receiveShadow=false});g.position.set(-30,-.1,17.2);g.visible=false;C.add(g);CAMI.g=g}
const XCAM=1.2;
function passoCam(dt){const c=CAMI;if(!c.f){if(TRANS.length){c.f='liga';c.t=2.5}return}
 if(c.f==='liga'){if((c.t-=dt)<=0){c.f='vem';c.x=-27;c.carga=TRANS.splice(0)}return}
 let v=0;if(c.f==='vem'){v=Math.min(9.5,.7+(XCAM-c.x)*1.5);c.x+=v*dt;if(c.x>=XCAM-.04){c.f='desce';c.t=.35;toca('buzina');avisa({tp:'caminhao',t:'O caminhão chegou'})}}
 else if(c.f==='desce'){if((c.t-=dt)<=0){if(c.carga.length){const i=c.carga.shift();voa(umaCx(i),V(c.x-1.6,1.4,16.4),()=>{const l=lugCx(CHAO.length-1);return V(l[0],l[1],l[2])},.3);CHAO.push(i);pintaChao();c.t=.22;toca('poe')}else{c.f='vai';c.v=.3}}}
 else if(c.f==='vai'){v=c.v=Math.min(11,c.v+7*dt);c.x+=v*dt;if(c.x>Math.max(28,camP.x+26)){c.f=''}}
 c.g.visible=c.f!=='';c.g.position.x=c.x;for(const r of c.r)r.rotation.x+=v*dt/.4}
/* balãozinho do que falta em cima da estação */
const FALTA={};
function balaoF(l){const k=l.join();if(FALTA[k])return FALTA[k];const n=l.length,w=70+n*92;return FALTA[k]=new T.SpriteMaterial({map:texC(canv(w,190,g=>{g.fillStyle='#fff';g.strokeStyle='#e0304a';g.lineWidth=11;rr(g,9,9,w-18,138,42);g.fill();g.stroke();g.fillStyle='#e0304a';g.beginPath();g.moveTo(w/2-28,146);g.lineTo(w/2,186);g.lineTo(w/2+28,146);g.fill();l.forEach((i,j)=>g.drawImage(ICOI[i],35+j*92,32,92,92))})),depthTest:false,transparent:true})}
function pintaFalta(){pintaCard();nivelE();if(S.tut>=3&&S.met.length<3)poeMetas();for(const e of EST){if(!e.on)continue;const l=S.par[e.i]||S.tut<3?[]:LANCHES[e.i].r.filter(i=>S.est[i]<KS());if(!e.sp){e.sp=new T.Sprite();e.sp.center.set(.5,0);e.sp.position.set(e.x,2.15,-6.2);e.sp.renderOrder=6;loja.add(e.sp)}e.sp.visible=l.length>0;if(l.length){e.sp.material=balaoF(l);e.sp.scale.set((70+l.length*92)/190*1.25,1.25,1)}}}
/* estoquista: rua <-> prateleira, por um caminho só dele */
const IDA=[[5,-4.6],[5,-.2],[2.25,-.2],[2.25,12.1]],VOLTA=[[2.25,-.2],[5,-.2],[5,-5.05],PRAT],CASA=[3,8.95];
function estoquista(dt){const p=EQ.estq;if(!p||ausente(p,'estq',dt)){if(p&&p.lm){p.lm.c.quem='';p.lm.c.fase='pronto';poeSac(p.lm.c);p.lm=null;poeMao(p,false)}return}if(p.fase==='livre'&&(faixaE()>2||p.lm)&&levaMoto&&!(p.quer&&!p.lm)&&levaMoto(p,dt))return;estoqF(p,'estq',dt)}
function estoqF(p,id,dt){const n=nivT(id);p.vel=3.3*(1+.08*(n-1))*ritmo(id);p.anda(dt);p.t-=dt;const lim=[2,3,3,4,5][n-1];
 if(p.fase==='livre'){if(CHAO.length){p.fase='busca';p.ir(p.g.position.z<0?IDA:[[2.25,p.g.position.z],[2.25,12.1]])}else if(!p.andando&&!perto(p.g.position,CASA[0],CASA[1],.4))p.ir(p.g.position.z<0?[...IDA.slice(0,3),CASA]:[CASA])}
 else if(p.fase==='busca'&&!p.andando){p.olha(.9,dt);if(p.t<=0){if(CHAO.length&&p.cx.length<lim){pegaCx(p);p.t=.24}else if(p.cx.length){p.fase='volta';p.ir(VOLTA)}else p.fase='livre'}}
 else if(p.fase==='volta'&&!p.andando){p.olha(Math.PI,dt);if(p.t<=0){if(p.cx.length){guardaCx(p);p.t=.24}else p.fase='livre'}}
 p.anima(p.andando?'Walking_A':'Idle',p.andando?p.vel/2.6:1)}
function caixasJ(j,dt,p){const J=j.p;j.tCx-=dt;j.tDeixa-=dt;
 if(CHAO.length&&perto(p,ZC[0],ZC[1],1.45)){if(J.leva.some(t=>naMao(t)>querT(t))){const l=J.leva.slice(),i=l.findIndex(t=>naMao(t)>querT(t));EST[l.splice(i,1)[0]].q++;J.poe(l)}if(J.leva.length){if(j.tDeixa<=0){j.tDeixa=5;recado('Entregue os lanches antes')}}else if(j.tCx<=0&&J.cx.length<capCx(j)){pegaCx(J);j.tCx=.2;toca('pega')}}
 if(J.cx.length&&j.tCx<=0&&perto(p,PRAT[0],PRAT[1],1.2)){guardaCx(J);j.tCx=.18;toca('poe');if(!J.cx.length)gravar()}marcaP.visible=J.cx.length>0}
/* ---------- metas ---------- */
const conta=(k,n=1)=>{S.cnt[k]=(S.cnt[k]||0)+n};
const METAS={v0:{t:n=>'Venda '+n+' mistos',b:40,v:()=>.4*mult()*valor(0)*.35},v1:{t:n=>'Venda '+n+' burgers',b:40,v:()=>.4*mult()*valor(1)*.3,q:'l1'},v2:{t:n=>'Venda '+n+' naturais',b:30,v:()=>.4*mult()*valor(2)*.3,q:'l2'},v3:{t:n=>'Venda '+n+' bebidas',b:30,v:()=>.4*mult()*valor(3)*.35,q:'beb'},en:{t:n=>'Faça '+n+' entregas',b:8,v:()=>.4*mult()*valor(1)*.8,q:'ent'},v4:{t:n=>'Venda '+n+' pizzas',b:25,v:()=>.4*mult()*valor(4)*.3,q:'piz'},v5:{t:n=>'Venda '+n+' esfirras',b:25,v:()=>.4*mult()*valor(5)*.35,q:'esf'},v6:{t:n=>'Venda '+n+' sorvetes',b:20,v:()=>.4*mult()*valor(6)*.4,q:'sor'},at:{t:n=>'Atenda '+n+' clientes',b:30,v:()=>.4*mult()*valor(0)*.35+(tem('l1')?valor(1)*.13:0)+(tem('l2')?valor(2)*.1:0)},lim:{t:n=>'Limpe '+n+' mesas',b:20,v:()=>.4*mult()*valor(0)*.6+(tem('l1')?valor(1)*.2:0)},gor:{t:n=>'Junte '+R$(n)+' de gorjeta',b:0,v:()=>.12},cx:{t:n=>'Guarde '+n+' caixas',b:4,v:()=>6*mult(),q:'ing'},ru:{t:n=>'Venda '+n+' lanches no rush',b:20,v:()=>.4*mult()*valor(1)*.35,q:'ing'}};
function novaMeta(menos){const g=COMPRAS.filter(c=>tem(c.id)).length,l=Object.keys(METAS).filter(k=>(!METAS[k].q||tem(METAS[k].q))&&k!==menos&&!S.met.some(m=>m&&m.k===k)),k=l[Math.floor(Math.random()*l.length)],M=METAS[k],n=k==='gor'?Math.max(10,Math.round(VL(0)*(1+g*1.2)*(gest()?.5:1)/5)*5):k==='cx'?(gest()?2:3)+Math.floor(g/3):Math.max(5,Math.round(M.b*(.5+g*.3)*(gest()?.4:1)/5)*5);return{k,n,i:S.cnt[k]||0,r:Math.max(10,Math.round(n*M.v()/5)*5)}}
function poeMetas(){if(S.tut<3)return;while(S.met.length<3)S.met.push(novaMeta())}
const andaM=m=>Math.min(m.n,Math.floor((S.cnt[m.k]||0)-m.i)),prontaM=()=>S.met.some(m=>andaM(m)>=m.n);
function recebeM(j){const m=S.met[j];if(!m||andaM(m)<m.n)return;entra(m.r,'e');S.met[j]=novaMeta(m.k);toca('compra');gravar()}
/* ---------- hora do rush ---------- */
let tRush=0,esperaR=150,ganhoR=0;const DUR=75;
/* com o dia correndo, o rush é no almoço e no fim da tarde */
let hR=0;function horaR(dt){if(S.ges<2)return(esperaR-=dt)<=0;const h=S.hd/HS,a=hR;hR=h;return RG.movimento.rush.some(x=>a<x&&h>=x&&h-a<.5)}
function passoRush(dt){if(tRush>0){tRush-=dt;if(tRush<=0){tRush=0;esperaR=rnd(DIA*1.1,DIA*1.6);recado('Fim do rush: '+R$(ganhoR));toca('ok')}}else if(temIng()&&S.vend>60&&entraCli()&&horaR(dt)){tRush=DUR;ganhoR=0;tCheg=.2;toca('compra')}}
/* ---------- recado curto na tela ---------- */
let tRec=0;function recado(t){const vn=CAMI.f&&V(cl(CAMI.x||0,-6,6),1,17.2).project(cam);{let v=!!vn&&vn.y>-1.15;/* em pé, com o furgão na tela, o aviso ocupa o lugar da missão: não tapa a loja nem o furgão */if(v&&!deit()){const r=$('mis').getBoundingClientRect();if(r.height>30)for(const [k,x] of [['left',r.left],['top',r.top],['width',r.width],['height',r.height]])document.body.style.setProperty('--t'+k[0],x+'px');else v=false}document.body.classList.toggle('van',v)}$('tos').textContent=t;$('tos').className='on';tRec=2.8}
/* ---------- janelas de estoque, uniformes, metas e loja ---------- */
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const copiaC=(c,k)=>{const e=el('canvas',k);e.width=c.width;e.height=c.height;e.getContext('2d').drawImage(c,0,0);e.setAttribute('aria-hidden','true');return e};
let modo='mel',pedido=INGR0.slice();
const TITULO={mel:'Melhorar',uni:'Uniformes',est:'Estoque',met:'Metas do dia',esc:'Escritório',fim:'',con:'Conversa'};
function pontos(n,mx){const v=el('div','ni');v.setAttribute('role','img');v.setAttribute('aria-label','Nível '+n+' de '+mx);for(let i=0;i<mx;i++)v.append(el('i',i<n?'on':''));return v}
function abaLoja(L){for(const k in REF){const r=REF[k],n=nl(k),mx=n>=LMAX,d=el('div','it am'),t=el('div'),b=el('button','cp',mx?'Máximo':R$(custoR(k)));d.append(copiaC(amostra(k,mx?n:n+1),'fo'));t.append(el('b','',r.n),el('small','',mx?r.s[n]:r.s[n+1]),el('small','ef',r.e),pontos(n,LMAX));b.disabled=mx;b.setAttribute('aria-label',r.n+', '+(mx?'máximo':r.s[n+1]+', '+b.textContent));if(!mx)botaoC(b,'r',k,custoR(k),()=>{const p=custoR(k);if(nl(k)>=LMAX||S.din<p)return;gasta(p,'x');S.lo[k]=nl(k)+1;toca('compra');mostra(k);refaz(k,true);expoe();gravar();gaveta();hud();marca()});d.append(t,b);L.append(d)}}
function janUni(L){const g=el('div','un');UNIF.forEach((u,i)=>{const meu=S.unis.includes(i),uso=S.uni===i,b=el('button','uc'+(uso?' on':'')),p=custoU(i);b.append(copiaC(fotoU(i)),el('b','',u.n),el('span',meu?'tg':S.din>=p?'tg pr':naLista('u',i)>=0?'tg nl':'tg rv',uso?'Em uso':meu?'Usar':naLista('u',i)>=0?'Na lista':S.din>=p?R$(p):'Reservar'));if(!meu&&S.din<p)b.children[1].append(el('small','',' '+R$(p)));b.disabled=!meu&&S.din<p&&naLista('u',i)<0&&S.pre.length>=PMAXL;b.setAttribute('aria-pressed',uso);b.onclick=()=>{if(!S.unis.includes(i)){if(S.din<p||naLista('u',i)>=0){const j=naLista('u',i);if(j>=0)S.pre.splice(j,1);else poeLista('u',i);toca('ok');gravar();gaveta();hud();return}gasta(p,'x');S.unis.push(i);S.u.unif=Math.min(NMAX,S.unis.length-1);toca('compra')}else toca('ok');S.uni=i;vesteTodos();gravar();gaveta();hud();marca()};g.append(b)});L.append(g,el('p','nt','Cada um novo atrai mais clientes. Na rua custa 10% menos.'))}
/* ---------- marcas de ingrediente: o estoque guarda a qualidade média do que chegou ---------- */
const MARCAS=[{n:'Barato',c:.7,v:.87,d:'Custa menos, vende por menos e a nota cai'},{n:'Bom',c:1,v:1,d:'Custo, preço e nota normais'},{n:'Premium',c:1.55,v:1.33,d:'Custa mais, vende por mais e a nota sobe'}];
const porQ=(q,k)=>q<=1?MARCAS[0][k]+(MARCAS[1][k]-MARCAS[0][k])*q:MARCAS[1][k]+(MARCAS[2][k]-MARCAS[1][k])*(q-1),qualI=t=>{const r=LANCHES[t].r;return r.reduce((a,g)=>a+S.qe[g],0)/r.length},nomeQ=q=>MARCAS[Math.round(q)].n;
const custoI=t=>LANCHES[t].r.reduce((a,g)=>a+INGR[g].p*porQ(S.qe[g],'c'),0),ganhoI=t=>valor(t)-custoI(t);
/* ---------- caixote de cada ingrediente ---------- */
function caixaI(M,i,x,y,z,ry,s){const c=INGR[i].c;if(c)return M.kit(c,x,y,z,ry,s);M.kit('crate',x,y,z,ry,s);for(const a of[-.42,.42])for(const b of[-.42,.42])M.obj(ingO(i),x+a*s,y+.42*s,z+b*s,0,(INGR[i].g==='o'?.95:1.25)*s);return M}
const CXG={},umaCx=i=>{if(!CXG[i]){const M=mont();caixaI(M,i,0,0,0,0,.4);CXG[i]=M.fim()}return CXG[i].clone()};
/* ---------- fiado: quem ficou sem dinheiro e sem estoque não trava ---------- */
const KIT0=[0,5,2],custoF=()=>KIT0.reduce((a,i)=>a+precoC(i,1),0),podeF=()=>!temAlgo()&&!vemCx()&&!CHAO.length&&!JOGS.some(j=>j.p.cx.length)&&!(EQ.estq&&EQ.estq.cx.length)&&saldo()<custoF();
function pedeF(){if(!podeF())return false;const v=custoF(),q=INGR.map((_,i)=>KIT0.includes(i)?1:0),m=S.mq;S.mq=1;pede(q,true);S.mq=m;S.fi=cent(S.fi+v);delete S.par[0];return true}
/* ---------- janela Estoque: pedir e cardápio ---------- */
let abaS=0;const ABS=['Pedir','Cardápio'];
function janEst(L){if(abaS===1)return janCar(L);const vem=vemCx(),fia=podeF(),sg=el('div','sg tr');MARCAS.forEach((m,i)=>{const b=el('button',S.mq===i?'on':'',m.n);b.setAttribute('aria-pressed',S.mq===i);b.onclick=()=>{S.mq=i;toca('ok');gaveta()};sg.append(b)});L.append(sg,el('p','nt',MARCAS[S.mq].d));
 INGR.forEach((g,i)=>{if(!usaI(i))return;pedido[i]=cl(pedido[i],0,cabe(i));const d=el('div','it es'),t=el('div'),m=el('button','pm','−'),q=el('b','qt',pedido[i]),a=el('button','pm','+'),h=S.cxs[i],br=el('div','br'),f=el('i');f.style.width=Math.min(100,S.est[i]/capE()*100)+'%';br.append(f);if(S.est[i]<KS())br.className='br z';t.append(el('b','',g.n),el('small','',S.est[i]+(h?'+'+h*CXU():'')+'/'+capE()),br);if(S.est[i]>0)t.children[1].append(el('span','ql',' · '+nomeQ(S.qe[i])));m.disabled=pedido[i]<1;a.disabled=pedido[i]>=cabe(i);m.setAttribute('aria-label','Menos '+g.n);a.setAttribute('aria-label','Mais '+g.n);m.onclick=()=>{pedido[i]--;gaveta()};a.onclick=()=>{pedido[i]++;gaveta()};const st=el('div','st');st.append(m,q,a);d.append(copiaC(ICOI[i],'fo'),t,st);L.append(d)});
 const c=custoP(pedido),r=el('div','ro'),b1=el('button','b2',fia?'Pedir fiado':'Repor o que falta'),b2=el('button','cp',vem?'A caminho':c?'Pedir '+R$(c):'Pedir');b1.disabled=!fia&&!INGR.some((_,i)=>cabe(i)>0);
 b1.onclick=()=>{if(fia){if(pedeF()){toca('compra');gravar();fecha();recado('Fiado! O caminhão já vem');hud()}return}pedido=INGR.map(()=>0);let s=S.din;for(;;){const i=INGR.map((_,i)=>i).filter(i=>cabe(i)-pedido[i]>0&&precoC(i)<=s).sort((x,y)=>S.est[x]+(S.cxs[x]+pedido[x])*CXU()-S.est[y]-(S.cxs[y]+pedido[y])*CXU())[0];if(i===undefined)break;pedido[i]++;s-=precoC(i)}const nada=!soma(pedido);if(nada)pedido=INGR.map((_,i)=>usaV(i)&&cabe(i)>0&&S.est[i]<capE()*.4?1:0);gaveta();if(nada&&!soma(pedido))$('rn').textContent='Falta dinheiro para uma caixa'};
 const rsv=!!c&&(vem||S.din<c)&&dE===1;if(rsv){b2.textContent='Reservar '+R$(c);b2.classList.add('rv')}b2.disabled=!c||(!rsv&&(vem||S.din<c));b2.onclick=()=>{if(b2.disabled)return;if(rsv){poeLista('i',0,{q:pedido.slice(),mq:S.mq});pedido=INGR.map(()=>0);toca('ok');gravar();fecha();recado('Pedido na lista de compras');hud();return}if(!pede(pedido))return;pedido=INGR.map(()=>0);S.te=4;toca('compra');gravar();fecha();recado('Pedido feito! O caminhão já vem');hud()};r.append(b1,b2);
 const n=el('p','nt',fia?'Sem dinheiro? O fornecedor vende fiado: 30% de cada venda paga a conta.':S.fi>0?'Fiado: faltam '+R$c(S.fi)+'. Sai 30% de cada venda.':vem?'O caminhão está a caminho.':dE<1?'Preço do Atacado: 10% menos':'1 caixa = '+CXU()+' unidades. No Atacado, na rua, é mais barato.');L.parentElement.append(n,r);n.id='rn';r.id='rp'}
/* cada item: do que é feito, quanto custa, por quanto vende e quanto sobra */
function janCar(L){if(temEnt()){const d=el('div','it'),q=el('div'),b=el('button','cp'+(S.entp?' of':''),S.entp?'Pausadas':'Abertas');q.append(el('b','','Entregas'),el('small','',S.entp?'Nenhum pedido novo chega':'Aplicativo Chega Lá e telefone'));b.setAttribute('aria-pressed',!S.entp);b.setAttribute('aria-label','Entregas: '+b.textContent);b.onclick=()=>{S.entp=S.entp?0:1;toca('ok');gravar();gaveta()};d.append(q,b);L.append(d)}const l=LANCHES.map((_,i)=>i).filter(temL);for(const i of l){const d=el('div','it am car'),t=el('div'),on=!S.par[i],b=el('button','cp'+(on?'':' of'),on?'À venda':'Parado'),r=el('div','rec');for(const g of LANCHES[i].r){const c=copiaC(ICOI[g],'');c.title=INGR[g].n;r.append(c)}r.setAttribute('role','img');r.setAttribute('aria-label','Leva '+LANCHES[i].r.map(g=>INGR[g].n.toLowerCase()).join(', '));
  const n=el('b','',LANCHES[i].n+' ');n.append(el('small','',R$(valor(i))));t.append(n,r,el('small','','Custa '+R$c(custoI(i))),el('small','ef','Sobra '+R$c(ganhoI(i))));b.setAttribute('aria-label',LANCHES[i].n+': '+b.textContent);b.setAttribute('aria-pressed',on);b.disabled=on&&l.filter(x=>prato_(x)&&!S.par[x]).length<2&&prato_(i);b.onclick=()=>{if(S.par[i])delete S.par[i];else S.par[i]=1;toca('ok');kCar='';pintaCard();gravar();gaveta();hud()};d.append(copiaC(fotoL(i),'fo'),t,b);L.append(d)}
 }
const FOL={},fotoL=i=>FOL[i]||(FOL[i]=canv(112,112,g=>g.drawImage(ICO[i],2,2,108,108)));
/* DO_DONO vai junto para qualquer negócio; todo o resto de S é da loja. lojaDe(S) devolve só o estado da loja, para um dia haver mais de uma.
   S.ha = totais da loja desde que abriu {d dias, v vendas, l lucro, x investido}; S.hl = um registro por dia [dia, lucro, investido]; S.arq = lojas anteriores */
const DO_DONO=['v','din','som','t','tut','eu','unis','uni','semV1','loja','e4','nov','arq'],lojaDe=s=>Object.fromEntries(Object.entries(s).filter(([k])=>!DO_DONO.includes(k))),donoDe=s=>Object.fromEntries(DO_DONO.map(k=>[k,s[k]])),ha0=()=>({d:0,v:0,l:0,x:0});
function guardaHist(){const u=S.hist[S.hist.length-1];if(!u||S.hl.length&&S.hl[S.hl.length-1][0]>=u.d)return;S.hl.push([u.d,Math.round(lucro(u)),Math.round(u.x)]);S.hl=S.hl.slice(-400);S.ha.d++;S.ha.v=cent(S.ha.v+u.v);S.ha.l=cent(S.ha.l+lucro(u));S.ha.x=cent(S.ha.x+u.x)}
/* ---------- avisos: um lugar só para todo recado de gente e de coisa ----------
   avisa({tp,id,t,x,dec,ac}) guarda em S.avs e mostra. tp = tipo; id = de quem; t = título; x = detalhe; dec = precisa de decisão; ac = [[ação, texto do botão], ...].
   Para virar notificação de celular, basta trocar mostraAv. */
const ACOES={diarista:a=>chamaD(a.id),cubro:()=>{},ok:()=>{},conversar:()=>{},avulso:()=>chamaAvulso(),contas:()=>{abaE=2;abre('esc')},equipe:()=>{abaE=1;abre('esc')}},AVMAX=30;
/* ainda vale? falta só enquanto a pessoa está fora sem diarista; chateado, enquanto não conversaram; o resto, no próprio dia */
const valeAv=a=>a.d===S.dia&&(a.tp==='falta'?S.fase==='dia'&&foraH(a.id):a.tp==='chateado'?reb(a.id):true),
 filaAv=()=>{if(!pronto||!$('ini').hidden||!$('avi').hidden||!$('gav').hidden)return;const a=S.avs.find(a=>a.dec&&!a.v&&a.ac&&a.ac.length&&valeAv(a));if(a)mostraAv(a)};
const fazAv=(a,i)=>{a.v=1;const k=a.ac&&a.ac[i];if(k)ACOES[k[0]](a);gravar()};
const FREC=[];function mostraAv(a){if(!a.dec){if(a.tp!=='contador')recado(a.t);else if(!FREC.includes(a.t))FREC.push(a.t);return}const l=a.ac.map((k,i)=>[i,k[1],k[0]]).filter(k=>k[2]!=='diarista'||saldo()>=custoD(a.id)),q=l[1];if(!l.length)return;aviso(a.t,a.x||'','',()=>fazAv(a,l[0][0]),l[0][1],q&&q[1],q&&(()=>fazAv(a,q[0])))}
function avisa(o){const a=Object.assign({tp:'geral',id:'',x:'',dec:0,ac:null,d:S.dia,h:Math.floor(S.hd),n:1,v:0},o),u=S.avs[S.avs.length-1];if(u&&!a.dec&&u.tp===a.tp&&u.t===a.t&&u.d===a.d){u.n++;u.h=a.h;mostraAv(u);return u}S.avs.push(a);while(S.avs.length>AVMAX){const i=S.avs.findIndex(x=>!(x.dec&&!x.v&&valeAv(x)));S.avs.splice(Math.max(0,i),1)}if(a.dec){filaAv();gravar()}else mostraAv(a);return a}
const validaAvs=v=>Array.isArray(v)?v.filter(a=>a&&typeof a==='object'&&typeof a.t==='string').slice(-30).map(a=>({tp:String(a.tp||'geral').slice(0,12),id:FUNC[a.id]?a.id:'',t:a.t.slice(0,90),x:typeof a.x==='string'?a.x.slice(0,240):'',dec:a.dec?1:0,ac:Array.isArray(a.ac)?a.ac.filter(k=>Array.isArray(k)&&ACOES[k[0]]).slice(0,2).map(k=>[k[0],String(k[1]).slice(0,30)]):null,d:Number.isFinite(a.d)?a.d:1,h:Number.isFinite(a.h)?a.h:0,n:Number.isFinite(a.n)?a.n:1,v:a.v?1:0})):[];
/* ---------- pré-ordem: lista do que comprar quando tiver dinheiro ----------
   Compra sempre o primeiro da lista. Não encosta no dinheiro das contas e salários da semana, a não ser que o dono libere (S.prl).
   Item: {k:'c' compra da loja | 'm' melhoria | 'r' reforma | 'u' uniforme | 'e' móvel do escritório | 'i' ingredientes, id, q quantidades, mq marca, nv nível reservado (r, m, e)} */
const PMAXL=8,PRE={
 c:{n:id=>COMPRAS.find(c=>c.id===id).n,p:id=>{const c=COMPRAS.find(c=>c.id===id);return Math.ceil(preco(c)-(S.c[id]||0))},ok:id=>!tem(id)&&id!=='filial'&&(c=>!c.q||tem(c.q))(COMPRAS.find(c=>c.id===id)),
  faz:id=>{const c=COMPRAS.find(c=>c.id===id);gasta(PRE.c.p(id),'x');compra(c,JOGS[0])}},
 m:{n:id=>MELH[id].n+(NMX(id)>1&&nv(id)?', nível '+(nv(id)+1):''),p:id=>custo(id),ok:id=>nv(id)<NMX(id)&&MELH[id].a>=0&&(!MELH[id].q||tem(MELH[id].q)),faz:id=>{gasta(custo(id),'x');sobe(id);if(id==='cont'&&temEsc())refazMob(true);if(id==='prat')pintaPrat()}},
 r:{n:id=>REF[id].n+': '+REF[id].s[Math.min(LMAX,nl(id)+1)].toLowerCase(),p:id=>custoR(id),ok:id=>nl(id)<LMAX,faz:id=>{gasta(custoR(id),'x');S.lo[id]=nl(id)+1;refaz(id,true);expoe()}},
 u:{n:id=>'Uniforme '+UNIF[id].n,p:id=>custoU(id),ok:id=>!S.unis.includes(+id),faz:id=>{gasta(custoU(id),'x');S.unis.push(+id);S.u.unif=Math.min(NMAX,S.unis.length-1);S.uni=+id;vesteTodos()}},
 e:{n:id=>MOB[id].s[Math.min(MMAX,nm(id)+1)].replace('|',' '),p:id=>custoM(id),ok:id=>temEsc()&&nm(id)<MMAX,faz:id=>{gasta(custoM(id),'x');S.mob[id]=nm(id)+1;refazMob(true)}},
 i:{n:(id,o)=>'Ingredientes: '+soma(o.q)+(soma(o.q)>1?' caixas':' caixa'),p:(id,o)=>o.q.reduce((a,n,i)=>a+Math.min(n,cabe(i))*precoC(i,o.mq),0),ok:(id,o)=>o.q.some((n,i)=>n>0&&cabe(i)>0),espera:()=>vemCx(),
  faz:(id,o)=>{const m=S.mq,q=o.q.map((n,i)=>Math.min(n,cabe(i)));S.mq=o.mq;const d=dE;dE=1;pede(q);dE=d;S.mq=m}}};
const preN=o=>PRE[o.k].n(o.id,o),preP=o=>PRE[o.k].p(o.id,o),nivA={r:id=>nl(id),m:id=>nv(id),e:id=>nm(id)},preOk=o=>PRE[o.k].ok(o.id,o)&&!(o.nv&&nivA[o.k]&&nivA[o.k](o.id)>=o.nv),naLista=(k,id)=>S.pre.findIndex(o=>o.k===k&&String(o.id)===String(id));
/* o que a lista e o pedido automático não podem gastar: o que falta separar até hoje, mais a parte de hoje */
const equipeV=()=>S.fase==='noite'?0:custoDia(),guarda=()=>S.prl||S.ges<2?0:cent(faltaG()+S.contas.reduce((a,c)=>a+c.m,0)+equipeV());
const livre=()=>Math.max(0,Math.min(S.din,cent(saldo()-guarda())));
function poeLista(k,id,x){if(k==='i'){const j=S.pre.findIndex(o=>o.k==='i');if(j>=0){S.pre[j]=Object.assign({k,id:0},x);return true}}if(naLista(k,id)>=0||S.pre.length>=PMAXL)return false;S.pre.push(Object.assign({k,id},nivA[k]?{nv:nivA[k](id)+1}:{},x));return true}
/* nome curto para a missão, e o que falta para o primeiro da lista */
const curto=n=>n.replace(/:.*$/,''),missaoL=o=>{const p=preP(o),n=curto(preN(o));return PRE[o.k].espera&&PRE[o.k].espera()?n+': espera o caminhão':S.din+1e-6<p?n+': faltam '+R$(Math.ceil(p-S.din)):livre()+1e-6<p?n+' espera as contas':n};
let tPre=0;function passoPre(dt){if(!S.pre.length||(tPre-=dt)>0||!$('gav').hidden||!$('avi').hidden)return;tPre=.5;S.pre=S.pre.filter(preOk);const o=S.pre[0];if(!o||PRE[o.k].espera&&PRE[o.k].espera())return;const p=preP(o);if(livre()+1e-6<p)return;const n=preN(o);S.pre.shift();PRE[o.k].faz(o.id,o);toca('compra');recado((o.k==='i'?'Pedido da lista: ':'Comprado da lista: ')+n.replace(/^Ingredientes: /,''));gravar();hud();marca();tPre=1.5}
/* botão de compra: com dinheiro compra; sem dinheiro reserva; na lista, toca de novo para tirar */
function botaoC(b,k,id,p,compraF,d2){const i=naLista(k,id),tx=(a,c)=>{b.textContent='';b.classList.add('d2');b.append(el('span','',a),el('span','',c))};
 if(i>=0){b.classList.add('nl');tx('Na lista',R$(p));b.disabled=false;b.onclick=()=>{S.pre.splice(naLista(k,id),1);toca('ok');gravar();gaveta()};return b}
 if(S.din>=p){b.disabled=false;b.onclick=compraF;return b}
 b.disabled=S.pre.length>=PMAXL||S.tut<3;b.classList.add('rv');tx('Reservar',R$(p));b.onclick=()=>{if(poeLista(k,id)){toca('ok');gravar();gaveta();hud()}};return b}
const SETA=()=>svg('<path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/>'),XIS=()=>svg('<path d="M5 5l14 14M19 5L5 19"/>');
let tJa=-1e4;function compraJa(o){const p=preP(o);if(performance.now()-tJa<700||S.din+1e-6<p||!preOk(o)||PRE[o.k].espera&&PRE[o.k].espera())return;const n=preN(o),i=S.pre.indexOf(o);if(i>=0)S.pre.splice(i,1);PRE[o.k].faz(o.id,o);toca('compra');recado((o.k==='i'?'Pedido feito: ':'Comprado: ')+n.replace(/^Ingredientes: /,''));gravar();gaveta();hud();marca();tJa=performance.now()}
const botaoJa=(o,p)=>{const b=el('button','cp');if(p!==undefined){b.classList.add('d2');b.append(el('span','','Comprar'),el('span','',R$(p)))}else b.textContent='Comprar';b.setAttribute('aria-label','Comprar agora: '+preN(o));b.onclick=()=>compraJa(o);return b};
function janLista(L){S.pre=S.pre.filter(preOk);const li=livre();
 if(!S.pre.length)L.append(el('p','vz','Sem dinheiro para algo? Toque em Reservar. A loja compra sozinha, na ordem da lista.'));
 S.pre.forEach((o,i)=>{const p=preP(o),d=el('div','it ls'),t=el('div'),f=Math.max(0,p-S.din),es=o.k==='i'&&vemCx(),bt=(h,n,fn,c,di)=>{const b=el('button',c);b.innerHTML=h;b.setAttribute('aria-label',n);b.disabled=!!di;b.onclick=()=>{fn();toca('ok');gravar();gaveta();hud()};return b},tr=j=>{const x=S.pre[i];S.pre[i]=S.pre[j];S.pre[j]=x};
  t.append(el('b','',preN(o)),el('small',i?'':'ef',es?R$(p)+' · espera o caminhão':f>0?'Faltam '+R$(Math.ceil(f))+(f<p?' de '+R$(p):''):R$(p)+(li+1e-6<p?' · usa o das contas':'')));const ja=S.din+1e-6>=p&&!es;if(ja)d.classList.add('ja');d.append(bt(SETA(),'Subir',()=>tr(i-1),'pm',i===0),t,...(ja?[botaoJa(o)]:[]),bt(XIS(),'Tirar da lista',()=>S.pre.splice(i,1),'x'));L.append(d)});
 const pr=COMPRAS.filter(c=>!tem(c.id)&&c.id!=='filial'&&(!c.q||tem(c.q))&&naLista('c',c.id)<0).slice(0,3),mv=temEsc()?Object.keys(MOB).filter(k=>nm(k)<MMAX&&naLista('e',k)<0):[];
 if(pr.length||mv.length){L.append(el('p','vg2','Para a loja'));for(const [k,id,e] of[...pr.map(c=>['c',c.id,c.f]),...mv.map(k=>['e',k,MOB[k].e])]){const d=el('div','it'),t=el('div'),p=PRE[k].p(id);t.append(el('b','',PRE[k].n(id)),el('small','',e));if(S.din+1e-6>=p){d.append(t,botaoJa({k,id},p));L.append(d);continue}const b=el('button','cp');b.classList.add('d2','rv');b.append(el('span','','Reservar'),el('span','',R$(p)));b.disabled=S.pre.length>=PMAXL||S.tut<3;b.onclick=()=>{if(poeLista(k,id)){toca('ok');gravar();gaveta();hud()}};d.append(t,b);L.append(d)}}}
/* ---------- estoquista por faixa de salário: 1 busca, 2 também pede, 3 também leva ao motoboy ---------- */
const FAIXA=[0,{n:'Busca as caixas',x:1},{n:'Busca e faz os pedidos',x:1.18},{n:'Busca, pede e leva ao motoboy',x:1.36}],faixaE=()=>EQ.estq&&!ehDi('estq')?ficha('estq').fx||1:1,FXMAX=()=>tem('ent')?3:2;
function sobeFx(){const e=ficha('estq');if(!tem('estq')||(e.fx||1)>=FXMAX())return false;e.fx=(e.fx||1)+1;e.hu=Math.min(100,e.hu+15);toca('compra');gravar();return true}
/* C usa: o que o estoquista da faixa 3 faz com o pedido pronto. levaMoto devolve true enquanto estiver ocupado */
let levaMoto=null;
function linhaFx(d,e){const s=el('div','al fx'),f=e.fx||1;s.append(el('span','',FAIXA[f].n));if(f<FXMAX()){const b=el('button','up d2'),v=salM('estq',Object.assign({},e,{fx:f+1}))-salM('estq',e);b.append(el('span','',certeza==='fx'?'Confirmar':f<2?'Fazer pedidos também':'Levar ao motoboy também'),el('span','','+'+R$(v)+' por mês'));b.onclick=()=>{if(certeza!=='fx'){certeza='fx';gaveta();return}certeza='';sobeFx();gaveta();hud()};s.append(b)}d.append(s)}
function janMet(L){poeMetas();S.met.forEach((m,j)=>{const a=andaM(m),ok=a>=m.n,d=el('div','it'),t=el('div'),b=el('button','cp',ok?'Receber':R$(m.r)),br=el('div','br'),f=el('i');f.style.width=a/m.n*100+'%';br.append(f);t.append(el('b','',METAS[m.k].t(m.n)),el('small','',ok?'Prêmio: '+R$(m.r):(m.k==='gor'?R$(a)+' de '+R$(m.n):a+' de '+m.n)),br);b.disabled=!ok;b.setAttribute('aria-label',(ok?'Receber ':'Prêmio ')+R$(m.r));b.onclick=()=>{recebeM(j);gaveta();hud();marca()};d.append(t,b);L.append(d)});L.append(el('p','nt',gest()?'As metas trocam a cada dia':'Recebeu uma, chega outra no lugar.'))}
/* câmera mostra o que acabou de mudar */
let foco=null,tFoco=0,desl=0,vDesl=0;
function mostra(k){foco=k;tFoco=1.7;vDesl=0;$('gav').className='claro';const f=REF[k].f;for(let i=0;i<12;i++)BRI.push({p:V(f[0]+rnd(-4.5,4.5),rnd(.6,1.6),f[1]+rnd(-1.5,1.5)),t:-i*.035})}
const BRI=[];let geoB=null;
function brilhos(dt){for(let i=BRI.length-1;i>=0;i--){const b=BRI[i];b.t+=dt;if(b.t<0)continue;if(!b.o){geoB=geoB||(()=>{const M=mont();M.geo(new T.OctahedronGeometry(.17),'#ffe08a',0,0,0,0,0,0,1,matV);return M.so()})();b.o=new T.Mesh(geoB,matL);C.add(b.o)}const k=b.t/.8;if(k>=1){C.remove(b.o);BRI.splice(i,1);continue}b.o.position.set(b.p.x,b.p.y+k*1.5,b.p.z);b.o.rotation.y=k*7;b.o.scale.setScalar(Math.sin(k*Math.PI)*1.2+.01)}}
/* textos de ajuda do estoque: o que fazer e onde fica a seta */
const vemCx=()=>TRANS.length>0||['liga','vem','desce'].includes(CAMI.f);
function ajudaE(){if(J.cx.length)return['Leve as caixas para o estoque',[PRAT[0],PRAT[1],.7]];const f=falta();if(!f.length)return null;
 if(CHAO.length&&!naPosto('estq'))return['Pegue as caixas na calçada',[ZC[0],ZC[1],.6]];if(vemCx())return['O caminhão já vem',null];if(EQ.estq&&CHAO.length+EQ.estq.cx.length)return null;if(podeF())return['Sem dinheiro para ingrediente: peça fiado',null];if(!temAlgo())return[S.tut<3?'Peça os ingredientes na caixinha':'Sem ingredientes: faça um pedido',null];return['Acabou '+'oaoaoooao'[f[0]]+' '+INGR[f[0]].n.toLowerCase()+': faça um pedido',null]}
/* ====================================================================
   VERSÃO 3: dia de trabalho, equipe com nome, nível e salário, contas e escritório
   S = a loja (dinheiro, equipe, contas). JOGS = quem está jogando (posição, mãos, melhorias dele).
   ==================================================================== */
/* ---------- dinheiro: tudo que entra e sai passa por aqui e cai no caderno do dia ----------
   v vendas, g gorjetas, i ingredientes, s salários, c contas, m multas, x compras e melhorias, e prêmios e extras */
const FINK=['v','g','i','s','c','m','x','e','f','r','k'],fin0=()=>Object.fromEntries(FINK.map(k=>[k,0]));
const anota=(k,v)=>{S.fin[k]+=v};
const gasta=(v,k)=>{S.din=cent(S.din-v);anota(k,v)},entra=(v,k)=>{S.din=cent(S.din+v);anota(k,v)};
const saldo=()=>cent(S.din+S.cx);
/* contas saem do bolso e, se faltar, do caixa. Nunca fica negativo */
function gastaT(v,k){v=cent(v);if(saldo()+1e-6<v)return false;const a=Math.min(S.din,v);S.din=cent(S.din-a);S.cx=Math.max(0,cent(S.cx-(v-a)));anota(k,v);pintaNotas();return true}
const lucro=f=>cent(f.v+f.g+f.e-f.i-f.s-f.f-f.r-f.c-f.m-f.k);
/* sorteio guardado no jogo: recarregar a página não muda o resultado */
const sorte=()=>{S.sem=(S.sem*1103515245+12345)%2147483648;return S.sem/2147483648},escolhido=l=>l[Math.floor(sorte()*l.length)];
/* ---------- equipe ---------- */
const FUNC={caixa:{f:'Caixa',s:30,t:130,x:40,p:60,al:12},chap1:{f:'Chapeiro',s:34,t:170,x:60,p:130,al:11},chap2:{f:'Chapeiro',s:34,t:170,x:60,p:130,al:13},atend:{f:'Atendente',s:28,t:160,x:24,p:300,al:13},estq:{f:'Estoquista',s:30,t:180,x:30,p:420,al:12},moto1:{f:'Motoboy',s:30,t:160,x:16,p:0,al:11},moto2:{f:'Motoboy',s:30,t:160,x:16,p:0,al:13},ger:{f:'Gerente',s:50,t:200,x:14,p:0,al:11}};
/* vagas: cada função e os lugares dela na loja */
const VAGA={caixa:{n:'Caixa',d:'Recebe de quem vai embora',l:['caixa']},chap:{n:'Chapeiro',d:'Cozinha mais rápido e serve',l:['chap1','chap2']},atend:{n:'Atendente',d:'Anota, serve e limpa as mesas',l:['atend']},estq:{n:'Estoquista',d:'Busca as caixas; ganhando mais, também pede',l:['estq']},moto:{n:'Motoboy',d:'Leva as entregas',l:['moto1','moto2']},ger:{n:'Gerente',d:'Resolve o dia a dia por você',l:['ger']}};
const NOMES={rogue:['Bia','Rosa','Dora','Lúcia','Carla','Vera','Nina','Tânia','Marta','Cida','Aline','Bruna','Elisa','Joana','Paula','Raquel','Sílvia','Iara'],mage:['Caio','Nando','Beto','Jorge','Léo','Rui','Zeca','Pedro','Igor','Chico','André','Bento','Davi','Edu','Fábio','Hugo','Otto','Tiago']};
const VIS=[['#6b3a22','#f3b189'],['#2b2320','#a86b47'],['#c98a3d','#f3b189'],['#8a4f2a','#d99a6c'],['#1f1a19','#7b4a30'],['#3a2519','#d99a6c'],['#b5532a','#f3b189'],['#1f1a19','#a86b47']];
const FORTE={ra:'Anda rápido',ap:'Aprende rápido',ec:'Pede menos',an:'Bom humor'};
const VELHOS={caixa:['Bia','rogue',0],chap1:['Nando','mage',1],chap2:['Rosa','rogue',2],atend:['Caio','mage',3],estq:['Dora','rogue',4],moto1:['Zeca','mage',5],moto2:['Rui','mage',7],ger:['Vera','rogue',6]};
const HAL=[11,12,13],fichaN=(id,n=1)=>({n,x:0,al:FUNC[id].al,nm:VELHOS[id][0],md:VELHOS[id][1],vi:VELHOS[id][2],sf:1,fo:'an',hu:75,pt:0,fr:0,mt:'',di:0,av:0,cv:0,tb:0,fx:1,fl:0,...fichaT(1,'i')}),ficha=id=>S.eqp[id]||(S.eqp[id]=fichaN(id)),niv=id=>S.eqp[id]?S.eqp[id].n:1,nomeE=id=>ficha(id).nm;
/* força do treino: nível 5 = o antigo treino no máximo */
const nivT=id=>ehDi(id)?1:niv(id),ef=id=>1.25*(nivT(id)-1),salC=(id,e)=>cent(salM(id,e)/30),salario=id=>salC(id,ficha(id)),xpP=id=>FUNC[id].x*[1,2.5,5,9,1e9][niv(id)-1],custoT=id=>[150,300,550,900,0][niv(id)-1];
const time=()=>Object.keys(FUNC).filter(tem),folha=()=>time().reduce((a,id)=>a+salario(id),0);
const ritmo=id=>agil()*(ficha(id).fo==='ra'?1.1:1)*(atrasoS()?.8:1)*(reb(id)?.65:1)*(id!=='ger'&&gerNo()?1.28+.02*nvG():parado>60?.88:1);
/* trabalho feito: conta experiência e pontos para o funcionário do mês */
const ganhaXP=(id,v)=>{if(!EQ[id]||ehDi(id))return;const e=ficha(id);e.x=Math.min(xpP(id),e.x+v*(1+.15*nm('mesa'))*(e.fo==='ap'?1.3:1));e.pt+=v/FUNC[id].x};
const treinavel=id=>!foraH(id)&&!ehDi(id)&&niv(id)<5&&ficha(id).x>=xpP(id);
function treina(id){const p=custoT(id);if(!treinavel(id)||S.din<p)return false;gasta(p,'x');const e=ficha(id);e.n++;e.x=0;e.hu=Math.min(100,e.hu+10);toca('compra');if(EQ[id])brilha(EQ[id].g.position.x,EQ[id].g.position.z,1);gravar();return true}
const naPosto=id=>!!EQ[id]&&!EQ[id].aus;
const vagaLivre=g=>VAGA[g].l.find(id=>!tem(id)),temIng=()=>true,podeVaga=g=>g==='moto'?tem('ent'):g==='ger'?tem('l1')&&S.ges>1:true;
const custoC=()=>TR.admissao.exame+TR.admissao.uniforme+TR.admissao.registro;
/* tom de pele de cada visual, do claro ao escuro */
const TOM=VIS.map(v=>['#f3b189','#d99a6c','#a86b47','#7b4a30'].indexOf(v[1])),outraCara=(a,b)=>a.md!==b.md&&Math.abs(TOM[a.vi]-TOM[b.vi])>1;
/* par = o outro candidato da mesma função */
function candidato(g,usados,par){const so=sorte()<.5?'rogue':'mage',md=par?par.md==='rogue'?'mage':'rogue':so,vs=VIS.map((v,i)=>i).filter(i=>!par||Math.abs(TOM[i]-TOM[par.vi])>1),l=NOMES[md].filter(n=>!usados.includes(n)),nm=escolhido(l.length?l:NOMES[md]),fo=escolhido(Object.keys(FORTE));usados.push(nm);return{n:sorte()<.3?2:1,nm,md,vi:escolhido(vs),fo,sf:fo==='ec'?1:cent(1.02+sorte()*.1)}}
function novosCand(){const u=time().map(nomeE);for(const g in VAGA){const l=[];for(let i=0;i<2;i++)l.push(candidato(g,u,l[0]));l[0].n=1;S.cand[g]=l}}
/* jogo salvo antes desta regra: troca só quem repete nome ou rosto */
function arrumaCand(){const u=time().map(nomeE);for(const g in VAGA){const l=S.cand[g]||[];l.forEach((c,i)=>{const par=i?l[0]:null;if(u.includes(c.nm)||par&&!outraCara(c,par))l[i]=Object.assign(candidato(g,u,par),{n:c.n});else u.push(c.nm)})}}
function contrata(g,i){const id=vagaLivre(g),c=S.cand[g]&&S.cand[g][i];if(!id||!c||!podeVaga(g))return false;const p=custoC(id,c);if(S.din<p)return false;gasta(p,'x');S.c[id]=true;const irm=VAGA[g].l.find(x=>x!==id&&tem(x)),al=irm&&ficha(irm).al===FUNC[id].al?HAL.find(h=>h!==ficha(irm).al):FUNC[id].al;S.eqp[id]=Object.assign(fichaN(id,c.n),c,{al},fichaT(S.dia,'e'));if(id==='estq'&&nv('auto')){Object.assign(S.eqp[id],{fx:2,fl:1});delete S.u.auto}
 const u=[...time().map(nomeE),...Object.values(S.cand).flatMap(l=>l.map(c=>c.nm))];S.cand[g][i]=candidato(g,u,S.cand[g][1-i]);ergue(id);if(EQ[id]){if(noite())some(EQ[id]);else volta(EQ[id]);if(EQ[id].aus==='fora')EQ[id].depois='casa'}toca('compra');avisa({tp:'equipe',id,t:c.nm+' entrou para a equipe'});if(!S.ges)S.ges=1;gravar();return true}
function demite(id,semPagar){if(!tem(id))return;const p=EQ[id],e=ficha(id);if(id==='estq'&&e.fl)S.u.auto=1;if(S.imp&&S.imp.id===id)S.imp=null;if(p&&p.cad)loja.remove(p.cad);if(!semPagar&&!noite()){const c=custoE(id,e),k=1/diasMes(S.dia);S.ac.s+=c.liq*k;S.ac.n+=c.n*k;S.ac.b+=c.vb*k;S.ac.f+=c.f*k}S.res=Math.max(0,cent(S.res-Math.max(0,e.d3-(e.p13||0))-e.fe));delete S.c[id];delete S.eqp[id];delete EQ[id];if(p){if(p.leva.length)for(const t of p.leva)EST[t].q++;for(const i of p.cx)CHAO.push(i);p.poe([]);p.poeCx([]);if(CHAO.length)pintaChao();if(p.aus==='fora')p.fora();else{p.aus='sai';p.depois='fim';p.ir(rotaSai(p,xFora(longeJ())));SAINDO.push(p)}}if(id==='caixa')mcx.visible=true;avisa({tp:'equipe',id,t:e.nm+' saiu da equipe'});gravar()}
let SAINDO=[];
/* ---------- entrar e sair a pé ---------- */
const ladoFora=()=>Math.abs(camP.x)>7?-Math.sign(camP.x)*14:0;
const xFora=(l)=>{const k=ladoFora();return k?k+rnd(-1,1):(Math.random()<.5?-1:1)*(l?rnd(12.5,14.5):rnd(4,8))};
const longeJ=()=>J.g.position.z>3||innerWidth>innerHeight;
function rotaSai(p,x){const a=p.g.position,r=[];if(dentroA(a.x,a.z))r.push(...PASSA,[5,-.2],[2.25,-.2]);else if(a.z<-2.6)r.push([5,Math.min(a.z,-3.2)],[5,-.2],[2.25,-.2]);else if(a.z<-.1)r.push([5,-.2],[2.25,-.2]);else if(a.x>4.4&&a.z<.5)r.push([5,-.2],[2.25,-.2]);else r.push([a.x<-1.5?-2.7:a.z>7?2.25:1.3,a.z]);const u=r[r.length-1];r.push([u[0],RUA],[x,RUA]);return r}
function rotaEntra(p){if(p.moto)return[[p.casa[0],RUA],p.casa];const [x,z]=p.casa;if(z>7)return[[2.25,RUA],[2.25,z],[x,z]];if(z>-.5)return[[1.3,RUA],[1.3,z],[x,z]];return[[2.25,RUA],[2.25,-.2],[5,-.2],[5,-3.6],[x,z]]}
function some(p){p.aus='fora';p.g.visible=false;p.rota=[]}
function volta(p){p.g.position.set(xFora(longeJ()),0,RUA);p.g.visible=true;p.aus='vem';p.depois='';p.ir(rotaEntra(p))}
const livreP=p=>!p.leva.length&&!p.cx.length&&p.fase==='livre'&&!p.lm&&!(p.sacs&&p.sacs.length);
/* devolve true quando a pessoa não está no posto (o resto da rotina dela não roda) */
function ausente(p,id,dt){if(p.aus==='dodoi'){p.anima('Sit_Chair_Idle');if((p.tD-=dt)<=0)fimAcid(p,id);return true}if(rebelde(p,id,dt))return true;
 if(!p.aus&&p.quer&&livreP(p)){p.aus='sai';p.depois=p.quer;p.quer='';p.alvo=-1;p.ir(rotaSai(p,xFora(longeJ())))}
 if(!p.aus)return false;
 if(p.aus==='sai'||p.aus==='vem'){p.vel=3.9;const ch=p.anda(dt);p.anima('Walking_A',1.5);if(ch){if(p.aus==='sai')some(p);else{p.aus='';p.fase='livre'}}}
 else if(p.aus==='fora'&&p.depois==='almoco'&&S.hd>=(ficha(id).al-7)*HS)volta(p);else if(p.aus==='fora'&&p.depois==='atraso'&&S.hd>=HS*.87)volta(p);
 return true}
/* ---------- o dia: 8h às 18h, 30 segundos cada hora ---------- */
const DIA=RG.tempo.segundosDoDia,HS=DIA/10,ULT=DIA*.07,gest=()=>S.ges>0,noite=()=>gest()&&S.fase==='noite',entraCli=()=>!gest()||(S.fase==='dia'&&S.hd<DIA-ULT);
let tFim=0,tLimpou=0;
const CONTA={l:{n:'Luz',a:'a luz',i:'<path d="M13 2.8L5.5 13.5h5.2L10 21.2l8-11.4h-5.4z"/>'},a:{n:'Água',a:'a água',i:'<path d="M12 3.2c3.6 4.3 6 7.4 6 10.6a6 6 0 01-12 0c0-3.2 2.4-6.3 6-10.6z"/>'},g:{n:'Gás',a:'o gás',i:'<path d="M12 3c1 3.5 5.5 5.3 5.5 10.5a5.5 5.5 0 01-11 0c0-2.2 1-3.7 2.2-5 .3 1.7 1 2.5 1.8 2.8-.2-2.8 0-5.8 1.5-8.3z"/>'},r:{n:'Aluguel',a:'o aluguel',i:'<path d="M3.5 11.5L12 4l8.5 7.5M6 10v10h12V10M10 20v-5.5h4V20"/>'},s:{n:'Salários',a:'os salários',i:'<circle cx="9" cy="8" r="3.5"/><path d="M2.8 20c.3-4 2.7-6 6.2-6s5.9 2 6.2 6M16 5a3.5 3.5 0 010 6.5M18 14.5c2 .8 3 2.7 3.2 5.5"/>'},b:{n:'Vales da equipe',a:'os vales',i:'<path d="M4 7h16v3.2a1.9 1.9 0 000 3.6V17H4v-3.2a1.9 1.9 0 000-3.6zM14 7v10"/>'},f:{n:'FGTS',a:'o FGTS',i:'<path d="M4 10l8-6 8 6M5.5 10v8M10 10v8M14 10v8M18.5 10v8M3.5 20.5h17"/>'},n:{n:'INSS',a:'o INSS',i:'<path d="M12 3l7.5 3v5.5c0 4.6-3 7.8-7.5 9.5-4.500-1.700-7.500-4.900-7.500-9.500V6z"/>'},d:{n:'Simples (imposto)',a:'o imposto',i:'<path d="M6 3h9l4 4v14H6zM9.500 12h6M9.500 16h6"/>'},k:{n:'Contador',a:'o contador',i:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 7.500h7M8.500 12h.8M12 12h.8M15.300 12h.8M8.500 16h.8M12 16h.8M15.300 16h.8"/>'},t:{n:'13º salário',a:'o 13º',i:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16M12 9C9 9 7 7.500 8 5.500S11.500 6 12 9c.5-3 3-5.500 4-3.500S15 9 12 9z"/>'}};
const descA=()=>1-.05*nm('arq');
/* o que cada conta mede enquanto a loja funciona */
/* ---------- luz: consumo de cada aparelho que a loja tem ---------- */
const temAp={geladeira:()=>1,chapa:()=>1,coifa:()=>1+(tem('l1')?1:0),refri:()=>tem('beb')?1:0,luz:()=>1,vent:()=>1,pc:()=>1,balcao:()=>tem('l2')?1:0,fornop:()=>tem('piz')?1:0,fornoe:()=>tem('esf')?1:0,freezer:()=>tem('sor')?1:0,placa:()=>(tem('letra')?1:0)+(nl('fac')>1?1:0)};
function mede1(dt){const A=RG.energia.aparelhos,ec=1-.08*nl('equ');for(const k in A){const n=temAp[k]();if(n)S.kw[k]=(S.kw[k]||0)+n*A[k].kw*A[k].h/7*(A[k].f||1)*dt/DIA*(/^(geladeira|chapa|refri|balcao|coifa|fornop|fornoe|freezer)$/.test(k)?ec:1)}S.med.a+=RG.agua.base/7*dt/DIA}
const kwT=k=>Object.values(k).reduce((a,b)=>a+b,0),maisG=k=>Object.keys(k).sort((a,b)=>k[b]-k[a])[0];
const aluguelM=()=>RG.aluguel.tam[['piz','esf','sor'].some(tem)?2:tem('l2')||tem('fora')?1:0].mes;
const valorC=k=>(k==='l'?kwT(S.kw)*RG.energia.tarifa.v:k==='a'?S.med.a*RG.agua.m3:S.med.g*RG.gas.kg)*descA();
function poeConta(k,v,d){const c=S.contas.find(c=>c.k===k&&c.d===d);if(c){c.v=cent(c.v+v);c.n=1}else S.contas.push({k,v:cent(v),m:0,d,n:1});if(k==='l'){const q=c||S.contas[S.contas.length-1];q.kw=q.kw||{};for(const a in S.kw)q.kw[a]=Math.round(((q.kw[a]||0)+S.kw[a])*10)/10;S.kw={}}}
const totC=c=>cent(c.v+c.m),devida=c=>c.d<S.dia||(c.d===S.dia&&S.fase==='noite');
function pagaC(c,min=0){const p=cent(Math.min(pote(c),c.v)),r=cent(totC(c)-p),k=CAT[c.k];if(saldo()-min+1e-6<r){if(c.k!=='s')return false;const v=Math.max(0,Math.floor(saldo()-min));if(v+p<1)return false;tiraP(c,p);if(v)gastaT(v,k);c.v=cent(c.v-p-v);return true}tiraP(c,p);if(c.v-p>0)gastaT(c.v-p,k);if(c.m)gastaT(c.m,'m');S.contas=S.contas.filter(x=>x!==c);return true}
/* o contador paga no dia do vencimento */
const guardT=()=>cent(guardado()+S.res);
function contador(){if(!nv('cont'))return;const pg=[],s0=saldo(),g0=guardT();for(const c of S.contas.filter(c=>c.d<=S.dia).sort((a,b)=>(b.k==='s')-(a.k==='s')||a.d-b.d))if(pagaC(c,atrasoS()?custoF():0)&&!S.contas.includes(c))pg.push(c.k);
 if(!pg.length)return;const sal=pg.includes('s'),ou=pg.filter(k=>k!=='s'&&!(sal&&k==='b')),q=sal?(ou.length?'os salários e as contas':'os salários'):ou.length===1&&ou[0]==='t'?'o 13º':'as contas',de=[g0-guardT()>.004?'o separado':'',s0-saldo()>.004?'o caixa':''].filter(Boolean).join(' e ');
 avisa({tp:'contador',t:'O contador pagou '+q+(de?' com '+de:'')})}
/* o relógio começa com a primeira contratação ou com o burger; as contas da casa só depois do burger */
function comecaGest(){S.ges=2;S.dia=1;S.hd=0;S.fase='dia';S.fin=fin0();S.s0=saldo();S.med={l:0,a:0,g:0,v:0};novasMetas();aviso('O dia começou','A loja abre às 8h e fecha às 18h. Toda noite a loja separa a parte do dia para salários e contas, que vencem no mês que vem.','',gravar,'Vamos lá')}
function novasMetas(){S.met=[];poeMetas()}
function passoDia(dt){if(S.tut<3)return;if(!gest()&&tem('l1'))S.ges=1;if(S.ges===1&&$('gav').hidden&&$('avi').hidden)comecaGest();if(S.ges<2)return;if(S.fase==='noite'&&S.cx>0)recolhe();
 if(S.fase==='dia'){const h0=S.hd;S.hd+=dt;mede1(dt);
  for(const id in EQ){const p=EQ[id],t=(ficha(id).al-8)*HS;if(h0<t&&S.hd>=t&&!p.aus){p.quer='almoco';avisa({tp:'almoco',id,t:nomeP(id)+' foi almoçar'})}
   if(!p.aus){p.tt=(p.tt||0)+dt;if(id==='caixa'?FILA.length>=3:p.fase!=='livre')p.to=(p.to||0)+dt}}
  S.suj+=((SEATS.filter(s=>s.sujo).length>1?1:0)-S.suj)*dt/60;
  if(S.imp&&S.imp.tp==='c'&&!S.imp.f&&S.hd>=S.imp.h){const i=S.imp.id,p=EQ[i],q=p&&p.g.position;if(p&&!p.aus&&p.fase!=='limpa'&&(!/^moto/.test(i)||p.fase==='livre')&&(i!=='atend'||Math.abs(q.x-1.3)<.3||Math.abs(q.x+2.7)<.3||S.hd>S.imp.h+25)&&(i!=='estq'||q.z>8||Math.abs(q.x-2.25)<.3))acidente(i);else if(S.hd>S.imp.h+70)S.imp=null}
  if(S.hd>=DIA){S.hd=DIA;S.fase='fim';tFim=tLimpou=0;recado('Fechando a loja');toca('ok')}}
 else if(S.fase==='fim'){tFim+=dt;const cli=GENTE.some(c=>c.fase!=='sai')||ENT.length>0||!!AVU;if(cli&&tFim>34){fimCli();fimEnt();tiraAv()}
  if(!cli){if(!tLimpou)tLimpou=tFim;for(const id in EQ){const p=EQ[id];if(!p.aus&&!p.quer&&(id!=='atend'||!SEATS.some(s=>s.sujo)))p.quer='casa';else if(p.aus==='fora')p.depois='casa'}
   if(Object.values(EQ).every(p=>p.aus==='fora')||tFim-tLimpou>18)fechaDia()}}}
function recolhe(){for(const s of SEATS)if(s.gor>0){const g=cent(tem('atend')&&!foraH('atend')?s.gor/2:s.gor);s.gor=0;if(s.din){loja.remove(s.din);s.din=null}conta('gor',g);entra(g,'g')}if(S.cx>0){S.din=cent(S.din+S.cx);S.cx=0;pintaNotas()}}
function fechaDia(){S.fase='noite';recolhe();for(const id in EQ){const p=EQ[id];if(p.leva.length)for(const t of p.leva)EST[t].q++;for(const i of p.cx)CHAO.push(i);if(p.cx.length)pintaChao();p.poe([]);p.poeCx([]);p.fase='livre';p.ent=null;p.lm=null;p.cob='';p.quer='';p.depois='casa';some(p)}zeraMotos();
 S.met.forEach((m,j)=>{if(andaM(m)>=m.n){entra(m.r,'e');S.met[j]=null}});S.met=S.met.filter(Boolean);
 contador();fechaConta();const M=RG.atraso;for(const c of S.contas)if(c.k!=='s'&&c.k!=='t'&&c.d<=S.dia){const F=RG.guias.fgts.atraso,f=c.k==='f';c.m=cent(c.v*((f?mesA(S.dia)===mesA(c.d)?F.mesmoMes:F.depois:M.multa)+(f?F.jurosMes:M.jurosMes)*(S.dia-c.d)/30))}contador();humorDia();
 if(diaM(S.dia)===diasMes(S.dia))doMes();
 S.hist.push(Object.assign({d:S.dia},Object.fromEntries(FINK.map(k=>[k,cent(S.fin[k])]))));S.hist=S.hist.slice(-62);acertaDia();
 JOGS.forEach(j=>{j.joy.x=j.joy.z=0});gravar();abre('fim')}
/* o caderno do dia continua valendo à noite; fecha de vez quando abre o dia seguinte */
/* o que foi pago à noite entra no resumo daquele dia */
function acertaDia(){const u=S.hist[S.hist.length-1];if(u&&u.d===S.dia){for(const k of FINK)u[k]=cent(S.fin[k]);u.b=saldo()}}
function abreDia(){if(S.fase!=='noite')return;limpaRoupa();acertaDia();guardaHist();S.dia++;S.hd=0;S.fase='dia';S.fin=fin0();S.s0=saldo();S.rg=[];let c='';if(diaM(S.dia)===1){viraMes();c=S.contas.length?'chegaram as contas do mês':''}decimo();const hj=S.contas.filter(x=>x.d===S.dia);contador();if(hj.length&&!c)c=nv('cont')&&!hj.some(x=>S.contas.includes(x))?'':'hoje vence '+CONTA[hj[0].k].a;for(const id of time()){const e=ficha(id),d=e.di===S.dia-1&&e.di>0;if(e.fr<S.dia)e.mt='';if(d&&EQ[id]){vesteP(EQ[id],id);if(EQ[id].pn)EQ[id].pn.visible=false}}sorteiaDia();if(S.dia%2)novosCand();novasMetas();tRush=0;esperaR=rnd(DIA*.66,DIA*.74);tCheg=2.5;
 Object.keys(EQ).forEach(id=>{const p=EQ[id];if(foraH(id)){some(p);p.depois='falta'}else if(reb(id)){some(p);p.depois='atraso'}else volta(p)});if(gerCuida())gerAlmoco();avisa({tp:c?'conta':'dia',t:dtS(S.dia)+(c?': '+c:'')});toca('compra');gravar();hud(true);avisaDia()}
/* ao recarregar no meio do dia, cada um volta para onde estaria */
function poeEquipe(){if(S.ges<2)return;for(const id in EQ){const p=EQ[id],a=(ficha(id).al-8)*HS;if(S.fase==='noite'){p.depois='casa';some(p)}else if(foraH(id)){p.depois='falta';some(p)}else if(S.fase==='dia'&&S.hd>=a&&S.hd<a+HS){p.depois='almoco';some(p)}}}
/* ---------- funcionário do mês: a cada 7 dias ---------- */
const MOTIVO={caixa:'atendeu a fila com agilidade',chap1:'não deixou faltar lanche',chap2:'não deixou faltar lanche',atend:'deixou as mesas limpas',estq:'manteve o estoque cheio',moto1:'entregou tudo no prazo',moto2:'entregou tudo no prazo',ger:'resolveu os problemas do dia'};let quaG=null;
function doMes(){const l=time().map(id=>[id,ficha(id).pt*(.6+ficha(id).hu/125)]).sort((a,b)=>b[1]-a[1]);for(const [id] of l)ficha(id).pt=0;if(!l.length||l[0][1]<=0)return;const e=ficha(l[0][0]);S.mes={nm:e.nm,md:e.md,vi:e.vi,id:l[0][0]};e.hu=Math.min(100,e.hu+12);pintaQuadro()}
function pintaQuadro(){descarta(quaG);quaG=null;if(!temEsc())return;const c=canv(256,320,(g,w,h)=>{g.fillStyle='#fff6e8';g.fillRect(0,0,w,h);g.fillStyle='#ff7a2f';g.fillRect(0,0,w,66);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 27px '+FONTE;g.fillText('FUNCIONÁRIO',w/2,22);g.fillText('DO MÊS',w/2,49);g.fillStyle='#ffe1a8';rr(g,38,80,180,176,22);g.fill();
  if(S.mes){g.save();rr(g,38,80,180,176,22);g.clip();g.drawImage(fotoP(S.mes.id,S.mes),40,78,176,176);g.restore();g.fillStyle='#33211a';g.font='800 44px '+FONTE;g.fillText(S.mes.nm,w/2,290)}else{g.fillStyle='#f3b94a';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?26:60;g.lineTo(w/2+Math.cos(a)*r,170+Math.sin(a)*r)}g.fill();g.fillStyle='#9b8b7e';g.font='800 30px '+FONTE;g.fillText('Quem será?',w/2,290)}});
 const M=mont();M.geo(cub(1.12,1.36,.1,.04),'#8a5a33',-1.44,3.22,-7.93).mais(chapa(.96,1.2,matT(c),-1.44,3.22,-7.87,0));quaG=M.fim();loja.add(quaG)}
/* parado na frente do quadro: conta o motivo em uma linha */
function vePlaca(j,dt){const p=j.p.g.position;if(!S.mes||j.p.mov||j.p.leva.length||!perto(p,-1.44,-5.2,.9)){j.tPar=Math.min(0,j.tPar);if(j.tPar<0)j.tPar+=dt;return}j.tPar+=dt;if(j.tPar>1.2){j.tPar=-40;recado(S.mes.nm+' '+MOTIVO[S.mes.id])}}
/* ---------- luz do dia ---------- */
const CEU=['#8ccfb6','#efb98c','#34566a'].map(c=>hx(c)),SOLC=['#fff1d6','#ffbf86','#a9bfff'].map(c=>hx(c)),corT=new T.Color();let kTar=0,kNoi=0,luzT=-1,matCeu=null;
function luz(dt){const t=gest()?cl((S.hd-DIA*.683)/(DIA*.267),0,1):0,n=noite()?1:0,k=1-Math.exp(-dt*1.6);kTar+=(t-kTar)*k;kNoi+=(n-kNoi)*k;const q=kTar*10+kNoi*100;if(Math.abs(q-luzT)<.002)return;luzT=q;
 const mix=(a,o)=>o.copy(a[0]).lerp(a[1],kTar).lerp(a[2],kNoi);mix(CEU,corT);if(matCeu)matCeu.color.copy(corT);C.background.copy(corT).convertLinearToSRGB();mix(SOLC,sol.color);sol.intensity=(.55-.05*kTar-.2*kNoi)*LZ;hemi.intensity=(.55-.03*kTar-.1*kNoi)*LZ}
/* ---------- quadrados de ação: parou em cima, enche e faz ---------- */
let POSTOS=[];
function pintaQ(g,n,v,f,ok){const w=256;g.clearRect(0,0,w,w);g.save();rr(g,12,12,232,232,44);g.fillStyle='rgba(38,26,20,.8)';g.fill();g.clip();g.fillStyle='#1f9d57';g.fillRect(0,w-w*f,w,w*f);g.restore();rr(g,12,12,232,232,44);g.lineWidth=11;g.strokeStyle=ok?'#ffc53d':'#b8aa98';g.setLineDash([30,16]);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';const L=n.split('|');L.forEach((t,i)=>{let s=L.length>1?42:54;do g.font='800 '+s+'px '+FONTE;while(g.measureText(t).width>206&&--s>20);g.fillText(t,128,(L.length>1?72:98)+i*44)});let s=50;do g.font='800 '+s+'px '+FONTE;while(g.measureText(v).width>204&&--s>24);{const l=Math.min(216,g.measureText(v).width+30),y=L.length>1?180:164;g.fillStyle=ok?'#ffdf80':'#b9ab9a';rr(g,128-l/2,y-30,l,60,16);g.fill();g.fillStyle='#33211a';g.fillText(v,128,y+3)}}
class Posto{constructor(o,pai){Object.assign(this,{s:1.5,T:.9,f:0,rep:false},o);if(this.nome){this.cv=canv(256,256,()=>{});this.tx=texC(this.cv);this.m=new T.Mesh(new T.PlaneGeometry(this.s,this.s).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:this.tx,transparent:true,depthWrite:false}));this.m.geometry.userData.meu=1;this.m.material.userData.meu=1;this.m.position.set(this.x,.05,this.z);this.m.renderOrder=1;pai.add(this.m);this.k='';this.pinta()}POSTOS.push(this)}
 pinta(){if(!this.nome)return;const n=this.nome(),v=this.pr(),ok=this.pode(),k=n+v+ok+this.f.toFixed(2);if(k===this.k)return;this.k=k;pintaQ(this.cv.getContext('2d'),n,v,this.f,ok);this.tx.needsUpdate=true}}
function tiraPostos(g){POSTOS=POSTOS.filter(q=>{if(q.g!==g)return true;if(q.m)descarta(q.m);return false});for(const j of JOGS)j.po=null}
function passoPosto(j,dt){const p=j.p.g.position;let d=null;for(const q of POSTOS)if(Math.abs(p.x-q.x)<q.s/2+.1&&Math.abs(p.z-q.z)<q.s/2+.1)d=q;if(d!==j.po){if(j.po&&j.po.f){j.po.f=0;j.po.pinta()}j.po=d;j.tPo=0;j.fPo=false}
 if(!d||j.p.mov||j.fPo)return;if(!d.pode()){j.fPo=true;if(d.falta)recado(d.falta());return}j.tPo+=dt;d.f=cl(j.tPo/d.T,0,1);if(d.f<1){if((j.tTx-=dt)<=0){j.tTx=.07;d.pinta();if(d.nome)toca('pega')}return}d.f=0;j.tPo=0;j.fPo=!d.rep;d.faz(j);d.pinta()}
let tPosto=0;function pintaPostos(dt){if((tPosto-=dt)>0)return;tPosto=.4;for(const q of POSTOS)if(!q.f)q.pinta()}
/* ---------- escritório ---------- */
const ESC={x0:-12.4,x1:-6.5,z0:-8,z1:-1},PORTA=[-4.05,-2.65],PC=[-9.5,-4.95],temEsc=()=>tem('m1')||S.ges>0;
const MOB={mesa:{n:'Mesa',s:['Mesa simples','Mesa|grande','Mesa|escura','Mesa|de chefe'],e:'Equipe aprende mais',p:380,q:[-7.45,-5.15]},arq:{n:'Arquivo',s:['Caixote','Armário','Estante','Estante|dupla'],e:'Contas 5% menores',p:300,q:[-11.35,-5.15]},sofa:{n:'Descanso',s:['Cadeira','Cadeiras|e tapete','Sofá|e planta','Sala|completa'],e:'Mais prazo nas contas',p:320,q:[-9.6,-2.75]}};
const MMAX=3,nm=k=>S.mob[k]||0,custoM=k=>Math.round(MOB[k].p*Math.pow(2.5,nm(k))*Math.pow(2.3,S.loja-1)/5)*5;
const ESCC={'2,1':['#d58a4a','#a8622c'],'4,1':['#fff5e4','#efdcc0']};let escM=null,CONT=null,matLv=null,marcaE=null;
function tela3(M,x,y,z,s=1,ry=0){M.geo(cub(.34*s,.05,.26*s,.02),'#33383f',x,y+.03,z).geo(cub(.07*s,.2*s,.07*s,.02),'#33383f',x,y+.13*s,z).geo(cub(.92*s,.58*s,.07,.03),'#33383f',x,y+.5*s,z,0,ry).geo(cub(.82*s,.48*s,.02,.004),'#bfe9f5',x,y+.5*s,z+.035,0,ry,0,1,matL);[.16,.26,.2,.34].forEach((h,i)=>M.geo(cub(.1*s,h*s,.012,.003),i===3?'#ff7a2f':'#3f86c4',x+(-.27+i*.18)*s,y+(.3+h/2)*s,z+.05,0,0,0,1,matL))}
function livros(M,x,y,z,n,s=.8){for(let i=0;i<n;i++)M.kit('spellbook_closed',x+i*.33*s,y+.29*s,z,0,s,matLv)}
function movelE(M,k,n){const x=PC[0],esc=n>=2?tinta(n===2?{'6,3':['#7a4a2c','#4c2c19'],'5,1':['#8d5a37','#5e3b24']}:{'6,3':['#3a3f47','#1c1f24'],'3,0':['#f3d58a','#a87c2c'],'5,1':['#3a3f47','#1c1f24']}):matK;
 if(k==='mesa'){const g=n>=1;M.kit(g?'kitchentable_A_large':'kitchentable_A',x,0,-6.75,0,V(g?1.1:1,.92,.72),esc);tela3(M,x+(n>=2?-.42:0),.92,-6.85,n?1.1:.95);if(n>=2)tela3(M,x+.68,.92,-6.85,.9);M.geo(cub(.6,.03,.2,.01),'#e8e2d6',x,.95,-6.35);M.geo(cub(.34,.05,.44,.01),'#ffffff',x-(g?1.2:.75),.945,-6.55,0,.15);if(n>=1)M.geo(cil(.08,.07,.16,12),'#ff7a2f',x+1.3,1,-6.4);if(n>=3)M.geo(cil(.12,.14,.04,14),'#e2b757',x+1.35,.94,-6.95).geo(cil(.02,.02,.4,8),'#e2b757',x+1.35,1.14,-6.95).geo(cil(.07,.17,.18,16),'#fff0b8',x+1.35,1.4,-6.95,0,0,0,1,matL);M.kit(n>=2?'chair_A':'chair_stool',x+.1,0,-7.6,0,n>=2?.9:1.1,esc)}
 if(k==='arq'){if(!n){M.kit('crate',-11.35,0,-7.2,0,.5);for(let i=0;i<4;i++)M.geo(cub(.5,.04,.62,.01),i%2?'#fff':'#ffe1a8',-11.35+.04*i,.42+i*.04,-7.2,0,.1*i)}
  else{const h=n>=2?2.3:1.15,c=n===3?'#2b2f37':n===2?'#7a4a2c':'#c98a54',t=n===3?'#d9ae55':n===2?'#a86b3c':'#e2b27a',xs=n===3?[-11.75,-10.95]:[-11.45];for(const X of xs){const w=n===3?.8:1.5;M.geo(cub(w,h,.08,.02),c,X,h/2,-7.8);for(const s of[-1,1])M.geo(cub(.09,h,.62,.03),c,X+s*w/2,h/2,-7.55);for(let y=0;y<=h+.01;y+=n>=2?.76:.55)M.geo(cub(w+.08,.07,.66,.02),t,X,Math.max(.05,Math.min(y,h)),-7.55);for(let i=0;i<(n>=2?3:2);i++)livros(M,X-w/2+.22,.1+i*(n>=2?.76:.55),-7.55,n===3?2:4-i%2,.8)}if(n>=2)M.kit('jar_A_medium',-11.6,h+.04,-7.55,0,.55)}}
 if(k==='sofa'){const X=-11.5,Z=-3.3;if(!n)M.kit('chair_A',X,0,Z,Math.PI/2);if(n>=1)M.geo(cub(2.5,.02,2.4,.006),'#b9382f',-10.7,.012,Z).geo(cub(2.2,.02,2.1,.006),'#ffe1a8',-10.7,.018,Z).geo(cub(1.95,.02,1.85,.006),'#d65745',-10.7,.024,Z);if(n===1)M.kit('chair_B',X,0,Z-.5,Math.PI/2).kit('chair_B',X,0,Z+.5,Math.PI/2);
  if(n>=2){const a=n===3?'#2b2f37':'#1f8f73',b=n===3?'#d9ae55':'#35b090';M.geo(cub(.9,.34,2.1,.12),a,X,.3,Z).geo(cub(.3,.8,2.1,.12),a,X-.42,.62,Z);for(const s of[-1,1])M.geo(cub(.9,.5,.28,.11),a,X,.48,Z+s*1.02).geo(cub(.62,.18,.86,.08),b,X+.08,.52,Z+s*.44);M.kit('bush',X-.1,0,Z+1.75,.4,3.6,matC)}if(n===3){M.kit('table_round_A_small',-10.3,0,Z,0,V(.5,.45,.5),esc);M.geo(cil(.24,.28,.07,18),'#4a3a30',X-.2,.035,Z-1.55).geo(cil(.03,.03,1.6,8),'#4a3a30',X-.2,.8,Z-1.55).geo(cil(.16,.3,.38,18),'#ffe3a3',X-.2,1.75,Z-1.55,0,0,0,1,matL)}}}
function refazMob(anim){const v=escM,M=mont();for(const k in MOB)movelE(M,k,nm(k));if(nv('cont'))M.kit('kitchentable_A',-7.5,0,-6.95,0,V(.62,.85,.5)).geo(cub(.3,.18,.24,.04),'#33383f',-7.5,.95,-6.9).geo(cub(.34,.05,.44,.01),'#fff',-7.85,.88,-6.9);
 const g=M.fim();loja.add(g);escM=g;if(anim){g.scale.y=.02;CRESCE.push({g,v,t:0,e:'y'})}else descarta(v);if(nv('cont')&&!CONT)CONT=vesteP(new Pessoa('mage',{},-7.5,-7.55),'cont');R.shadowMap.needsUpdate=true}
function montaEsc(anim){const E=ESC,M=mont(),m=tinta(ESCC),cx=(E.x0+E.x1)/2,w=E.x1-E.x0,pr=E.z1-E.z0;
 M.mais(chapa(w,pr,matT(canv(512,512,g=>dEsp(['#b98a58','#c69765','#ac7d4c','#bf9060'],'#7d5733')(g,512)),w/3,pr/3),cx,0,(E.z0+E.z1)/2));
 M.kit('wall_window_closed',-10.4,0,-8.25,0,1,m).kit('wall_half',-8.42,0,-8.25,0,V(.96,1,1),m);M.kit('wall',E.x0-.25,0,-6,Math.PI/2,V(1,.3,1),m).kit('wall',E.x0-.25,0,-2.6,Math.PI/2,V(.85,.3,1),m).kit('wall',cx-1.45,0,E.z1+.2,Math.PI,V(.75,.3,1),m).kit('wall',cx+1.45,0,E.z1+.2,Math.PI,V(.75,.3,1),m);
 const f='#a86b3c';M.geo(cub(w+.6,.14,.62,.04),f,cx-.1,4.04,-8.25).geo(cub(.62,.1,pr+.5,.04),f,E.x0-.25,1.22,(E.z0+E.z1)/2).geo(cub(w+.5,.1,.62,.04),f,cx-.2,1.22,E.z1+.2);
 for(const z of PORTA)M.geo(cub(.62,1.5,.16,.04),f,-6.25,.75,z);M.geo(cub(1.1,.02,1,.006),'#d65745',-6.25,.015,(PORTA[0]+PORTA[1])/2);
 const g=M.fim();loja.add(g);if(anim){g.scale.y=.02;CRESCE.push({g,v:null,t:0,e:'y'})}marcaE=marcaR(PC[0],PC[1],1.4);marcaE.visible=true;escM=null;refazMob();
 tiraPostos('esc');new Posto({g:'esc',x:PC[0],z:PC[1],s:1.3,T:.12,pode:()=>true,faz:()=>{S.vis=1;abre('esc')}});
 for(const k in MOB)new Posto({g:'esc',x:MOB[k].q[0],z:MOB[k].q[1],s:1.35,nome:()=>nm(k)>=MMAX?MOB[k].n:MOB[k].s[nm(k)+1],pr:()=>nm(k)>=MMAX?'Máximo':R$(custoM(k)),pode:()=>nm(k)<MMAX&&S.din>=custoM(k),falta:()=>nm(k)>=MMAX?MOB[k].s[MMAX].replace('|',' '):MOB[k].e+': faltam '+R$(Math.ceil(custoM(k)-S.din)),faz:()=>{gasta(custoM(k),'x');S.mob[k]=nm(k)+1;toca('compra');refazMob(true);brilha(MOB[k].q[0],MOB[k].q[1]-1);recado(MOB[k].e);gravar()}},loja)}
function brilha(x,z,r=2.2){for(let i=0;i<10;i++)BRI.push({p:V(x+rnd(-r,r)*.6,rnd(.5,1.5),z+rnd(-.8,.8)),t:-i*.035})}
/* ---------- nome em cima de quem está perto ---------- */
const PLN={};function placaN(t,H2=2){const ch=t+H2;if(PLN[ch])return PLN[ch];const g0=canv(8,8,()=>{}).getContext('2d');g0.font='800 44px '+FONTE;const fx=H2<2?50:0,l=Math.ceil(g0.measureText(t).width)+34+fx,c=canv(l,62,(g,w,h)=>{g.font='800 44px '+FONTE;g.fillStyle='rgba(27,20,16,.8)';rr(g,1,1,w-2,h-2,24);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2+fx/2,h/2+3);if(fx){g.translate(8,7);g.scale(2,2);g.fillStyle=HUC[H2];g.beginPath();g.arc(12,12,10.5,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2.2;g.lineCap='round';g.stroke(new Path2D('M9 9v.8M15 9v.8'+BOCA[H2]))}});return PLN[ch]={m:new T.SpriteMaterial({map:texC(c),depthTest:false,transparent:true}),l:l/62}}
/* retângulo da seta na tela */
function caixaSeta(tf){if(!seta||!seta.visible)return null;seta.updateMatrixWorld();const P=[];let k=0;for(const y of[-.42,longe?1.68:1.13]){v2.set(0,y,0).applyMatrix4(seta.matrixWorld);const z=-v3.copy(v2).applyMatrix4(cam.matrixWorldInverse).z;k=Math.max(k,.5*seta.scale.x*tf/z);v2.project(cam);P.push([(v2.x*.5+.5)*innerWidth,(-v2.y*.5+.5)*altT()])}return[Math.min(P[0][0],P[1][0])-k,Math.max(P[0][0],P[1][0])+k,Math.min(P[0][1],P[1][1])-6,Math.max(P[0][1],P[1][1])+6]}
/* nome sempre em cima. Se dois nomes se encostam na tela, fica o de quem está mais perto do dono; o nome do dono se afasta da seta */
function nomes(){const a=J.g.position,l=[],w=innerWidth,h=altT(),px=h/(2*dist*Math.tan(cam.fov*Math.PI/360)),H=cl(17/px,.42,.62);const poe=(p,t,d,hm)=>{if(!p.pn){p.pn=new T.Sprite();p.pn.renderOrder=6;p.pn.center.set(.5,0);p.g.add(p.pn)}p.pn.visible=!!t&&p.g.visible&&!atras(p.g,1.7)&&!atras(p.pn,H);if(p.pn.visible){const q=placaN(t,hm);p.pn.material=q.m;p.pn.scale.set(H*q.l,H,1);p.pn.position.y=p.ch&&p.toq?2.95:2.72;l.push([d,p,H*q.l/2,H])}},tf=h/(2*Math.tan(cam.fov*Math.PI/360)),sr=caixaSeta(tf);
 for(const j of JOGS)poe(j.p,j.p===J?S.mar.dono:'',-1);for(const id in EQ){const p=EQ[id],q=p.g.position,d=(q.x-a.x)**2+(q.z-a.z)**2;poe(p,nomeP(id),d,ehDi(id)?2:hum(ficha(id)))}
 cadaL(L=>{if(L.g&&L.v)for(const p of L.ps)poe(p,a.z<.3?'':p.nmR,40)});
 l.sort((x,y)=>x[0]-y[0]);const f=[];for(const [d,p,m0,k0] of l){v1.copy(p.g.position);v1.y+=p.pn.position.y;const e=tf/-v2.copy(v1).applyMatrix4(cam.matrixWorldInverse).z,m=m0*e,k=k0*e,g=p.pn.oc?9:4;v1.project(cam);let x=(v1.x*.5+.5)*w;const y=(-v1.y*.5+.5)*h,naS=sr&&x+m>sr[0]-g&&x-m<sr[1]+g&&y>sr[2]&&y-k<sr[3];
  if(d<0){const a=!naS?0:x<(sr[0]+sr[1])/2?sr[0]-4-x-m:sr[1]+4-x+m,z=p.pn.dx||0;p.pn.dx=z+(a-z)*.25;x+=p.pn.dx;p.pn.center.x=.5-p.pn.dx/(2*m)}p.pn.oc=d>=0&&(naS||x-m<3||x+m>w-3)||f.some(q=>Math.abs(q[0]-x)<q[2]+m+g&&y-k<q[1]+g&&q[1]-q[3]<y+g);if(p.pn.oc)p.pn.visible=false;else f.push([x,y,m,k])}}
/* ---------- janelas: escritório e fechamento ---------- */
let abaE=0,certeza='';const ABE=['Empregos','Equipe','Contas','Marca','Relatório'],svg=d=>'<svg viewBox="0 0 24 24">'+d+'</svg>',cifra=(v,k)=>el('b',(v<0?'neg':v>0?'pos':'zer')+(k?' '+k:''),(v<0?'-':'')+R$c(Math.abs(v)));
const FEO={};function fotoP(id,e){const k=[id.slice(0,4),e.md,e.vi,S.uni].join();if(FEO[k])return FEO[k];const p=vesteP(new Pessoa(e.md,{},0,0),id,S.uni,e);C.remove(p.g);p.sb.visible=false;p.g.rotation.y=.3;p.mx.setTime(.4);const c=fotoO(p.g,144,144,[0,1.95,5.4],[0,1.56,0],20);p.fora();return FEO[k]=c}
const quando=d=>d<S.dia?'Atrasada':d===S.dia?(S.fase==='noite'?'Venceu hoje':'Vence hoje'):d===S.dia+1?'Vence amanhã':'Vence '+dtC(d);
const quadroL=l=>{const r=el('div','qd');for(const [a,b] of l){const e=el('div');e.append(el('span','',a),typeof b==='string'?el('b','',b):b);r.append(e)}return r};
let pgT='';
let verLuz=false;function janContas(L){for(const c of S.contas)c.n=0;if(S.ges>1){const d=el('div','qd sep'),x=el('div');x.append(el('span','','Separado'),el('b','',R$(guardado())));d.append(x);if(pgT)d.append(el('p','pgt',pgT));L.append(d);pgT=''}const l=S.contas.slice().sort((a,b)=>(b.k==='s')-(a.k==='s')||a.d-b.d);l.forEach(c=>{const d=el('div','it ct'),i=el('span','ci'),t=el('div'),b=el('button','cp d2');{const pt=c.k==='s'&&saldo()<faltaC(c)&&saldo()+pote(c)>=1;b.append(el('span','',pt?'Pagar parte':'Pagar'),el('span','',R$c(pt?Math.floor(saldo()+Math.min(pote(c),c.v)):totC(c))))}i.innerHTML=svg(CONTA[c.k].i);t.append(el('b','',CONTA[c.k].n),el('small',devida(c)?'ru':'',c.k==='s'&&devida(c)?'Atrasados':c.m?'Multa '+R$c(c.m):quando(c.d)));b.disabled=c.k==='s'?saldo()+pote(c)<1:saldo()+1e-6<faltaC(c);{const y=faltaC(c)-saldo();if(y>.004){t.append(el('small','ru','Faltam '+R$c(cent(y))));if(c.k==='s')b.classList.add('rv')}}b.onclick=()=>{const a=saldo();if(pagaC(c)){const y=cent(a-saldo());pgT='Pago com o separado'+(y>0?' + '+R$c(y)+' do caixa':'');toca('compra');gravar();gaveta();hud();$('lis').scrollTop=0}};d.append(i,t,b);L.append(d);if(c.kw&&kwT(c.kw)>0){const v=el('button','li luz',verLuz?'Fechar os detalhes':'Gastou mais: '+RG.energia.aparelhos[maisG(c.kw)].n.toLowerCase()+'. Ver tudo');v.onclick=()=>{verLuz=!verLuz;gaveta()};L.append(v);if(verLuz)L.append(quadroL(Object.keys(c.kw).sort((a,b)=>c.kw[b]-c.kw[a]).map(k=>[RG.energia.aparelhos[k].n,Math.round(c.kw[k])+' kWh · '+R$(c.kw[k]*RG.energia.tarifa.v)]).concat([['Tarifa por kWh',R$c(RG.energia.tarifa.v)]])))}});
 if(!l.length)L.append(el('p','vz',S.ges>1?'Nada para pagar agora':'As contas começam com a primeira contratação ou com o Burger.'));if(S.ges<2)return;
 const pr=salarioD(S.dia-diaM(S.dia)+1+diasMes(S.dia)),ap=!S.ud||diaM(S.dia)===1&&S.fase!=='noite'?'cerca de ':'',q=[['Salários, por dia',ap+R$(ap?eqDia():S.ud.e)],['Casa e imposto, por dia',ap+R$(ap?casaDia():S.ud.c)]];if(time().length)q.push(['Próximo salário',dtS(pr)]);if(faltaG()>=1)q.push(['Falta separar',el('b','neg',R$(Math.ceil(faltaG())))]);if(S.res>=1)q.push(['Reserva de 13º e férias',R$(S.res)]);
 const b=el('button','ig'+(S.prl?'':' on'));b.innerHTML=svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/>'+(S.prl?'':'<path d="M7.5 12.5l3 3 6-6.5"/>'));b.append(el('span','','Separar toda noite'));b.setAttribute('aria-pressed',!S.prl);b.onclick=()=>{S.prl=S.prl?0:1;toca('ok');gravar();gaveta();hud()};L.append(quadroL(q),b,el('p','nt','Valores de '+RG.conferido+'. Na vida real, confirme com o contador.'))}
function janVagas(L){arrumaCand();const ab=Object.keys(VAGA).filter(g=>vagaLivre(g)&&podeVaga(g));if(!ab.length)L.append(el('p','vz','Nenhuma vaga aberta'));else L.append(el('p','nt',R$(custoC())+' é exame e uniforme. O salário sai no 1º dia útil do mês.'));for(const g of ab){const v=VAGA[g],id=vagaLivre(g),h=el('div','vg');h.append(el('b','',v.n),el('small','',v.d));L.append(h);if(g==='ger')for(const x of podeProm()){const e=ficha(x),d=el('div','it am eqp'),t=el('div'),b=el('button','cp','Promover'),n2={n:e.n-2,sf:sfG(x)};t.append((()=>{const q=el('b','',e.nm+' ');q.append(el('small','',FUNC[x].f));return q})(),el('small','','Já é da equipe'),el('small','',R$(salM('ger',n2))+'/mês'));b.setAttribute('aria-label','Promover '+e.nm+' a gerente');b.onclick=()=>{if(promove(x)){gaveta();hud()}};d.append(copiaC(fotoP(x,e),'fo'),t,b);L.append(d)}
  (S.cand[g]||[]).forEach((c,i)=>{const d=el('div','it am eqp'),t=el('div'),p=custoC(id,c),b=el('button','cp d2');b.append(el('span','','Contratar'),el('span','',R$(p)));const hn=el('b','',c.nm+' ');hn.append(el('small','','Nível '+c.n));t.append(hn,el('small','',FORTE[c.fo]),el('small','',R$(salM(id,c))+'/mês'));b.disabled=S.din<p;b.setAttribute('aria-label','Contratar '+c.nm+' por '+R$(p));b.onclick=()=>{if(contrata(g,i)){gaveta();hud();marca()}};d.append(copiaC(fotoP(id,c),'fo'),t,b,el('small','ef pg',sePaga(id,c)));L.append(d)})}}
function janEquipe(L,al){for(const id of time()){const e=ficha(id),mx=e.n>=5,ok=treinavel(id),d=el('div','it am eqp'),t=el('div'),b=el('button','cp d2'),br=el('div','br xp'),f=el('i');br.setAttribute('role','img');br.setAttribute('aria-label','Experiência');const fo=foraH(id);if(fo)b.append(el('span','','Diarista'),el('span','',R$(custoD(id))));else if(mx)b.textContent='Máximo';else b.append(el('span','','Treinar'),el('span','',R$(custoT(id))));f.style.width=(mx?100:Math.min(100,e.x/xpP(id)*100))+'%';br.append(f);const h=el('b','',e.nm+' ');h.append(el('small','',FUNC[id].f));t.append(h,el('small',fo||ehDi(id)?'ru':'',fo?(e.mt==='c'?'Volta '+(e.fr===S.dia?'amanhã':dtC(e.fr+1)):MOTF[e.mt]+' hoje'):ehDi(id)?'Diarista hoje':e.mt==='f'&&e.fr>S.dia?'Folga amanhã':R$(salM(id,e))+'/mês'),pontos(e.n,5),br);
  b.disabled=fo?saldo()<custoD(id)||S.fase!=='dia':!ok||S.din<custoT(id);b.setAttribute('aria-label',mx?e.nm+' no nível máximo':'Treinar '+e.nm+', '+R$(custoT(id)));b.onclick=()=>{if(fo?chamaD(id):treina(id)){gaveta();hud();marca()}};d.append(copiaC(fotoP(id,e),'fo'),t,b);
  if(al){const s=el('div','al');s.append(el('span','','Almoço'));HAL.forEach(h=>{const q=el('button',e.al===h?'on':'',h+'h');q.setAttribute('aria-pressed',e.al===h);q.onclick=()=>{e.al=h;toca('ok');gravar();gaveta()};s.append(q)});const x=el('button','fl2');x.innerHTML=carinha(hum(e));x.firstChild.style.color=HUC[hum(e)];x.append(el('span','','Falar'));x.setAttribute('aria-label','Falar com '+e.nm);x.onclick=()=>{alvoC2=id;modo='con';deEsc=true;gaveta();$('lis').scrollTop=0};s.append(x);d.append(s);if(id==='estq')linhaFx(d,e)}L.append(d)}
 if(!time().length)L.append(el('p','vz','Você trabalha sozinho. Para contratar, vá ao computador do escritório.'));}
const linhasD=(f,hj)=>{const p=S.prl?'Pago: ':'Separado: ';return quadroL([['Vendas',f.v],[f.e?'Gorjetas e prêmios':'Gorjetas',cent(f.g+f.e)],['Ingredientes',-f.i],['App, sacola e motoboy',-f.k,1],[p+'salários',-cent(f.s+f.f+f.r),1],[p+'casa e imposto',-f.c,1],['Multas',-f.m,1]].filter(l=>!l[2]||l[1]).map(l=>[l[0],cifra(l[1]||0)]))};
/* ---------- relatório: um gráfico por vez, com o dia escolhido aberto embaixo ---------- */
/* período do resumo, em dias de jogo: no bloco D, com contas por mês, é só trocar aqui */
const PERR={g:14,n:()=>'Em '+MES3[dataD(S.dia).getMonth()]};let graV=0,graD=null;const GRA=[['Lucro',f=>lucro(f)],['Vendas',f=>f.v],['Dinheiro',f=>f.b]];
function grafico(h,fn,sel,toque){const W=340,H=deit()?62:132,n=h.length,vs=h.map(fn),mx=Math.max(1,...vs),mi=Math.min(0,...vs),pb=18,top=16,al=H-pb-top,y=v=>top+(mx-v)/(mx-mi)*al,pa=W/Math.max(n,6),lg=Math.min(24,pa-4),NS='http://www.w3.org/2000/svg',S1=(t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!==undefined)e.textContent=x;return e},g=S1('svg',{viewBox:'0 0 '+W+' '+H,class:'gra',role:'group','aria-label':'Gráfico por dia'});
 g.append(S1('line',{x1:0,x2:W,y1:y(0),y2:y(0),class:'gb'}));h.forEach((f,i)=>{const v=vs[i],x=pa*i+(pa-lg)/2,y0=y(0),y1=y(v),al1=Math.max(2,Math.abs(y1-y0)),r=Math.min(4,al1/2),s=f.d===sel,b=S1('g',{class:'gc'+(v<0?' ng':'')+(s?' on':''),tabindex:0,role:'button','aria-label':dtC(f.d)+': '+R$c(v),'aria-pressed':s});
  b.append(S1('rect',{x:pa*i,y:0,width:pa,height:H,fill:'transparent'}),S1('path',{d:v>=0?`M${x} ${y0}V${y0-al1+r}q0 ${-r} ${r} ${-r}h${lg-2*r}q${r} 0 ${r} ${r}V${y0}z`:`M${x} ${y0}V${y0+al1-r}q0 ${r} ${r} ${r}h${lg-2*r}q${r} 0 ${r} ${-r}V${y0}z`}),S1('text',{x:x+lg/2,y:H-3,class:'gd1'},diaM(f.d)));b.onclick=()=>toque(f.d);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toque(f.d)}};b.append(S1('title',{},dtC(f.d)+': '+R$c(v)));g.append(b)});return g}
function janDias(L){if(S.fase==='noite')acertaDia();const tudo=S.hist;if(!tudo.length){L.append(el('p','vz','O relatório aparece depois do primeiro dia.'));return}
 const [nome,fn]=GRA[graV],h=tudo.filter(f=>graV<2||Number.isFinite(f.b)).slice(-PERR.g),sg=el('div','sg tr');GRA.forEach(([n],i)=>{const b=el('button',graV===i?'on':'',n);b.setAttribute('aria-pressed',graV===i);b.onclick=()=>{graV=i;toca('ok');gaveta()};sg.append(b)});L.append(sg);
 const u=h.find(f=>f.d===graD)||h[h.length-1];if(!u){L.append(el('p','vz','O dinheiro de cada dia aparece a partir de hoje.'));return}const i=h.indexOf(u),a=h[i-1],v=fn(u),c=el('div','gt1'),d=a?cent(v-fn(a)):null;c.append(el('span','',dtS(u.d)),cifra(v,'gd'),el('small',d===null||!d?'':d>0?'pos':'ru',d===null?'':d?R$(Math.abs(d))+(d>0?' a mais':' a menos')+' que em '+dtC(a.d):'igual a '+dtC(a.d)));
 const cx=el('div','gq');cx.append(c,grafico(h,fn,u.d,x=>{graD=x;toca('ok');gaveta()}));L.append(cx,linhasD(u));if(u.x>0)L.lastChild.append((()=>{const e=el('div');e.append(el('span','','Investiu na loja'),el('b','',R$c(u.x)));return e})());
 const s=tudo.filter(f=>mesA(f.d)===mesA(S.dia)),so=k=>cent(s.reduce((x,f)=>x+k(f),0)),j=S.fase==='noite'&&(!S.hl.length||S.hl[S.hl.length-1][0]<S.dia)?tudo[tudo.length-1]:null,H=S.ha;
 if(s.length>1){L.append(el('p','vg2',PERR.n(s.length)),quadroL([['Vendeu',R$(so(f=>f.v))],['Lucrou',cifra(so(lucro))],['Lucro médio por dia',cifra(cent(so(lucro)/s.length))]]))}
 if(H.d>7)L.append(el('p','vg2','Desde que abriu'),quadroL([['Vendeu',R$(H.v+(j?j.v:0))],['Lucrou',cifra(cent(H.l+(j?lucro(j):0)))],['Investiu',R$(H.x+(j?j.x:0))],...(S.ent.n?[['Entregas feitas',String(S.ent.n)]]:[])]))}
function janEsc(L){[janVagas,l=>janEquipe(l,true),janContas,janLoja,janDias][abaE](L)}
function janFim(L){if(S.cx>0)recolhe();const f=Object.fromEntries(FINK.map(k=>[k,cent(S.fin[k])]));const pq=innerWidth<=350||innerHeight<=600;if(S.rg.length&&pq)L.append(linhaG1());L.append(linhasD(f,1));if(S.rg.length&&!pq)L.append(linhasG());const t=el('div','qd dn'),ag=saldo(),lu=lucro(f),ini=cent(ag-lu+f.x),li=(n,v,c)=>{const d=el('div',c||'');d.append(el('span','',n),v);t.append(d)};li('Tinha ontem',el('b','',R$c(Math.abs(S.s0-ini)<.02&&S.s0!==null?S.s0:ini)));li('Lucro do dia',cifra(lu));if(f.x>0)li('Investiu na loja',cifra(-f.x));{const [r,c]=R$c(ag).split(/,(?=\d\d$)/),b=el('b','gd',r);if(c)b.append(el('small','',','+c));li('Tem agora',b,'ag')}if(guardado()>=1)li('Guardado fora do caixa',el('b','',R$(guardado())));const nt=el('div','avf');nt.id='rn';if(atrasoS())nt.append(el('p','nt ru','Salário atrasado. Pague no escritório.'));else if(faltaG()>=1&&!S.prl)nt.append(el('p','nt ru','Faltou separar '+R$(Math.ceil(faltaG()))+' para salários e contas.'));if(extraR>=1)nt.append(el('p','nt','Hoje saíram '+R$(extraR)+' a mais para a reserva de 13º e férias.'));if(diaM(S.dia)===diasMes(S.dia)&&S.mes)nt.append(el('p','nt','Funcionário do mês: '+S.mes.nm));if(nt.children.length)$('fec').before(nt);
 const o=el('div','ro um'),b=el('button','gr','Abrir amanhã');b.onclick=()=>{fecha();abreDia()};o.append(t,b);L.parentElement.append(o);o.id='rp'}
/* ---------- relógio do painel ---------- */
let diaT='';function hudDia(){const g=S.ges>1,b=$('dia');b.hidden=!g;{const a=!noite()||!$('gav').hidden;if($('abr').hidden!==a){$('abr').hidden=a;document.body.classList.toggle('noite',!a)}}if(!g)return;const t=dtS(S.dia)+' · '+(noite()?'fechada':Math.min(18,Math.floor(8+S.hd/HS))+'h');if(t!==diaT)$('diat').textContent=diaT=t;b.classList.toggle('novo',S.contas.some(c=>c.d<=S.dia+1))}
const rebV=()=>{if(gerCuida()&&S.imp&&S.imp.id!=='ger'||!S.imp||S.imp.tp!=='r'||S.imp.f)return null;const p=EQ[S.imp.id];return p&&p.g.visible&&!['fora','sai','vem'].includes(p.aus)?p:null};
let tVisE=0;const guiaEsc=()=>temEsc()&&!S.vis&&S.tut>=3&&tVisE<90;
/* ---------- humor e imprevistos ----------
   No máximo 1 por dia, só depois do 3º dia e com 3 pessoas ou mais; nunca com alguém já fora. O sorteio fica no jogo guardado.
   S.imp: {tp:'a' atestado | 'c' acidente | 'r' chateado, id, h hora, n dias, f já resolvido} */
let SEMIMP=false;const hum=e=>e.hu>=60?2:e.hu>=30?1:0,HUN=['Chateado','Normal','Feliz'],HUC=['#d92c44','#c98a12','#1f9d57'],BOCA=['M8.2 16.2c1.9-2.7 5.7-2.7 7.6 0','M8.5 15.2h7','M8 13.8c1.9 3.1 6.1 3.1 8 0'];
const carinha=h=>svg('<circle cx="12" cy="12" r="9"/><path d="M9 9v.8M15 9v.8'+BOCA[h]+'"/>');
const foraH=id=>{const e=S.eqp[id];return !!e&&e.fr>=S.dia&&!!e.mt&&e.di!==S.dia&&(e.mt!=='f'||e.fr===S.dia)},ehDi=id=>!!S.eqp[id]&&S.eqp[id].di===S.dia&&S.eqp[id].fr>=S.dia,reb=id=>!!S.imp&&S.imp.tp==='r'&&S.imp.id===id&&!S.imp.f;
const nomeP=id=>ehDi(id)?'Diarista':nomeE(id),aparE=id=>{const e=ficha(id);return ehDi(id)?{md:e.md,vi:(e.vi+3)%VIS.length}:e},custoD=id=>Math.round(salario(id)*TR.diarista.x);
const MOTF={a:'Atestado',c:'Em recuperação',f:'De folga'};
const chAcid=()=>.13*(nv('seg')?.15:1)*(1-.13*nl('equ'))*(1-.08*nl('piso'))*(S.suj>.35?1.5:1);
/* humor muda no fim do dia: pagamento em dia sobe; salário atrasado e trabalho demais descem */
function humorDia(){const at=atrasoS();for(const id of time()){const e=ficha(id),p=EQ[id],m=e.fo==='an'?.6:1;e.tb=p&&p.tt>60&&p.to/p.tt>.9?1:0;if(p)p.tt=p.to=0;e.hu=cl(e.hu+(at?-14*m:6)-(e.tb?5*m:0)-2+(tem('ger')&&id!=='ger'?1+nvG():0),0,100);if(e.hu>=40)e.av=0}}
function sorteiaDia(){S.imp=null;const t=time(),a=sorte(),b=sorte(),c=sorte();if(SEMIMP||S.dia<=3||t.length<3||t.some(id=>ficha(id).fr>=S.dia))return;
 const ch=t.filter(id=>ficha(id).hu<30).sort((x,y)=>ficha(x).hu-ficha(y).hu)[0],q=t[Math.floor(b*t.length)],p1=.16,p2=p1+chAcid();
 if(ch&&(a>.4||ficha(ch).hu<18)){S.imp={tp:'r',id:ch,h:0,n:0,f:0};const e=ficha(ch);if(e.hu<18)e.av++}else if(a<p1){S.imp={tp:'a',id:q,h:0,n:1,f:0};ficha(q).fr=S.dia;ficha(q).mt='a'}else if(a<p2)S.imp={tp:'c',id:q,h:DIA*(.15+c*.567),n:c<.5?1:2,f:0};else if(a>.9){const e=ficha(q);e.hu=Math.min(e.hu,e.fo==='an'?34:26);if(e.hu<30)S.imp={tp:'r',id:q,h:0,n:0,f:0}}}
/* perguntar: diarista cobre só hoje, pelo nível 1 */
function chamaD(id,m=1){const v=Math.round(custoD(id)*m);if(id==='ger'||!foraH(id)||S.fase!=='dia'||!gastaT(v,'s'))return false;ficha(id).di=S.dia;vesteP(EQ[id],id);if(EQ[id].pn)EQ[id].pn.visible=false;volta(EQ[id]);toca('compra');if(m<=1&&!gerCuida())avisa({tp:'diarista',id,t:'O diarista está chegando'});gravar();return true}
function perguntaD(id,tit,tx){if(gerCuida()&&id!=='ger')return gerFalta(id);const v=custoD(id),da=saldo()>=v&&id!=='ger';avisa({tp:'falta',id,t:tit,x:tx+(id==='ger'?' Hoje os problemas do dia ficam com você.':''),dec:1,ac:da?[['diarista','Diarista '+R$(v)],['cubro','Eu cubro']]:[['cubro',id==='ger'?'Entendi':'Eu cubro']]})}
const CURAT=()=>MCUR||(MCUR=simb('#3f86c4',g=>{g.save();g.translate(64,64);g.rotate(-.7);g.fillStyle='#fff';rr(g,-40,-15,80,30,15);g.fill();g.fillStyle='#3f86c4';for(const x of[-6,6])for(const y of[-5,5]){g.beginPath();g.arc(x,y,2.5,0,7);g.fill()}g.restore()}));let MCUR=null;
const solta1=p=>{p.ent=null;for(const t of p.leva)EST[t].q++;for(const i of p.cx)CHAO.push(i);if(p.cx.length)pintaChao();p.poe([]);p.poeCx([])};
function acidente(id){const p=EQ[id],e=ficha(id),q=p.g.position;S.imp.f=1;e.fr=S.dia+S.imp.n-1;e.mt='c';e.di=0;solta1(p);p.rota=[];p.fase='livre';p.alvo=-1;p.quer='';p.aus='dodoi';p.tD=4;p.dir=0;p.g.rotation.y=0;p.cad=peca('chair_A',q.x,0,q.z-.45,0,1,loja);p.cur=new T.Sprite(CURAT());p.cur.scale.setScalar(.85);p.cur.center.set(.5,0);p.cur.position.y=3.3;p.cur.renderOrder=7;p.g.add(p.cur);toca('ruim');gravar()}
function fimAcid(p,id){loja.remove(p.cad);p.g.remove(p.cur);p.cad=p.cur=null;const e=ficha(id),n=new Pessoa(e.md,{},p.casa[0],p.casa[1]);SAINDO.push(p);p.aus='sai';p.ir(rotaSai(p,xFora(longeJ())));if(p.pn)p.pn.visible=false;EQ[id]=vesteP(n,id);Object.assign(n,{casa:p.casa,fase:'livre',t:0,quer:'',alvo:-1});some(n);n.depois='falta';perguntaD(id,/^chap/.test(id)?e.nm+' queimou a mão na chapa':/^moto/.test(id)?e.nm+' torceu o pé na calçada':e.nm+' escorregou no chão molhado','Não foi grave. Volta '+(e.fr===S.dia?'amanhã':'no dia\u00a0'+(e.fr+1))+'.'+(S.dk||nv('seg')?'':' O kit de segurança evita isso.'));S.dk=1;gravar()}
/* chamado ao abrir o dia, depois que todos já receberam a ordem de chegar */
function avisaDia(){const i=S.imp;for(const id of time())if(ficha(id).mt==='f'&&ficha(id).fr===S.dia)avisa({tp:'folga',id,t:nomeE(id)+' está de folga hoje'});if(!i)return;const e=ficha(i.id);if(i.tp==='a')perguntaD(i.id,e.nm+' está de atestado','Falta só hoje. O salário é pago.');
 if(i.tp==='r'){if(e.av>2){const n=e.nm;S.imp=null;S.eqp[i.id].hu=0;demite(i.id,true);avisa({tp:'saiu',t:n+' saiu da equipe',x:'Foram dois avisos sem conversa. A vaga está aberta em Empregos.',dec:1,ac:[['ok','Entendi']]})}else if(gerCuida()&&i.id!=='ger');else if(e.av)avisa({tp:'chateado',id:i.id,t:e.nm+' pensa em sair',x:'É o '+e.av+'º aviso. '+motivoH(i.id)+'. Vá até lá e converse.',dec:1,ac:[['conversar','Vou conversar']]});else avisa({tp:'chateado',id:i.id,t:e.nm+' está de cara fechada'})}}
const motivoH=id=>{const e=ficha(id);return atrasoS()?'O salário está atrasado':e.tb?'Está trabalhando demais':e.hu<30?'Teve um dia ruim':hum(e)===2?'Gosta de trabalhar aqui':'Está tudo certo'};
const resolve=id=>{if(reb(id)&&ficha(id).hu>=30){S.imp.f=1;const p=EQ[id];if(p){if(p.aus==='bra')p.aus='';p.tC=0;if(p.bal)p.bal.visible=false}}};
function falaCom(id){const e=ficha(id);if(e.cv===S.dia)return;e.cv=S.dia;e.hu=Math.min(100,e.hu+(e.hu<30?24:8));e.av=0;resolve(id);toca('ok')}
function daFolga(id){const e=ficha(id);if(e.fr>S.dia)return;e.fr=S.dia+1;e.mt='f';e.hu=Math.min(100,e.hu+35);e.av=0;resolve(id);toca('ok')}
function daAumento(id){const e=ficha(id);if(e.sf>=1.8)return;e.sf=cent(Math.min(1.8,Math.max(1,e.sf)*1.15));e.hu=Math.min(100,e.hu+32);e.av=0;resolve(id);toca('compra')}
/* braços cruzados: para um pouco, com carinha, e volta */
function rebelde(p,id,dt){if(p.aus==='bra'){p.olha(0,dt);p.anima('Idle');if((p.tC-=dt)<=0||!reb(id)){p.aus='';p.tC=14;p.bal.visible=false}return true}
 if(!reb(id)||p.aus)return false;p.tC=(p.tC||3)-dt;if(p.tC>0||p.quer||!livreP(p))return false;p.aus='bra';p.tC=8;p.rota=[];if(!p.bal){p.bal=new T.Sprite(BRAVO);p.bal.scale.setScalar(.8);p.bal.center.set(.5,0);p.bal.renderOrder=7;p.g.add(p.bal)}p.bal.position.y=p.toq?3.5:3.25;p.bal.visible=true;return true}
/* o dono chega perto de quem está chateado: abre a conversa */
let alvoC2='';function vaiFalar(j,dt){if(!S.imp||S.imp.tp!=='r'||S.imp.f){j.tFa=0;return}const p=EQ[S.imp.id],a=j.p.g.position;if(!p||!p.g.visible||['fora','sai'].includes(p.aus)||!perto(a,p.g.position.x,p.g.position.z,1.7)){j.tFa=0;j.jaFa=false;return}if(j.p.mov||j.jaFa)return;j.tFa=(j.tFa||0)+dt;if(j.tFa>.45){j.jaFa=true;alvoC2=S.imp.id;abre('con')}}
let verRec='';function janCon(L){const id=alvoC2,e=S.eqp[id];if(!e){L.append(el('p','vz','Essa pessoa não está mais na equipe.'));return}const h=hum(e),t=el('div','it am cn'),d=el('div'),f=el('span','hu');f.innerHTML=carinha(h);f.style.color=HUC[h];d.append(el('b','',e.nm),el('small','',FUNC[id].f+' · desde '+dataG(e.ad)),el('small','',motivoH(id)));t.append(copiaC(fotoP(id,e),'fo'),d,f);L.append(t);
 const op=(n,s,ok,fn,b='Escolher',c='cp')=>{const o=el('div','it'),q=el('div'),k=el('button',c,b);q.append(el('b','',n),el('small','',s));k.disabled=!ok;k.setAttribute('aria-label',n);k.onclick=()=>{fn();gravar();gaveta();hud()};o.append(q,k);L.append(o)},fol=e.fr>S.dia;
 {const b=el('button','li luz',verRec===id?'Fechar o recibo':'Ver o recibo do mês');b.onclick=()=>{verRec=verRec===id?'':id;gaveta()};L.append(b);if(verRec===id){const c=custoE(id,e),l=[['Salário',R$c(c.b)]];if(c.q)l.push(['Quebra de caixa',R$c(c.q)]);l.push(['INSS',cifra(-c.n)],['Vale-transporte',cifra(-c.dv)],['Recebe',R$c(c.liq)],['INSS, FGTS, 13º, férias e vales',R$c(cent(c.tot-c.liq))],['Custa para a loja',R$c(c.tot)]);L.append(quadroL(l))}}
 op(h?'Elogiar':'Conversar',e.cv===S.dia?'Vocês já conversaram hoje':'De graça, uma vez por dia',e.cv!==S.dia,()=>falaCom(id));op('Dar folga amanhã',fol?'Folga marcada':'Falta um dia, com salário',!fol&&!foraH(id),()=>daFolga(id));op('Dar aumento',e.sf>=1.8?'Já ganha o máximo':'De '+R$(salM(id,e))+' para '+R$(salM(id,Object.assign({},e,{sf:Math.min(1.8,Math.max(1,e.sf)*1.15)})))+' por mês',e.sf<1.8,()=>daAumento(id));op('Demitir',noite()?'Abre a vaga':'Os dias trabalhados entram no próximo salário',true,()=>{if(certeza!==id){certeza=id;return}certeza='';demite(id);fecha()},certeza===id?'Certeza?':'Demitir','cp pe')}
/* ---------- clientes diferentes entre si: pele, cabelo, barba, óculos, chapéu, bolsa, estampa e tamanho ---------- */
const CASCA={};function casca(mod){if(CASCA[mod])return CASCA[mod];const raiz=BASE[mod];raiz.updateMatrixWorld(true);let k;raiz.traverse(o=>{if(o.isSkinnedMesh)k=o});const D=k.skeleton.bones[0].matrixWorld.clone().multiply(k.skeleton.boneInverses[0]).multiply(k.bindMatrix),g=new T.BufferGeometry();g.setAttribute('position',k.geometry.attributes.position.clone());g.applyMatrix4(D);const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide})),rc=new T.Raycaster();
 return CASCA[mod]=(a,y)=>{const s=Math.sin(a),c=Math.cos(a);rc.set(V(s*2,y,c*2),V(-s,0,-c));const h=rc.intersectObject(m)[0];return h?2-h.distance:.3}}
const OSC=1.24,OSE=.6; /* altura dos ossos da cabeça e da coluna */
const pontoC=(r,a,y,e,b)=>{const R=r(a,y)+e;return V(Math.sin(a)*R,y-b,Math.cos(a)*R)};
/* faixa de tecido que acompanha o corpo, do ângulo a0 a a1 e da altura y0 a y1 */
function faixa(M,r,c,a0,a1,y0,y1,e,nu=26){const P=[],I=[];for(let j=0;j<2;j++)for(let i=0;i<=nu;i++){const q=pontoC(r,a0+(a1-a0)*i/nu,j?y0:y1,e,OSE);P.push(q.x,q.y,q.z)}for(let i=0;i<nu;i++)I.push(i,i+nu+1,i+1,i+1,i+nu+1,i+nu+2);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();M.geo(g,c)}
const CHC={
 bone:(M,c,d)=>{M.geo(new T.SphereGeometry(.61,22,11,0,7,0,1.5),c,0,.67,0,-.06,0,0,V(1,.78,1.02)).geo(cub(.62,.055,.5,.025),d,0,.72,.72,.16).geo(esf(.05,8),d,0,1.14,-.03)},
 toca:(M,c,d)=>{M.geo(new T.SphereGeometry(.62,22,12,0,7,0,1.5),c,0,.66,-.02,-.1,0,0,V(1,.92,1)).geo(new T.TorusGeometry(.575,.085,8,26),d,0,.72,-.02,Math.PI/2-.1).geo(esf(.13,10),d,0,1.26,-.09)},
 chapeu:(M,c,d)=>{M.geo(torno([[.52,.03],[.71,.01],[.74,.03],[.72,.06],[.53,.12],[.5,.34],[.4,.43],[0,.45]],28),c,0,.72,-.02,-.05).geo(cil(.53,.545,.1,26),d,0,.87,-.02,-.05)},
 faixa:(M,c)=>{M.geo(new T.TorusGeometry(.525,.05,8,28),c,0,.6,-.02,Math.PI/2-.3,0,0,V(1,1,1.7))},
 afro:(M,c)=>{M.geo(esf(.66,18),c,0,.72,-.12,0,0,0,V(1.04,.92,.98))},
 curto:(M,c)=>{M.geo(new T.SphereGeometry(.585,22,12,0,7,0,1.38),c,0,.55,-.035,-.2,0,0,V(1,.98,1.02))},
 coque:(M,c)=>{M.geo(new T.SphereGeometry(.585,22,12,0,7,0,1.38),c,0,.55,-.035,-.2,0,0,V(1,.98,1.02)).geo(esf(.22,12),c,0,1.16,-.22)}};
/* m modelo, p pele, h cabelo, r camisa, c calça, x coisa na cabeça [tipo,cor,cor2], o óculos, e estampa [tipo,cor], b bolsa [tipo,cor], t [largura,altura]. Nenhuma cor de uniforme */
const PEL=['#f6c39c','#e0a575','#c58a5c','#a5673f','#7d4a2c','#5b3420'],CAB=['#1f1a19','#4a2d1c','#8a5030','#c9a15c','#a9a39b','#96432a'],CAM=['#86b9e6','#f0a3b8','#b9a7e6','#9ad4b6','#a9785a','#98a4b0','#8c4058','#5a6a92','#b3b660','#efab8d'],CAL=['#3d4a66','#6b5644','#7d8590','#4a4f45'];
const CLI=[
 ['mage',4,0,0,0,,0,['l',5],,[1,1]],['barbarian',1,1,7,1,['curto',1],1,,,[1.03,1.04]],['rogue',5,0,1,2,['faixa','#9ad4b6'],0,,['bolsa','#8c4058'],[.95,.98]],['knight',2,4,8,1,,1,,,[1,.95]],
 ['barbarian',5,0,3,0,['afro',0],0,['l',7],,[1,1.03]],['mage',0,3,6,3,['toca','#5a6a92','#98a4b0'],0,,,[.97,1.02]],['rogue',3,1,0,1,,1,,['mochila','#a9785a'],[1,1]],['knight',4,0,9,0,['bone','#5a6a92','#86b9e6'],0,,,[1.05,1.02]],
 ['rogue',0,5,3,3,,0,['f',6],,[.94,.95]],['barbarian',3,0,5,0,['curto',0],0,['f',0],['mochila','#5a6a92'],[1.02,1]],['mage',2,2,1,1,['chapeu','#b3b660','#6b5644'],0,,,[1,.98]],['knight',0,3,7,2,,0,['l',1],,[.98,1.05]],
 ['barbarian',0,4,4,2,['chapeu','#98a4b0','#5a6a92'],1,,,[1.06,.97]],['rogue',4,0,8,0,['toca','#efab8d','#8c4058'],0,,,[.97,1]],['mage',5,0,2,3,,1,,['bolsa','#b3b660'],[1,1.02]],['knight',3,1,0,1,['bone','#8c4058','#f0a3b8'],0,['f',9],,[1,1]],
 ['rogue',2,3,6,1,,0,,,[1,1.04]],['barbarian',4,0,9,3,['coque',0],1,,,[.98,1]],['mage',1,1,3,0,['bone','#a9785a','#efab8d'],0,,['mochila','#8c4058'],[.96,.96]],['knight',5,0,5,1,,0,['l',0],,[1.03,1.03]],
 ['mage',3,0,9,2,['faixa','#86b9e6'],0,,,[1,.97]],['rogue',1,2,7,3,['chapeu','#efab8d','#8c4058'],1,,,[1,1]],['barbarian',2,2,0,1,['toca','#8c4058','#efab8d'],0,,,[1.05,1.02]],['knight',1,5,3,0,,0,,['mochila','#98a4b0'],[.97,1]],
 ['rogue',5,0,9,0,['bone','#b9a7e6','#5a6a92'],0,,,[.96,1.02]],['mage',0,4,8,1,,1,['f',4],,[1,.94]],['barbarian',4,1,1,2,['bone','#98a4b0','#5a6a92'],0,['l',2],,[1.02,1]],['knight',2,0,6,3,['toca','#b3b660','#9ad4b6'],0,,,[1,1.05]],
 ['mage',4,0,5,0,['toca','#f0a3b8','#8c4058'],0,,['bolsa','#5a6a92'],[.97,1]],['barbarian',0,5,2,1,['curto',5],0,,,[1.04,1.03]],['rogue',3,0,4,2,,0,['l',3],,[1,.97]],['knight',4,0,1,0,,1,,['mochila','#b3b660'],[1,1]]];
const corC=(v,l)=>typeof v==='number'?l[v]:v;
function acessorios(q){const c=CLI[q],mod=c[0],r=casca(mod),k='ac'+q;if(GEOR[k])return GEOR[k];const H=mont(),B=mont();let h=0,b=0;
 if(c[5]){h=1;CHC[c[5][0]](H,corC(c[5][1],CAB),c[5][2])}
 if(c[6]){h=1;const y=OLHO[mod],z=pontoC(r,.3,y,.035,OSC).z;for(const s of[-1,1]){H.geo(new T.TorusGeometry(.125,.02,8,20),'#2a2320',s*.2,y-OSC,z,0,s*.18).geo(cub(.02,.03,.34,.008),'#2a2320',s*.4,y-OSC+.02,z-.2,0,s*.32)}H.geo(cub(.15,.025,.025,.01),'#2a2320',0,y-OSC+.02,z+.035)}
 if(c[7]){b=1;const rl=(a,y)=>Math.min(r(a,y),.6),cl2=corC(c[7][1],CAM);if(c[7][0]==='l')for(const y of[.93,.8,.67])faixa(B,rl,cl2,-Math.PI,Math.PI,y-.035,y+.035,.022,40);else faixa(B,rl,cl2,-Math.PI,Math.PI,.7,.88,.022,40)}
 if(c[8]){b=1;const n=c[8][1];if(c[8][0]==='mochila'){const z=-r(Math.PI,.8);B.geo(cub(.56,.66,.3,.12),n,0,.2,z-.17).geo(cub(.38,.3,.12,.05),'#fff1da',0,.08,z-.34).geo(new T.TorusGeometry(.07,.02,6,14),n,0,.56,z-.14);for(const s of[-1,1])faixa(B,r,n,s*.44,s*.62,.6,1.02,.035,3)}else B.geo(cub(.17,.42,.5,.07),n,r(Math.PI/2,.55)+.12,-.12,.02).geo(cub(.05,.62,.05,.02),n,r(Math.PI/2,.8)+.03,.33,.02,0,0,.12).geo(cub(.03,.12,.14,.01),'#fff1da',r(Math.PI/2,.55)+.215,-.05,.02)}
 return GEOR[k]={h:h?H.so():null,b:b?B.so():null}}
const OLHO={rogue:1.63,mage:1.63,knight:1.63,barbarian:1.63};
/* a ordem é embaralhada, mas nunca dois parecidos seguidos: muda o modelo ou a camisa, e sempre a pessoa */
let ordC=[],ultC=-1;function proxC(){if(!ordC.length){ordC=CLI.map((_,i)=>i).sort(()=>Math.random()-.5)}let i=ordC.findIndex(q=>ultC<0||(CLI[q][0]!==CLI[ultC][0]&&CLI[q][3]!==CLI[ultC][3]&&CLI[q][1]!==CLI[ultC][1]));if(i<0)i=0;return ultC=ordC.splice(i,1)[0]}
function cliente(q,x,z){const c=CLI[q],p=new Pessoa(c[0],{r:CAM[c[3]],r2:CAM[c[0]==='barbarian'?c[3]:c[7]?c[7][1]:(c[3]+5)%10],c:CAL[c[4]],h:CAB[c[2]],p:PEL[c[1]]},x,z),a=acessorios(q);p.quem=q;if(a.h)p.os.head.add(new T.Mesh(a.h,matV));if(a.b)p.os.spine.add(new T.Mesh(a.b,matV));p.b.scale.set(p.b.scale.x*c[9][0],p.b.scale.y*c[9][1],p.b.scale.z*c[9][0]);return p}
/* sombras de contato: todas em um desenho só */
let SOMB=null;const mS=new T.Matrix4();function sombras(l){if(!SOMB){SOMB=new T.InstancedMesh(geoP,matSom,64);SOMB.frustumCulled=false;C.add(SOMB)}let n=0;for(const p of l){if(!p||!p.g.visible||n>=64)continue;const q=p.g.position;mS.makeScale(1.55,1,1.35);mS.setPosition(q.x,.03,q.z);SOMB.setMatrixAt(n++,mS)}SOMB.count=n;SOMB.instanceMatrix.needsUpdate=true}
/* ---------- cédula inventada, maço com cinta, etiqueta e bandeja ---------- */
const CED=[['5','#57a86b','#2f7a48','#e9f7e6'],['20','#ef9a4d','#b8651f','#fff2dd'],['50','#5e9bd0','#2c669c','#e6f3fc']];let matN=null;
function criaCed(){const c=canv(512,768,g=>{CED.forEach(([n,a,b,f],i)=>{g.save();g.translate(0,i*256);g.fillStyle=f;g.fillRect(0,0,512,256);g.fillStyle=a;rr(g,14,14,484,228,26);g.fill();g.strokeStyle=f;g.lineWidth=7;rr(g,30,30,452,196,18);g.stroke();g.fillStyle=b;g.fillRect(372,14,26,228);g.fillStyle=f;for(let y=26;y<232;y+=26){g.beginPath();g.arc(385,y+4,5,0,7);g.fill()}g.fillStyle=f;g.beginPath();g.ellipse(214,128,84,84,0,0,7);g.fill();g.save();g.translate(214,128);g.scale(1.24,1.24);g.translate(-50,-50);LOGOS[0][1](g,b,f);g.restore();g.fillStyle=f;g.textAlign='center';g.textBaseline='middle';g.font='800 62px '+FONTE;g.fillText(n,82,74);g.fillText(n,438,190);g.restore()})}),t=texC(c);matN=new T.MeshLambertMaterial({map:t})}
/* caixa com a frente da cédula em cima; faixa i do desenho */
const geoCed=(i,h=.05)=>{const g=new T.BoxGeometry(.56,h,.29),u=g.attributes.uv;for(let k=0;k<24;k++){const f=k>>2,x=u.getX(k),y=u.getY(k);if(f===2)u.setXY(k,x,1-(i+1-y)/3);else u.setXY(k,.03+x*.02,1-(i+.5)/3)}return g};
const corN=v=>{const q=v/mult();return q<30?0:q<120?1:2},GN={},notaV=v=>{const i=corN(v);if(!GN[i]){GN[i]=geoCed(i)}return new T.Mesh(GN[i],matN)};
let nNotas=0;const PNG={};function pilhaN(n){const k='n'+n;if(PNG[k])return PNG[k];const M=mont(),mc=Math.floor(n/5),so=n-mc*5;for(let i=0;i<mc;i++){const x=(i%2)*.6-.1,y=Math.floor(i/2)*.23+.11,z=(i%3-1)*.02,r=(i%3-1)*.05;M.tex(geoCed(i%3,.21),matN,x,y,z,0,r);M.geo(cub(.13,.225,.305,.012),'#fff6e8',x,y,z,0,r)}for(let i=0;i<so;i++){const q=mc%2?1:0,x=(mc?(q?.5:-.1):(i%2)*.6-.1),y=(mc?Math.floor(mc/2)*.23+i*.055:Math.floor(i/2)*.055)+.03;M.tex(geoCed((i+mc)%3),matN,x,y,0,0,(i%3-1)*.12)}return PNG[k]=M.fim()}
const bandeja=()=>guardaG('band',M=>{M.geo(cub(.92,.05,.66,.024),'#8a5a33',0,0,0).geo(cub(.8,.02,.54,.008),'#c98a54',0,.03,0);for(const s of[-1,1])M.geo(cub(.05,.09,.66,.02),'#8a5a33',s*.44,.03,0)});
/* caixas de entrega com o logo da loja na frente */
const etiqueta=(M,x,y,z,s)=>M.geo(cub(1*s,.56*s,.02,.006),'#fff6e8',x,y+.4*s,z+1.005*s).tex(new T.PlaneGeometry(.5*s,.5*s),matLoja,x,y+.4*s,z+1.005*s+.013);
/* ---------- cardápio na parede ---------- */
let carG=null,kCar='';function pintaCard(){const l=LANCHES.map((_,i)=>i).filter(temL),k=l.map(i=>i+':'+valor(i)).join()+nomeL();if(carG&&k===kCar)return;kCar=k;descarta(carG);const pa=l.length>4?304/l.length:76,q=pa*.95,f=Math.min(32,pa*.42),c=canv(256,384,(g,w,h)=>{g.fillStyle='#2f3a35';g.fillRect(0,0,w,h);g.fillStyle='#ffd166';g.textAlign='center';g.textBaseline='middle';cabeT(g,'CARDÁPIO',w/2,38,w-30,44);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(24,66,w-48,3);l.forEach((i,j)=>{const y=74+pa*(j+.5);g.drawImage(ICO[i],84-q-4,y-q/2,q,q);g.fillStyle='#fff6e8';g.textAlign='left';if(l.length>4){cabeT(g,LANCHES[i].n,88,y+2,86,28);g.fillStyle='#ffd166';g.textAlign='right';cabeT(g,R$(valor(i)),w-12,y+2,66,28)}else{cabeT(g,LANCHES[i].n,92,y-14,150,f);g.fillStyle='#ffd166';cabeT(g,R$(valor(i)),92,y+18,150,f)}})});
 const M=mont();M.geo(cub(.94,1.36,.1,.04),'#8a5a33',-.48,3.22,-7.93).mais(chapa(.82,1.24,matT(c),-.48,3.22,-7.87,0));carG=M.fim();loja.add(carG)}
/* ---------- botão do estoque: esvazia como um copo, pelo ingrediente mais perto de acabar ---------- */
let nvT='';function nivelE(){if(!temIng())return;const us=INGR.map((_,i)=>i).filter(usaV),i=us.sort((a,b)=>S.est[a]-S.est[b])[0],q=cl(S.est[i]/capE(),0,1),h=S.est[i]<KS()?0:Math.max(12,Math.round(q*20)*5),k=h+(q>.55?'c':q>.22?'m':'f')+(S.est[i]<KS()?'z':'')+i;if(k===nvT)return;nvT=k;const b=$('bes');b.style.setProperty('--n',h+'%');b.dataset.n=q>.55?'c':q>.22?'m':'f';b.classList.toggle('zero',S.est[i]<KS());b.setAttribute('aria-label','Estoque: '+INGR[i].n+' com '+S.est[i]+' de '+capE())}
/* ---------- "Se paga?": quantos lanches a mais pagam o salário do dia, já sem o ingrediente ---------- */

function sePaga(id,c){if(/^moto/.test(id)){const n=Math.ceil(custoE(id,c).tot/30/((EN.avulso.v-EN.moto.v)*KS()));return'Vale com '+n+' entregas/dia'}const v=custoE(id,c).tot/30,l=LANCHES.map((_,i)=>i).filter(i=>prato_(i)&&temL(i)),i=l.sort((a,b)=>(S.cnt['v'+b]||0)-(S.cnt['v'+a]||0))[0],n=Math.ceil(v/(ganhoI(i)*KS())-1e-9);return'Paga-se com '+n+(n===1?' cliente':' clientes')+'/dia'}
/* ---------- comércio na rua: três lojinhas depois da calçada, só desenhadas quando dá para ver ---------- */
const LZ0=.8,LZ1=8.2,LOJ={
 ata:{n:'ATACADO',x:14.5,w:11,dono:['Seu Jorge','knight',{r:'#a9785a',r2:'#6b5644',c:'#3d4a66',h:'#a9a39b',p:'#c58a5c'},[-3.8,6.35]],f:'#1f7a4d',l:'#fff6e8',ch:dLaj('#e9e2d2','#ddd3bf','#cabfa8'),t:{'2,1':['#4f9a6b','#2f6f49'],'4,1':['#fff6e2','#eadfc4']}},
 mov:{n:'MÓVEIS',x:28,w:15,dono:['Dona Lia','rogue',{r:'#8c4058',r2:'#efab8d',c:'#3d4a66',h:'#4a2d1c',p:'#7d4a2c'},[2.72,2.3]],f:'#2c5f94',l:'#fff6e8',ch:dTab(['#d9b483','#cfa873','#dfbd90','#c99f69'],'#a67c4c'),t:{'2,1':['#5d8fbd','#33638f'],'4,1':['#f7f3ea','#dfd8c8']}},
 uni:{n:'UNIFORMES',x:42.25,w:12.5,dono:['Nair','mage',{r:'#b9a7e6',r2:'#5a6a92',c:'#6b5644',h:'#1f1a19',p:'#a5673f'},[3.9,6]],f:'#8a3f63',l:'#fff6e8',ch:dXad('#f7eee6','#e9d3cf'),t:{'2,1':['#b9708f','#8a4566'],'4,1':['#fff4ee','#ecd9d0']}}};
const DESC=.9,precoA=i=>Math.max(1,Math.round(precoC(i)*.85));let dE=1,solX=0;
const PMOV=[['par',-4.5,2.3,-4.5,4.1],['equ',-1.75,2,-1.6,4.1],['dec',1.05,2.2,1.25,4.1],['fac',4.5,2.3,4.5,4.1],['mes',-6.3,6.2,-4.3,5.75],['piso',6.2,5.9,4.3,5.75]],NMOV={par:'Paredes',equ:'Cozinha',dec:'Decoração',fac:'Fachada',mes:'Mesas',piso:'Piso'};
function montaRua(k){const L=LOJ[k],G=new T.Group(),M=mont(),m=tinta(L.t),x0=L.x-L.w/2,x1=L.x+L.w/2,cx=L.x,pr=LZ1-LZ0,cz=(LZ0+LZ1)/2,n=Math.round(L.w/4),cap='#f3e4c8',F=mont();L.g=G;L.ps=[];
 M.mais(chapa(L.w,pr,matT(canv(512,512,g=>L.ch(g,512)),L.w/3.5,pr/3.5),cx,0,cz));for(let i=0;i<n;i++)F.kit(i===Math.floor(n/2)&&n%2?'wall':'wall_window_closed',x0+(i+.5)*L.w/n,0,LZ0-.25,0,V(L.w/n/4,1,1),m);F.geo(cub(L.w+.6,.14,.62,.04),cap,cx,4.04,LZ0-.25);
 for(const s of[x0-.25,x1+.25]){for(let i=0;i<2;i++)M.kit('wall',s,0,LZ0+(i+.5)*pr/2,Math.PI/2,V(pr/8,.3,1),m);M.geo(cub(.62,.1,pr+.3,.04),cap,s,1.22,cz)}
 /* frente com vitrine e porta aberta */
 for(const s of[-1,1]){const a=s<0?x0:cx+1.25,b=s<0?cx-1.25:x1,w=b-a,q=(a+b)/2;M.geo(cub(w+.3,.55,.34,.05),L.f,q,.27,LZ1+.1).geo(cub(w+.4,.08,.44,.03),cap,q,.58,LZ1+.1).geo(cub(w,1.1,.04,.01),'#bfe6f2',q,1.17,LZ1+.1,0,0,0,1,matVid).geo(cub(w+.3,.08,.12,.03),cap,q,1.76,LZ1+.1);for(const e of[a,b])M.geo(cub(.14,1.75,.16,.04),cap,e,.9,LZ1+.1)}
 M.geo(cub(2.9,.02,1.2,.006),L.f,cx,.012,LZ1+.75).mais(chapa(2.8,1.1,matT(canv(512,201,(g,w,h)=>{g.fillStyle=L.f;g.fillRect(0,0,w,h);g.strokeStyle='#ffd166';g.lineWidth=7;rr(g,10,10,w-20,h-20,20);g.stroke();g.fillStyle=L.l;g.textAlign='center';g.textBaseline='middle';cabeT(g,L.n,w/2,h/2+6,w-52,96)})),cx,.03,LZ1+.75));
 const c=canv(1024,220,(g,w,h)=>{g.fillStyle=L.f;rr(g,8,8,w-16,h-16,56);g.fill();g.lineWidth=13;g.strokeStyle='#ffd166';g.stroke();g.fillStyle=L.l;g.textAlign='center';g.textBaseline='middle';cabeT(g,L.n,w/2,h/2+8,w-120,132)}),pl=chapa(5.6,1.2,matT(c,1,1,true,{transparent:true}),cx,4.75,LZ0,-.5);pl.renderOrder=3;F.mais(pl);
 L.fu=F.fim();G.add(M.fim(),L.fu);loja.add(G);
 const P=(o)=>new Posto(Object.assign({g:'rua',s:1.55},o),G);
 if(k==='ata'){const N=mont();
  const cheioA=i=>!usaI(i)?('Seu cardápio ainda não usa'):cabe(i)<1?'O estoque de '+INGR[i].n.toLowerCase()+' está cheio':JOGS[0].p.leva.length?'Entregue os lanches antes':JOGS[0].p.cx.length>=capCx(JOGS[0])?'Mãos cheias: leve para o estoque':'';
  INGR.forEach((g,i)=>{const x=cx-4.48+i*1.12;N.geo(cub(1.04,.14,1.2,.03),'#a86b3c',x,.07,LZ0+1.15);for(let y=0;y<2;y++)y?caixaI(N,i,x,.14+y*.37,LZ0+1.15,0,.46):N.kit('crate',x,.14,LZ0+1.15,0,.46);P({x,z:LZ0+3,s:1.1,rep:true,T:.55,nome:()=>g.n,pr:()=>usaI(i)?R$(precoA(i)):'Fechado',pode:()=>!cheioA(i)&&S.din>=precoA(i),falta:()=>cheioA(i)||'Falta dinheiro',faz:j=>{gasta(precoA(i),'i');S.qc[i]=(S.qc[i]*S.cxs[i]+S.mq)/(S.cxs[i]+1);S.cxs[i]++;j.p.poeCx([...j.p.cx,i]);voa(umaCx(i),V(x,1.2,LZ0+1.2),()=>V(j.p.g.position.x,1,j.p.g.position.z),.2);toca('poe');gravar()}})});
  N.kit('kitchencounter_straight_A',cx-3.75,0,7.3,0,V(.85,.95,.6)).geo(cub(.4,.24,.32,.05),'#33383f',cx-3.9,1.08,7.3);G.add(N.fim());
  P({x:cx+2.6,z:5.75,s:1.6,T:.4,nome:()=>'Entrega|de caminhão',pr:()=>'10% menos',pode:temIng,falta:()=>'Abre com o burger ou o natural',faz:()=>{abre('est');dE=DESC;gaveta()}})}
 if(k==='mov'){L.ex=null;expoe();for(const [q,,,x,z] of PMOV)P({x:cx+x,z,nome:()=>NMOV[q],pr:()=>nl(q)>=LMAX?'Máximo':R$(precoM(q)),pode:()=>nl(q)<LMAX&&S.din>=precoM(q),falta:()=>nl(q)>=LMAX?REF[q].n+' já está no máximo':REF[q].e+': faltam '+R$(Math.ceil(precoM(q)-S.din)),faz:()=>{gasta(precoM(q),'x');S.lo[q]=nl(q)+1;toca('compra');refaz(q);expoe();brilha(cx+x,z-1.5,1.2);recado('Já está na sua loja: '+REF[q].e.toLowerCase());gravar();marca()}})}
 if(k==='uni'){L.mq=UNIF.map((u,i)=>{const x=cx-4.65+i*1.42,p=vesteP(new Pessoa('mage',{},x,2.5),'J',i);p.b.traverse(o=>{if(o.isSkinnedMesh)o.material=roupa('mage',Object.assign(traje('J',i).cor,{h:'#d8b48c',p:'#e6c7a2'}))});p.g.position.y=.22;p.mx.setTime(.4);p.mq=1;G.add(p.g);return p});const N=mont();UNIF.forEach((_,i)=>N.geo(cil(.62,.68,.22,24),'#fff6e8',cx-4.65+i*1.42,.11,2.5));N.kit('kitchencounter_straight_A',cx+3.85,0,6.9,0,V(.72,.95,.5));G.add(N.fim());
  UNIF.forEach((u,i)=>P({x:cx-4.65+i*1.42,z:4.5,s:1.36,nome:()=>u.n,pr:()=>S.uni===i?'Em uso':S.unis.includes(i)?'Vestir':R$(Math.round(custoU(i)*DESC)),pode:()=>S.uni!==i&&(S.unis.includes(i)||S.din>=custoU(i)*DESC),falta:()=>S.uni===i?'Você já está com este':'Faltam '+R$(Math.ceil(custoU(i)*DESC-S.din)),faz:()=>{if(!S.unis.includes(i)){gasta(Math.round(custoU(i)*DESC),'x');S.unis.push(i);S.u.unif=Math.min(NMAX,S.unis.length-1);toca('compra')}else toca('ok');S.uni=i;vesteTodos();brilha(j0().x,j0().z,.8);gravar();marca()}}))}
 const [nm,md,cr,[dx,dz]]=L.dono,p=new Pessoa(md,cr,cx+dx,dz);p.nmR=nm;G.add(p.g);L.ps.push(p);L.v=true;R.shadowMap.needsUpdate=true}
const j0=()=>JOGS[0].p.g.position,precoM=q=>Math.round(custoR(q)*DESC);
/* peças expostas: sempre o próximo nível */
function expoe(){const L=LOJ.mov;if(!L.g)return;descarta(L.ex);const G=new T.Group(),cx=L.x;for(const [k,x,z] of PMOV){const n=Math.min(LMAX,nl(k)+1);if(k==='par'||k==='piso'){const M=mont(),c=canv(256,256,g=>{if(k==='piso')PISO(n)[0](g,256);else{g.translate(0,-256*.55);PAREDE[n](g,256*.52)}}),w=1.9,h=k==='par'?2:1.9;M.geo(cub(w+.16,.12,k==='par'?.5:h+.16,.04),'#8a5a33',cx+x,.06,z);const p=chapa(w,h,matT(c),cx+x,k==='par'?1.12:.13,k==='par'?z+.05:z,k==='par'?-.1:-Math.PI/2);if(k==='par')M.geo(cub(w+.14,h+.14,.08,.03),'#8a5a33',cx+x,1.12,z,-.1);M.mais(p);G.add(M.fim());continue}
  const M=mont(),A=mont();let s=1;if(k==='mes'){mesaUm(M,n,0,0,0);s=.84}if(k==='equ'){const m=tinta(EQC[n]);M.kit('stove_single',-.7,0,0,0,.72,m).kit('kitchencounter_straight_A',.72,0,0,0,.72,m)}if(k==='dec'){if(n===1)plantaV(M,-.5,0),plantaV(M,.6,0,3.6);if(n===2){M.geo(cub(2.1,.02,1.5,.006),'#b9382f',0,.02,.1).geo(cub(1.9,.02,1.3,.006),'#ffe1a8',0,.026,.1);abajur(M,.3,-.1)}if(n===3){M.geo(cub(2.1,.3,.42,.05),'#8a5a33',0,.5,0);mato(M,0,.72,0,1.9,{c:['#ff7a8a','#ffd166','#fff']})}if(n===4){for(const q of[-1,1])M.geo(cil(.05,.06,2.3,8),'#5f3c29',q,1.15,0);varal(M,[-1,2.25,0],[1,2.25,0],4,.5)}}
  if(k==='fac'){FAZ.fac(M,n,A);M.mais(A.fim());const B=mont();B.geo(cub(2.5,.5,1.1,.05),'#c98a54',cx+x,.25,z);G.add(B.fim());s=.165}const g=M.fim();g.scale.setScalar(s);g.position.set(cx+x,k==='fac'?.5:0,k==='fac'?z-8.3*s:z);G.add(g)}L.ex=G;L.g.add(G);R.shadowMap.needsUpdate=true}
/* prédios ao fundo, só de cenário */
function montaFundo(){const M=mont();(temAnx()?[]:[['A',12]]).concat([['D',19],['C',26],['G',33.5],['A',41],['D',48]]).forEach(([b,x])=>M.kit('building_'+b+'_withoutBase',x,-.5,-5.2,0,4.5,matC));for(const x of[20.25,35.75])M.kit('streetlight',x,0,9.1,0,4.6,matC).kit('bush',x+.7,0,8.9,.3,4,matC);M.kit('bench',23.5,0,8.85,0,4.6,matC).kit('firehydrant',35.1,0,8.95,0,4,matC);const g=M.fim();loja.add(g);LOJ.fundo=g}
const cadaL=f=>{for(const k of['ata','mov','uni'])f(LOJ[k],k)};
function veRua(){if(!loja)return;const h=dist*Math.tan(cam.fov*Math.PI/360)*cam.aspect*1.3+1;cadaL((L,k)=>{const v=Math.abs(camP.x-L.x)<h+L.w/2;if(!LOJ.fundo&&camP.x+h>9)montaFundo();if(v&&!L.g)montaRua(k);if(L.g&&L.v!==v){L.v=L.g.visible=v}if(L.g&&k==='ata')L.fu.visible=!(j0().x>6.3&&j0().z<0)});if(LOJ.fundo)LOJ.fundo.visible=camP.x+h>9;
 /* a sombra acompanha quando a câmera vai para a rua do comércio */
 const sx=camP.x<9?0:Math.round(camP.x/9)*9;if(sx!==solX){solX=sx;sol.position.x=9+sx;sol.target.position.x=sx;sol.target.updateMatrixWorld();R.shadowMap.needsUpdate=true}}
const genteRua=()=>{const l=[];cadaL(L=>{if(L.g&&L.v)l.push(...L.ps,...(L.mq||[]))});return l};
function limpaRua(){cadaL(L=>{for(const p of[...(L.ps||[]),...(L.mq||[])])p.fora();L.g=L.ex=null;L.ps=L.mq=null});LOJ.fundo=null}
/* por onde se anda e o que não se atravessa lá dentro */
const AREAR=[[7.4,48.3,9.35,13.4]];cadaL(L=>AREAR.push([L.x-L.w/2+.65,L.x+L.w/2-.65,3.25,7.65],[L.x-.75,L.x+.75,7,10]));
function bateRua(p){if(p.x<9||p.z>8.4||p.z<.3)return;const a=LOJ.ata.x,m=LOJ.mov.x,u=LOJ.uni.x;if(p.x<20.2)caixaCol(p,a-4.8,a-2.9,5.95,7.9);else if(p.x<35.7){caixaCol(p,m-7.05,m-5.55,4.8,7.65);}else caixaCol(p,u+3.1,u+4.7,5.6,7.4)}
/* ---------- identidade da loja: nome, logo da loja e logo do uniforme ---------- */
const NOMEP='Sanduba',COR8=['#ffffff','#ffd166','#ff7a2f','#d63c35','#7a4ad0','#2d66c9','#1f8f73','#26221f'],mar0=()=>({n:NOMEP,l:[0,1,3],u:[0,0,2],ig:0,dono:''});
const limpaNome=(t,m=14)=>Array.from(String(t).replace(/[^\p{L}\p{N} .&'!-]/gu,'').replace(/\s+/g,' ')).slice(0,m).join(''),nomeL=()=>S.mar.n.trim()||NOMEP;
/* 12 desenhos numa caixa de 100 x 100; c = cor do desenho, f = cor do fundo (para os detalhes) */
const cam2=(g,c,d)=>{g.fillStyle=c;g.fill(new Path2D(d))},trc=(g,c,l,d)=>{g.strokeStyle=c;g.lineWidth=l;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d))};
const LOGOS=[
 ['Hambúrguer',(g,c,f)=>{cam2(g,c,'M14 46C14 26 30 16 50 16s36 10 36 30z');cam2(g,c,'M12 53c6-4 10 4 16 0s10 4 16 0 10 4 16 0 10 4 16 0 8 2 12 0v7H12zM15 66h70v6c0 8-6 12-12 12H27c-6 0-12-4-12-12z');for(const [x,y] of[[36,30],[50,25],[64,30],[56,37],[43,38]]){g.fillStyle=f;g.beginPath();g.ellipse(x,y,3.4,2.2,0,0,7);g.fill()}}],
 ['Misto',(g,c,f)=>{cam2(g,c,'M50 16L90 68a5 5 0 01-4 8H14a5 5 0 01-4-8z');trc(g,f,5,'M22 63h56M50 27L30 53M50 27l20 26')}],
 ['Chapéu',(g,c,f)=>{cam2(g,c,'M28 58C12 56 8 34 26 30 30 14 48 12 54 20c10-8 28-2 26 12 18 4 14 24-2 26v24H28z');trc(g,f,4,'M29 70h48M44 58V44M62 58V44')}],
 ['Espátula',(g,c,f)=>{g.save();g.translate(50,50);g.rotate(.7);cam2(g,c,'M-17 -42h34a5 5 0 015 5v22c0 9-9 13-17 13h-10c-8 0-17-4-17-13v-22a5 5 0 015-5zM-5 -4h10v16h-10zM-7 12H7v28a7 7 0 01-14 0z');trc(g,f,4.5,'M-10 -32v16M0 -32v18M10 -32v16');g.restore()}],
 ['Batata',(g,c,f)=>{for(const [x,y,r] of[[24,24,-.12],[37,14,-.05],[50,18,0],[63,13,.05],[74,25,.12]]){g.save();g.translate(x,y);g.rotate(r);g.fillStyle=c;rr(g,-5,0,10,44,2.5);g.fill();g.restore()}cam2(g,c,'M18 50c16 12 48 12 64 0l-7 36a5 5 0 01-5 4H30a5 5 0 01-5-4z');trc(g,f,4.5,'M18 50c16 12 48 12 64 0')}],
 ['Copo',(g,c,f)=>{cam2(g,c,'M26 36h48l-6 48a6 6 0 01-6 5H38a6 6 0 01-6-5zM20 26h60a3 3 0 013 3v5H17v-5a3 3 0 013-3z');trc(g,c,6,'M52 26L58 8h12');trc(g,f,5,'M31 55h38M33 70h34')}],
 ['Coroa',(g,c,f)=>{cam2(g,c,'M14 30l20 18 16-28 16 28 20-18-8 42H22zM22 77h56v9H22z');for(const x of[34,50,66]){g.fillStyle=f;g.beginPath();g.arc(x,61,4,0,7);g.fill()}}],
 ['Estrela',(g,c)=>{cam2(g,c,'M50 10l12 27 29 3-22 20 6 29-25-15-25 15 6-29L9 40l29-3z')}],
 ['Raio',(g,c)=>{cam2(g,c,'M58 8L22 56h22l-8 36 42-52H54z')}],
 ['Folha',(g,c,f)=>{cam2(g,c,'M84 14C40 12 14 30 18 68c2 10 8 16 18 16 36 2 50-28 48-70z');trc(g,f,5,'M20 86C34 62 48 46 66 34M42 58l-2-18M52 48l18 2')}],
 ['Chama',(g,c,f)=>{cam2(g,c,'M52 8c4 18 28 26 28 52a30 30 0 01-60 0c0-14 8-20 12-32 6 4 8 8 9 14C48 32 52 22 52 8z');cam2(g,f,'M51 52c2 8 12 12 12 22a12.5 12.5 0 01-25 0c0-9 10-12 13-22z')}],
 ['Coração',(g,c)=>{cam2(g,c,'M50 86L16 50C4 34 14 14 31 15c9 0 15 5 19 12 4-7 10-12 19-12 17-1 27 19 15 35z')}]];
/* selo redondo com o desenho */
function selo(g,x,y,r,m,anel){const [i,c,f]=m;g.save();g.translate(x,y);g.fillStyle=COR8[f];g.beginPath();g.arc(0,0,r,0,7);g.fill();if(anel){g.strokeStyle=COR8[c];g.lineWidth=r*.07;g.beginPath();g.arc(0,0,r*.88,0,7);g.stroke()}const s=r*1.22/100;g.scale(s,s);g.translate(-50,-50);LOGOS[i][1](g,COR8[c],COR8[f]);g.restore()}
const marU=()=>S.mar.ig?S.mar.l:S.mar.u;
let matLoja=null,matUni=null,cvLoja=null,cvUni=null,cvFur=null,matFur=null;
function criaMarca(){const mk=(w,h)=>{const c=canv(w,h,()=>{}),t=texC(c);return[c,new T.MeshLambertMaterial({map:t,alphaTest:.5})]};[cvLoja,matLoja]=mk(256,256);[cvUni,matUni]=mk(256,256);[cvFur,matFur]=mk(1024,512);matFur.alphaTest=0;matFur.transparent=true;matFur.depthWrite=false}
/* texto que cabe sempre: diminui até caber na largura */
function cabeT(g,t,x,y,w,s){do g.font='800 '+s+'px '+FONTE;while(g.measureText(t).width>w&&--s>12);g.fillText(t,x,y);return s}
/* logo + nome centralizados dentro de uma faixa */
function letr(g,x,y,w,h,cor,sombra){const t=nomeL().toUpperCase();let s=Math.round(h*.72);const r=h*.5,gp=h*.16;do g.font='800 '+s+'px '+FONTE;while(g.measureText(t).width+r*2+gp>w&&--s>12);const tw=g.measureText(t).width,x0=x+(w-tw-r*2-gp)/2;selo(g,x0+r,y+h/2,r,S.mar.l,true);g.fillStyle=cor;g.textAlign='left';g.textBaseline='middle';if(sombra){g.shadowColor=sombra;g.shadowBlur=h*.14}g.fillText(t,x0+r*2+gp,y+h/2+s*.06);g.shadowBlur=0;g.textAlign='center'}
/* lateral do furgão: usa o arranjo em que o nome fica maior (logo do lado, em 1 ou 2 linhas; ou logo em cima). Esticado 1,3 na altura porque a câmera olha de cima e achata a lateral */
function pintaFur(g,w,h){g.save();g.scale(1,1.3);h/=1.3;const n=nomeL().toUpperCase(),W=n.split(' '),mt=(L,la,mx)=>{let s=mx;do g.font='800 '+s+'px '+FONTE;while(L.some(x=>g.measureText(x).width>la)&&--s>20);return s},op=[[[n],1,mt([n],650,250)],[[n],0,mt([n],w-24,190)]];for(let i=1;i<W.length;i++){const L=[W.slice(0,i).join(' '),W.slice(i).join(' ')];op.push([L,1,mt(L,650,190)])}
 const [L,ld,s]=op.sort((a,b)=>b[2]-a[2])[0];g.font='800 '+s+'px '+FONTE;g.fillStyle='#33211a';g.textBaseline='middle';if(ld){const r=160,tw=Math.max(...L.map(x=>g.measureText(x).width)),x=(w-tw-r*2-30)/2;selo(g,x+r,h/2,r,S.mar.l,true);g.fillStyle='#33211a';g.font='800 '+s+'px '+FONTE;g.textAlign='center';L.forEach((q,i)=>g.fillText(q,x+r*2+30+tw/2,h/2+s*.05+(i-(L.length-1)/2)*s*.98))}
 else{const r=(h-s-16)/2;selo(g,w/2,r+4,r,S.mar.l,true);g.fillStyle='#33211a';g.font='800 '+s+'px '+FONTE;g.textAlign='center';g.fillText(n,w/2,h-s*.48)}g.restore()}
function pintaMarca(){const p=(c,m,f)=>{const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height);m.map.needsUpdate=true};p(cvLoja,matLoja,g=>selo(g,128,128,124,S.mar.l,true));p(cvUni,matUni,g=>selo(g,128,128,124,marU(),true));p(cvFur,matFur,pintaFur);
 for(const o of[UFO,FEO])for(const k in o)delete o[k];poeTitulo()}
function poeTitulo(){const h=$('ini').querySelector('h1'),n=nomeL();h.textContent=n;if(n===NOMEP)h.append(el('span','','da Esquina'));h.style.fontSize=n.length>8?'clamp(30px,'+(108/n.length).toFixed(1)+'vw,64px)':'';document.title=n===NOMEP?'Sanduba da Esquina':n}
/* logo na roupa: peito e costas acompanham o corpo; chapéu leva dois botões, na frente e atrás */
const remendo=(mod,l)=>{const k='r'+mod;if(GEOR[k])return GEOR[k];const r=medida(mod),P=[],U=[],I=[];for(const [a0,y0,y1,la,e] of l){const b=P.length/3,n=8;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n,a=a0+(u-.5)*la,y=y1+(y0-y1)*v,R=r(a,y)+e;P.push(Math.sin(a)*R,y-.6,Math.cos(a)*R);U.push(u,1-v)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=b+j*(n+1)+i;I.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return GEOR[k]=g};
const LUGC={cap:[[.52,.45,-.75,.26],[.2,-.72,.15,.34]],bone:[[.36,.44,-.62,.3],[.24,-.6,.2,.34]],papel:[[.27,.62,-.05,.2],[.27,-.66,.05,.2]],boina:[[.33,.68,-.5,.24],[.33,-.74,.45,.26]],palha:[[.31,.6,-.12,.25],[.31,-.6,.12,.25]],toque:[[.36,.46,-.05,.25],[.4,-.47,.05,.27]]};
const botao=h=>{const k='bt'+h;if(GEOR[k])return GEOR[k];const P=[],U=[],N=[],I=[],e=new T.Matrix4(),v=V(0,0,0);LUGC[h].forEach(([y,z,rx,r],q)=>{const c=new T.CircleGeometry(r*.62,20);e.compose(V(0,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,q?Math.PI:0,0,'YXZ')),V(1,1,1));c.applyMatrix4(e);const b=P.length/3;P.push(...c.attributes.position.array);N.push(...c.attributes.normal.array);U.push(...c.attributes.uv.array);for(const i of c.index.array)I.push(i+b)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return GEOR[k]=g};
function poeLogo(p,ch){if(!p.lg){p.lg=new T.Mesh(remendo(p.mod,[[0,.7,.93,.62,.062],[Math.PI,.665,1.005,.98,.05]]),matUni);p.os.spine.add(p.lg);p.lc=new T.Mesh(botao(ch),matUni);p.ch.add(p.lc)}p.lc.geometry=botao(ch)}
/* ---------- janela Minha loja ---------- */
let alvoL='l',refM=null;
function refazMarca(){pintaMarca();clearTimeout(refM);refM=setTimeout(()=>{refaz('fac');refazLetra();montaQuaL();pintaQuadro()},180)}
function refazLetra(){if(letM){const m=letM.material;pintaLetra(m.map.image);m.map.needsUpdate=true}}
function pintaLetra(c){const g=c.getContext('2d');g.clearRect(0,0,1024,256);g.fillStyle='#c5342f';rr(g,8,8,1008,240,60);g.fill();g.lineWidth=14;g.strokeStyle='#ffd166';g.stroke();letr(g,70,52,884,156,'#fff6e8');g.fillStyle='#fff3b0';for(let i=0;i<16;i++)for(const y of[34,222]){g.beginPath();g.arc(70+i*59,y,8,0,7);g.fill()}}
let quaL=null;function montaQuaL(){descarta(quaL);const M=mont();M.geo(cub(1.3,1.3,.08,.04),'#8a5a33',-7.9,2.75,-7.95).geo(cub(1.14,1.14,.02,.005),'#fff6e8',-7.9,2.75,-7.905).tex(new T.PlaneGeometry(1,1),matLoja,-7.9,2.75,-7.88);quaL=M.fim();loja.add(quaL)}
const previa=()=>{const c=canv(560,150,(g,w,h)=>{g.fillStyle='#f3e6d2';rr(g,0,0,w,h,28);g.fill();g.fillStyle='#c5342f';rr(g,16,17,316,116,30);g.fill();g.lineWidth=7;g.strokeStyle='#ffd166';g.stroke();letr(g,34,39,280,72,'#fff6e8');const f=(ry,x)=>{const p=vesteP(new Pessoa('mage',{},0,0),'J',S.uni);C.remove(p.g);p.sb.visible=false;p.g.rotation.y=ry;p.mx.setTime(.4);g.drawImage(fotoO(p.g,108,146,[0,1.9,8],[0,1.47,0],14.4),x,4);p.fora()};f(.25,338);f(Math.PI-.3,446)});return copiaC(c,'pv')};
function janLoja(L){const at=()=>{const v=L.querySelector('.pv');if(v)v.replaceWith(previa())},px=el('div','pvx');px.append(previa());L.append(px);
 const campo=(rot,val,m,ph,fn)=>{const l=el('label','cm'),i=el('input');l.append(el('span','',rot),i);i.type='text';i.maxLength=m;i.value=val;i.placeholder=ph;i.autocomplete='off';i.spellcheck=false;i.enterKeyHint='done';i.oninput=()=>{const t=limpaNome(i.value,m);if(t!==i.value)i.value=t;fn(t)};i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')i.blur()};i.onfocus=()=>{$('gav').classList.add('dig');$('lis').scrollTop=innerHeight<480||m<14?l.offsetTop-$('lis').offsetTop:0};i.onblur=()=>{$('gav').classList.remove('dig');scrollTo(0,0);gravar()};return l};
 L.append(campo('Nome da loja',S.mar.n,14,NOMEP,t=>{S.mar.n=t;refazMarca();at()}),campo('Seu nome',S.mar.dono,10,'Opcional',t=>{S.mar.dono=t.trim()}));
 const sg=el('div','sg');[['l','Logo da loja'],['u','Logo do uniforme']].forEach(([k,n])=>{const b=el('button',alvoL===k?'on':'',n);b.setAttribute('aria-pressed',alvoL===k);b.onclick=()=>{alvoL=k;gaveta()};sg.append(b)});L.append(sg);
 const ig=el('button','ig'+(S.mar.ig?' on':''));ig.innerHTML=svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/>'+(S.mar.ig?'<path d="M7.5 12.5l3 3 6-6.5"/>':''));ig.append(el('span','','Usar a mesma nos dois'));ig.setAttribute('aria-pressed',!!S.mar.ig);ig.onclick=()=>{S.mar.ig=S.mar.ig?0:1;if(S.mar.ig&&alvoL==='u')S.mar.l=S.mar.u.slice();alvoL='l';muda()};
 const muda=()=>{refazMarca();toca('ok');gravar();gaveta()},m=alvoL==='u'&&!S.mar.ig?S.mar.u:S.mar.l,G=el('div','lgs');LOGOS.forEach(([n],i)=>{const b=el('button',m[0]===i?'on':'');b.append(copiaC(canv(96,96,g=>selo(g,48,48,46,[i,m[1],m[2]])),''));b.setAttribute('aria-label',n);b.setAttribute('aria-pressed',m[0]===i);b.onclick=()=>{m[0]=i;muda()};G.append(b)});L.append(G);
 [[1,'Desenho'],[2,'Fundo']].forEach(([q,n])=>{const d=el('div','cr');d.append(el('span','',n));COR8.forEach((c,i)=>{const b=el('button',m[q]===i?'on':'');b.style.setProperty('--c',c);b.setAttribute('aria-label',n+' cor '+(i+1));b.disabled=m[3-q]===i;b.onclick=()=>{m[q]=i;muda()};d.append(b)});L.append(d)});L.append(ig)}
/* ---------- clientes ---------- */

/* ====================================================================
   VERSÃO 4: o cliente senta, pede na mesa, a cozinha faz só o que foi pedido, come e paga no caixa ao sair
   fases do cliente: esp (espera mesa) > indo > pede (espera anotar) > espera (espera o lanche) > come > paga > sai
   ==================================================================== */
const DESK=[-.7,1.35],RUA=14.25,SENTA=.42,EMAX=6,PMAX=4;
let ESP=[],COZT=0;
const lugEsp=i=>i<3?[-1,9.35+i*1.2]:[-1-(i-2)*1.2,12.95],lugPag=i=>[DESK[0],2.7+i*1.2],raia=x=>x>0?1.3:-2.7;
const temV=i=>temL(i)&&!S.par[i],contaT=(l,t)=>{let n=0;for(const x of l)if(x===t)n++;return n};
/* quanto falta cozinhar de cada item: pedidos menos o que está pronto, na mão ou no fogo. Nada é feito sem pedido */
const naMao=t=>JOGS.reduce((a,j)=>a+contaT(j.p.leva,t),0)+Object.values(EQ).reduce((a,p)=>a+contaT(p.leva,t),0);
const querT=t=>[...GENTE,...ENT].reduce((a,c)=>a+(c.fase==='espera'?contaT(c.falta,t):0),0);
const pend=t=>EST[t]?Math.max(0,querT(t)-EST[t].q-naMao(t)-(EST[t].c?1:0)):0;
const reserva=g=>LANCHES.reduce((a,l,t)=>a+(l.r.includes(g)?pend(t)*KS():0),0);
const dispo=l=>temL(l)&&LANCHES[l].r.every(g=>S.est[g]-reserva(g)>=KS()),temAlgo=()=>LANCHES.some((_,i)=>temV(i)&&dispo(i));
/* ---------- balões ---------- */
const ICX={},CORB=['#2fae66','#f2a516','#e0304a'];
function icx(k){if(ICX[k])return ICX[k];const foto=(o,p,a,f)=>{const g=new T.Group();g.add(o);return fotoO(g,150,150,p,a,f)};
 return ICX[k]=k==='sac'?canv(150,150,g=>{g.lineCap='round';g.lineWidth=5;for(const [x,y,c] of[[84,40,'#b07a45'],[68,46,'#7d4f2a']]){g.strokeStyle=c;g.beginPath();g.moveTo(x-19,y+12);g.lineTo(x-19,y-8);g.arc(x,y-8,19,Math.PI,0);g.lineTo(x+19,y+12);g.stroke()}g.fillStyle='#b98850';g.beginPath();g.moveTo(24,54);g.lineTo(36,44);g.lineTo(126,44);g.lineTo(114,54);g.fill();g.beginPath();g.moveTo(114,54);g.lineTo(126,44);g.lineTo(126,130);g.lineTo(114,142);g.fill();g.fillStyle='#d3a56d';rr(g,24,53,91,90,5);g.fill();g.fillStyle='#ff7a2f';g.beginPath();g.arc(69,98,21,0,7);g.fill()}):k==='mesa'?foto(PECA.table_round_A_small.clone(),[0,2.6,4],[0,.5,0],27):k==='suja'?canv(150,150,g=>{g.fillStyle='#7a3f1d';g.beginPath();g.arc(75,75,72,0,7);g.fill();g.drawImage(foto(PECA.plate_dirty.clone(),[0,1.6,1.7],[0,.03,0],29),0,0)}):
 canv(150,150,g=>{if(k==='nota'){g.fillStyle='#33211a';rr(g,30,18,90,116,14);g.fill();g.fillStyle='#fff6e8';rr(g,38,34,74,92,8);g.fill();g.fillStyle='#ff7a2f';rr(g,54,10,42,24,8);g.fill();g.strokeStyle='#33211a';g.lineWidth=8;g.lineCap='round';for(const y of[58,80,102]){g.beginPath();g.moveTo(52,y);g.lineTo(y>90?80:98,y);g.stroke()}}
  else{g.fillStyle='#1d7a3a';g.textAlign='center';g.textBaseline='middle';g.font='800 92px '+FONTE;g.fillText('R$',75,82)}})}
function balaoI(k,h){const q='i'+k+h;if(BALAO[q])return BALAO[q];const c=canv(256,256,g=>{const cor=CORB[h],gd=g.createLinearGradient(0,60,0,204);gd.addColorStop(0,FUB[h][0]);gd.addColorStop(1,FUB[h][1]);g.fillStyle=gd;g.strokeStyle=cor;g.lineWidth=13;rr(g,14,14,228,190,46);g.fill();g.stroke();g.fillStyle=cor;g.beginPath();g.moveTo(96,204);g.lineTo(128,248);g.lineTo(160,204);g.fill();g.fillStyle=FUB[h][1];g.beginPath();g.moveTo(108,196);g.lineTo(128,228);g.lineTo(148,196);g.fill();g.drawImage(icx(k),53,34,150,150)});return BALAO[q]=new T.SpriteMaterial({map:texC(c),depthTest:false,transparent:true})}
/* resumo do que falta: item principal, quantidade e se tem bebida junto */
const resumo=l=>{const m=l.find(prato_),t=m===undefined?l[0]:m;return{t,q:contaT(l,t),b:l.find(x=>x!==t&&EXTRA.includes(x))||0}};
function poeBalao(c,h){const s=c.sp;let e=1.3,w=1,m;if(c.fase==='esp')m=balaoI(c.suja?'suja':'mesa',h);else if(c.fase==='pede')m=balaoI('nota',h),e=1.35;else if(c.fase==='paga')m=balaoI('conta',h);else{const r=resumo(c.falta);m=r.b?balao2(r.t,r.q,h,r.b):balao(r.t,r.q,h);if(r.b)w=(r.q>1?420:360)/256;e=1.02}
 if(h===2)e*=1.12+.08*Math.sin(relogio*9);if(s.material!==m)s.material=m;s.scale.set(e*w,e,1)}
/* ---------- chegada ---------- */
const xRua=()=>(Math.random()<.5?-1:1)*(J.g.position.z>3||innerWidth>innerHeight?rnd(12.5,14.5):rnd(4,8));
const PAC={esp:46,pede:44,espera:62},pacN=(k,n=0)=>(PAC[k]+n*7)*(1+.12*nl('dec'))*(tRush>0?1.3:1);
const pacZ=(c,k,n)=>{c.pac=c.pacM=pacN(k,n)};
function chega(){const longe=J.g.position.z>3||innerWidth>innerHeight,c=cliente(proxC(),(Math.random()<.5?-1:1)*(longe?rnd(12.5,14.5):rnd(2,7)),RUA);c.falta=[];c.dados=[];c.mr=1;c.menos=0;c.hora=relogio;c.tp=0;c.vel=rnd(3.3,3.9);c.sp=new T.Sprite(balaoI('mesa',0));c.sp.center.set(.5,0);c.sp.position.y=2.55;c.sp.renderOrder=5;c.sp.visible=false;c.g.add(c.sp);GENTE.push(c);
 const s=ESP.length?null:cadeira();if(s&&s!=='suja')vaiMesa(c,s);else{c.fase='esp';pacZ(c,'esp');c.lug=ESP.length;ESP.push(c);c.ir([[-1,RUA],lugEsp(c.lug)])}}
/* mesa limpa mais perto da cozinha; quem espera do lado de fora vai para a que vagar */
function cadeira(){let suja=false;for(const s of SEATS){if(!temM(s.m)||s.quem)continue;if(s.sujo){suja=true;continue}return s}return suja?'suja':null}
function vaiMesa(c,s){const r=raia(s.x),a=c.g.position;s.quem=c;c.lugar=s;c.fase='indo';c.sp.visible=false;c.ir(a.z>13?[[r,RUA],[r,s.z],[s.x,s.z]]:[[r,a.z],[r,s.z],[s.x,s.z]])}
const anda1=(l,f)=>l.forEach((c,i)=>{if(c.lug!==i){c.lug=i;const p=f(i);if(c.rota.length>1)c.rota[c.rota.length-1]=p;else c.ir([p])}});
/* prato e copo na mesa, numa peça só (guardada para repetir) */
const PRT={};function poePrato(s,l,sujo){if(s.pr)loja.remove(s.pr);s.pr=null;if(!l.length)return;const k=[...l].sort().join()+(sujo?'s':'')+s.s;if(!PRT[k]){const M=mont(),c=l.filter(prato_),b=l.filter(t=>!prato_(t)),n=c.length;c.forEach((t,i)=>{const x=n===1?0:(i-(n-1)/2)*(n>2?.44:.5),e=n===1?.62:.48;M.kit(sujo?'plate_dirty':'plate',x,1,n>2&&i===1?-.12*s.s:0,0,e);if(!sujo)M.obj(lanche(t),x,1+.062*e/.62,n>2&&i===1?-.12*s.s:0,0,e*.73)});b.forEach((t,i)=>M.obj(t===6&&sujo?tacaO():lanche(t),(n?(n>1?.58:.44)*-s.s:0)+i*.3,1.02,n>1?.3*s.s:0,0,.5));PRT[k]=M.fim()}
 s.pr=PRT[k].clone();s.pr.position.set(s.x,0,s.z-s.s*.86);loja.add(s.pr)}
/* ---------- anotar o pedido ---------- */
function anotaP(c){if(c.fase!=='pede')return false;const l=LANCHES.map((_,i)=>i).filter(i=>prato_(i)&&temV(i)),ex=EXTRA.filter(i=>temV(i)&&dispo(i)),so3=!l.length;let t=so3?ex[0]||3:l[Math.floor(Math.pow(Math.random(),.8)*l.length)];
 if(!dispo(t)){const o=l.filter(dispo);c.menos=.8;if(o.length||ex.length){flut('Acabou '+LANCHES[t].n.toLowerCase(),c.g.position,3,true);t=o.length?o[Math.floor(Math.random()*o.length)]:ex[0]}else{flut('Acabou tudo',c.g.position,3,true);embora(c,false);avalia(2.4);return true}}
 c.fase='espera';c.falta=[];c.hora=relogio;const q=1+(S.tut>=3&&Math.random()<.35?1:0)+(tem('l1')&&tem('l2')&&Math.random()<.12?1:0);for(let i=0;i<q&&dispo(t);i++)c.falta.push(t);if(prato_(t)&&ex.length&&Math.random()<(ex.length>1?.68:.5))c.falta.push(ex.length>1&&Math.random()<.42?6:ex[0]);
 c.itens=c.falta.slice();const ru=1;c.un=c.itens.reduce((a,i)=>a+Math.round(valor(i)*ru),0);c.vl=c.un*KS();c.ql=c.itens.reduce((a,i)=>a+qualI(i),0)/c.itens.length;pacZ(c,'espera',c.itens.length);toca('pega');voaCom(c);return true}
/* ---------- entregar na mesa ---------- */
function serve1(c,t,p){if(c.ent)return serveE(c,t,p);const i=c.falta.indexOf(t);if(i<0)return false;c.falta.splice(i,1);c.dados.push(t);const s=c.lugar,d=c.dados.slice();voa(esc1(t),V(p.x,1.5,p.z),()=>V(s.x,1.2,s.z-s.s*.86),.2,()=>{if(c.lugar===s&&c.fase!=='sai')poePrato(s,d)});toca('poe');if(!c.falta.length){c.fase='come';c.t=rnd(4.6,7)*(1-.08*nl('mes'));c.sp.visible=false}return true}
/* ---------- pagar e ir embora ---------- */
function vaiPagar(c){const s=c.lugar,r=raia(s.x);s.quem=null;c.lugar=null;s.sujo=1;poePrato(s,c.dados,true);s.gor=cent(c.vl*.1);if(s.gor>0){s.din=nota(s.gor);s.din.scale.setScalar(.62);s.din.position.set(s.x+.43*s.s,1.03,MESAS[s.m][1]);s.din.rotation.y=1.3;loja.add(s.din)}
 c.fase='paga';c.g.position.y=0;c.g.position.z=s.z;c.lug=FILA.length;FILA.push(c);const [x,z]=lugPag(c.lug);c.ir([[r,s.z],[r,z],[x,z]])}
function cobra(c){const v=c.vl,ru=tRush>0;S.cx=cent(S.cx+v);if(S.fi>0){const d=cent(Math.min(S.fi,v*.3,S.cx));S.cx=cent(S.cx-d);S.fi=cent(S.fi-d);anota('i',d);if(S.fi<=0)avisa({tp:'fiado',t:'Fiado pago!'})}S.vend+=c.itens.filter(prato_).length||1;ganhoJ+=v;anota('v',v);S.med.a+=RG.agua.porCliente*KS();for(const t of c.itens)conta('v'+t);conta('at');if(ru){ganhoR+=v;conta('ru',c.itens.length)}
 pintaNotas();if(!JOGS.some(j=>(perto(j.p.g.position,CAIXA[0],CAIXA[1],1.35)||noCx(j.p.g.position))))flut('+'+R$(v),{x:-1.2,y:0,z:1.3},1.9);toca('ok');FILA.splice(FILA.indexOf(c),1);if(S.tut<3&&!SEATS.some(s=>s.sujo))aprendeu();anda1(FILA,lugPag);avalia(cl((c.mr>.45?5:c.mr>.22?4.2:3.4)-c.menos+(c.ql-1)*.6,1,5.4));embora(c,false)}
function embora(c,bravo){const s=c.lugar,a=c.g.position,fim=[xRua(),RUA];c.fase='sai';if(s){if(c.dados.length&&!s.sujo){s.sujo=1;poePrato(s,c.dados,true)}s.quem=null;c.lugar=null;a.y=0;if(Math.abs(a.x-s.x)<.1)a.z=s.z}
 c.ir(a.z>8.8?[[a.x,RUA],fim]:[[s?raia(s.x):1.3,a.z],[s?raia(s.x):1.3,RUA],fim]);c.sp.material=bravo?BRAVO:FELIZ;c.sp.scale.setScalar(bravo?1.05:.85);c.sp.visible=true;c.tsp=bravo?4:2.2}
/* foi embora irritado: diz por quê */
function desiste(c){const m={esp:c.suja?'Mesa suja demais':'Cansou de esperar mesa',pede:'Ninguém anotou',espera:'Demorou demais'}[c.fase];if(c.fase==='esp'){ESP.splice(ESP.indexOf(c),1);anda1(ESP,lugEsp)}c.bravo=c.fase;embora(c,true);avalia(1);toca('ruim');flut(m,c.g.position,4.4,true)}
/* fim do dia: quem ainda está paga ou vai embora sem reclamar */
function fimCli(){for(const c of GENTE.slice())if(c.fase==='paga')cobra(c);else if(c.fase==='come'){vaiPagar(c);cobra(c)}else if(c.fase!=='sai'){if(c.fase==='esp')ESP.splice(ESP.indexOf(c),1);embora(c,false)}}
function passoCli(dt){
 if(S.fase==='fim'&&gest()&&ESP.length)for(const c of ESP.splice(0))embora(c,false);
 const e=ESP[0];if(e&&!e.andando){const s=cadeira();if(s&&s!=='suja'){ESP.shift();vaiMesa(e,s);anda1(ESP,lugEsp)}else e.suja=s==='suja'}
 const k=S.tut<3?.25:1;
 for(const c of GENTE){const ch=c.anda(dt),f=c.fase;
  if(f==='esp'){if(!c.andando)c.olha(Math.PI,dt);c.pac-=dt*k*(c.lug<3?1:.6)}
  else if(f==='indo'&&ch){const s=c.lugar;c.fase='pede';pacZ(c,'pede');c.g.position.set(s.x,0,s.z-s.s*SENTA);c.dir=s.s<0?0:Math.PI;c.g.rotation.y=c.dir}
  else if(f==='pede')c.pac-=dt*k;
  else if(f==='espera'){c.pac-=dt*k;c.tp=c.falta.every(t=>EST[t].q>=contaT(c.falta,t))?c.tp+dt:0}
  else if(f==='come'){c.t-=dt;if(c.t<=0&&FILA.length<PMAX)vaiPagar(c)}
  else if(f==='paga'){if(!c.andando)c.olha(Math.PI,dt)}
  else if(f==='sai'){if(c.tsp>0){c.tsp-=dt;if(c.tsp<=0)c.sp.visible=false}if(ch)c.morto=true}
  if(c.fase==='esp'||c.fase==='pede'||c.fase==='espera'){const h=c.pac/c.pacM;c.mr=Math.min(c.mr,h);c.sp.visible=c.fase!=='esp'||c.lug===0&&!c.andando||h<.3;if(c.sp.visible)poeBalao(c,h>.5?0:h>.22?1:2);if(c.pac<=0)desiste(c)}
  else if(c.fase==='paga'){c.sp.visible=c.lug===0&&!c.andando;if(c.sp.visible)poeBalao(c,0)}
  c.anima(['pede','espera','come'].includes(c.fase)?'Sit_Chair_Idle':c.andando?'Walking_A':'Idle',c.andando?c.vel/2.5:1)}
 if(GENTE.some(c=>c.morto)){for(const c of GENTE)if(c.morto)c.fora();GENTE=GENTE.filter(c=>!c.morto)}}
/* ---------- cozinha: só trabalha com comanda ---------- */
function cozinha(dt){for(const e of EST){if(!e.on)continue;if(!e.c&&pend(e.i)>0&&!noite()&&LANCHES[e.i].r.every(g=>S.est[g]>=KS())){e.c=1;e.t=0;for(const g of LANCHES[e.i].r)S.est[g]-=KS();pintaPrat()}
  if(e.c){e.t+=dt*(1+(e.bo||0));if(e.t>=tempoL(e.i)){e.c=0;e.t=0;e.q++;if(e.i<3)S.med.g+=(e.i?RG.gas.burger:RG.gas.misto)*KS();toca('poe')}}
  e.bo=0;if(e.k!==e.q){e.k=e.q;e.p.poe(Array(Math.min(e.q,6)).fill(e.i))}poeProg(e)}
 pintaCom()}
/* rodinha que enche em cima da estação enquanto o item fica pronto */
const PRG=[];function poeProg(e){if(!e.pg){e.pg=new T.Sprite();e.pg.scale.setScalar(.8);e.pg.center.set(.5,0);e.pg.position.set(e.x,e.x>11?3.45:e.x>6?3:2.05,-6.2);e.pg.renderOrder=6;loja.add(e.pg)}e.pg.visible=!!e.c;if(!e.c)return;const k=Math.min(11,Math.floor(e.t/tempoL(e.i)*12));e.pg.material=PRG[k]||(PRG[k]=new T.SpriteMaterial({map:texC(canv(96,96,g=>{g.fillStyle='rgba(27,20,16,.8)';g.beginPath();g.arc(48,48,46,0,7);g.fill();g.fillStyle='#ffb52e';g.beginPath();g.moveTo(48,48);g.arc(48,48,36,-Math.PI/2,-Math.PI/2+(k+1)/12*Math.PI*2);g.fill()})),depthTest:false,transparent:true}))}
/* ---------- BLOCO C: entregas ----------
   Pedido chega pelo aplicativo Chega Lá (inventado) ou por telefone. A cozinha faz, alguém põe na sacola em cima da bancada, e um motoboy leva.
   Um pedido de entrega usa os mesmos campos do cliente (fase 'espera', falta, itens, pac, lugar), por isso a cozinha e a equipe já sabem servir.
   fases: espera (fazendo) > pronto (na bancada) > mao (sendo levado) > rua > fim */
const EN=RG.entrega,NENT=4,lugE=i=>({x:1+i*.96,z:-1.3,s:0,ent:1}),temEnt=()=>tem('ent'),IDM=['moto1','moto2'],VAGM={moto1:[-3.6,15.25],moto2:[-5.8,15.25],av:[-1.5,15.25]};
let ENT=[],tEnt=8,AVU=null,MOTOG={};
const custoAv=()=>EN.avulso.v*KS(),prontos=()=>ENT.filter(c=>c.fase==='pronto'&&!c.quem).sort((a,b)=>a.pac-b.pac);
const temMoto=()=>IDM.some(naPosto),precisaAv=()=>!AVU&&!temMoto()&&prontos().length>0;
function novaEnt(){const us=ENT.map(c=>c.slot),slot=[0,1,2,3].find(i=>!us.includes(i)),l=LANCHES.map((_,i)=>i).filter(i=>prato_(i)&&temV(i)&&dispo(i));if(slot===undefined||!l.length)return false;
 const lu=lugE(slot),c={ent:1,n:S.npd=(S.npd||0)+1,slot,fase:'espera',falta:[],dados:[],hora:relogio,tp:0,quem:'',lugar:lu,g:{position:V(lu.x,0,-.95)},tel:Math.random()<EN.tel};ENT.push(c);
 const q=1+(Math.random()<.55?1:0)+(Math.random()<.3?1:0);for(let i=0;i<q;i++){const o=l.filter(dispo);if(!o.length)break;c.falta.push(o[Math.floor(Math.random()*o.length)])}const ex=EXTRA.filter(i=>temV(i)&&dispo(i));if(ex.length&&Math.random()<.5)c.falta.push(ex[Math.floor(Math.random()*ex.length)]);
 c.itens=c.falta.slice();const ru=1;c.un=c.itens.reduce((a,i)=>a+Math.round(valor(i)*ru),0);c.pac=c.pacM=84+c.itens.length*9;c.ql=c.itens.reduce((a,i)=>a+qualI(i),0)/c.itens.length;poePeds();toca('pega');return true}
/* sacola de papel com o logo */
const sacolaO=()=>{const g=new T.Group(),a=new T.Mesh(guardaG('sacola',M=>{M.geo(cub(.56,.56,.36,.03),'#c99a63',0,.28,0).geo(cub(.58,.1,.38,.03),'#b98850',0,.56,0).geo(cub(.5,.02,.3,.006),'#fff6e8',0,.615,0);for(const s of[-1,1])M.geo(new T.TorusGeometry(.1,.018,6,12,Math.PI),'#8a5a33',0,.6,s*.13)}),matV),b=new T.Mesh(GEOR.logs||(GEOR.logs=new T.PlaneGeometry(.38,.38)),matLoja);a.castShadow=true;b.position.set(0,.27,.187);g.add(a,b);return g};
function poeSac(c){if(!c.o){c.o=sacolaO();c.o.position.set(c.lugar.x,1.01,-.95);loja.add(c.o)}c.o.scale.y=c.falta.length?.62:1;c.o.visible=c.fase==='espera'||c.fase==='pronto';
 if(c.fase==='pronto'){if(!c.sp){c.sp=new T.Sprite();c.sp.center.set(.5,0);c.sp.renderOrder=6;c.sp.position.y=.7;c.o.add(c.sp)}const h=c.pac/c.pacM;c.sp.visible=!c.quem;c.sp.material=balaoI('sac',h>.4?0:h>.18?1:2);c.sp.scale.setScalar(1.12)}else if(c.sp)c.sp.visible=false}
function serveE(c,t,p){const i=c.falta.indexOf(t);if(i<0)return false;c.falta.splice(i,1);c.dados.push(t);voa(esc1(t),V(p.x,1.5,p.z),()=>V(c.lugar.x,1.3,-.95),.2);toca('poe');if(!c.falta.length){c.fase='pronto';c.tpr=0;toca('ok')}poeSac(c);return true}
const valE=c=>cent((c.un+EN.taxa.v)*KS());let kPeds='';
/* refaz a lista só quando algo muda; tudo=1 também atualiza a paciência (na hora de gravar) */
function poePeds(tudo){const k=ENT.map(c=>c.n+c.fase+c.quem+c.falta.join('.')).join();if(!tudo&&k===kPeds&&S.peds.length===ENT.length)return;kPeds=k;S.peds=ENT.map(c=>({n:c.n,it:c.itens.slice(),fa:c.falta.slice(),un:c.un,v:valE(c),f:c.fase,q:c.quem,p:Math.round(c.pac*10)/10,pm:c.pacM,tel:c.tel?1:0,ql:c.ql,s:c.slot}))}
function validaPeds(l){if(!Array.isArray(l))return[];const r=[],nu=(v,a,m,d)=>Number.isFinite(v)?cl(v,a,m):d,F=['espera','pronto','mao','rua'];for(const o of l){if(r.length>=NENT||!o||typeof o!=='object'||!F.includes(o.f)||!Array.isArray(o.it))continue;const ok=t=>Number.isInteger(t)&&!!LANCHES[t],it=o.it.filter(ok).slice(0,8);if(!it.length||!Number.isFinite(o.un)||o.un<=0||o.un>5000)continue;const so=it.slice(),fa=(Array.isArray(o.fa)?o.fa:[]).filter(x=>{const i=so.indexOf(x);if(i<0)return false;so.splice(i,1);return true}),us=r.map(x=>x.s),s=[o.s,0,1,2,3].find(i=>[0,1,2,3].includes(i)&&!us.includes(i)),pm=nu(o.pm,30,600,100),f=o.f==='espera'&&!fa.length?'pronto':o.f;
 r.push({n:Math.floor(nu(o.n,1,1e9,1)),it,fa:f==='espera'?fa:[],un:o.un,v:nu(o.v,0,1e12,0),f,q:o.q==='av'?'av':'',p:nu(o.p,0,pm,30),pm,tel:o.tel?1:0,ql:nu(o.ql,0,9,1),s})}return r}
/* ao abrir: o que já estava na moto é entregue uma vez e sai da lista; o resto volta para a bancada */
function voltaPeds(){const l=S.peds;S.peds=[];kPeds='';if(!temEnt())return;for(const o of l){const lu=lugE(o.s),c={ent:1,n:o.n,slot:o.s,fase:o.f,falta:o.fa.slice(),dados:[],itens:o.it.slice(),hora:relogio,tp:0,tpr:0,quem:'',lugar:lu,g:{position:V(lu.x,0,-.95)},tel:!!o.tel,un:o.un,ql:o.ql,pac:Math.max(o.p,30),pacM:Math.max(o.pm,30)};for(const t of c.itens)c.dados.push(t);for(const t of c.falta){const i=c.dados.indexOf(t);if(i>=0)c.dados.splice(i,1)}
  ENT.push(c);if(o.f==='mao'||o.f==='rua')entregaE(c,o.q==='av',1);else if(noite())tiraE(c);else if(c.fase==='pronto')poeSac(c)}poePeds(1)}
const tiraE=c=>{if(c.o&&c.o.parent)c.o.parent.remove(c.o);c.fase='fim';ENT=ENT.filter(x=>x!==c)};
/* dinheiro cai direto na conta. Aplicativo, sacola e motoboy saem na hora, no caderno em 'k' */
function entregaE(c,av,abre){const v=valE(c),k=KS();entra(v,'v');if(!c.tel)gasta(cent(v*(EN.app.p+EN.app.online)),'k');gasta(EN.embalagem.v*k,'k');if(!av)gasta(EN.moto.v*k,'k');if(S.fi>0){const d=cent(Math.min(S.fi,v*.3));gasta(d,'i');S.fi=cent(S.fi-d)}
 S.vend+=c.itens.filter(prato_).length;ganhoJ+=v;for(const t of c.itens)conta('v'+t);conta('ent');S.ent.n++;S.ent.v=cent(S.ent.v+v);if(tRush>0){ganhoR+=v;conta('ru',c.itens.length)}toca('din');flut('+'+R$(v),{x:c.lugar.x,y:0,z:-.9},2.1);avalia(cl((c.pac/c.pacM>.12?5:3.8)+(c.ql-1)*.6,1,5.4));tiraE(c);poePeds();if(!abre)gravar()}
function cancelaE(c){tiraE(c);poePeds();S.ent.c++;avalia(2.4);toca('ruim');avisa({tp:'entrega',t:'Entrega cancelada: demorou'})}
function fimEnt(){for(const c of ENT.slice())if(c.fase==='rua'||c.fase==='mao')entregaE(c,c.quem==='av');else tiraE(c);poePeds()}
/* ---------- moto: feita no jogo, no estilo do kit. Aponta para +x ---------- */
const motoG=cr=>guardaG('moto'+cr,M=>{for(const x of[-.66,.66]){M.geo(new T.TorusGeometry(.24,.085,8,20),'#2a2d33',x,.32,0).geo(cil(.13,.13,.1,14),'#c9d3d9',x,.32,0,Math.PI/2);M.geo(cub(.42,.07,.2,.03),cr,x+(x>0?.02:-.04),.62,0,0,0,x>0?-.16:.1)}
 M.geo(cub(.78,.24,.3,.08),'#3a3f47',0,.42,0).geo(cub(.5,.26,.32,.1),cr,.18,.68,0,0,0,.12).geo(cub(.74,.12,.32,.05),'#2a2d33',-.3,.72,0).geo(cil(.045,.045,.66,8),'#c9d3d9',.58,.66,0,0,0,.36).geo(cil(.035,.035,.72,8),'#2a2d33',.44,1.04,0,Math.PI/2).geo(cub(.2,.2,.24,.06),cr,.62,.9,0);
 M.geo(esf(.09,10),'#fff6c9',.73,.9,0,0,0,0,V(.6,1,1),matV).geo(cub(.07,.1,.2,.02),'#d63c35',-.86,.72,0).geo(cub(.5,.05,.34,.02),'#c9d3d9',-.72,.84,0).geo(cub(.5,.5,.52,.05),'#ff7a2f',-.76,1.12,0).geo(cub(.53,.07,.55,.03),'#fff6e8',-.76,1.36,0)});
function fazMoto(id){const cr=id==='av'?'#3f86c4':id==='moto2'?'#1f8f73':'#d63c35',g=new T.Group(),m=new T.Mesh(motoG(cr),matV),s=new T.Mesh(geoP,matSom);m.castShadow=true;s.scale.set(2.3,1,1.1);s.position.y=.02;g.add(m,s);if(id!=='av')for(const z of[-1,1]){const l=new T.Mesh(GEOR.logs||(GEOR.logs=new T.PlaneGeometry(.38,.38)),matLoja);l.position.set(-.76,1.1,z*.268);if(z<0)l.rotation.y=Math.PI;g.add(l)}g.position.set(VAGM[id][0],-.1,VAGM[id][1]);loja.add(g);return MOTOG[id]=g}
const senta=(p,id)=>{const m=MOTOG[id].position;p.sent=1;p.g.position.set(m.x-.2,.13,m.z);p.dir=Math.PI/2;p.g.rotation.y=p.dir};
const poeMao=(p,on)=>{if(on&&!p.sac){p.sac=sacolaO();p.sac.position.set(0,.86,.66);p.g.add(p.sac)}if(p.sac)p.sac.visible=!!on;p.comSac=!!on};
const capM=n=>1+Math.floor(n/2);
/* rotina de quem leva: fica na moto, busca na bancada, sai, entrega e volta. n = nível */
function passoMoto(p,id,dt,n){if(!MOTOG[id])fazMoto(id);const M=MOTOG[id].position,[mx,mz]=VAGM[id],q=p.g.position,av=id==='av';p.sacs=p.sacs||[];
 if(p.fase==='livre'){if(p.sacs.length){p.fase='vaiM';poeMao(p,true);return}
  if(!p.sent){if(!p.andando){if(perto(q,mx,mz-.75,.35))senta(p,id);else p.ir(rotaT(p,mx,mz-.75))}}
  const l=prontos(),es=!av&&naPosto('estq')&&faixaE()>2,c=l.find(c=>!es||c.tpr>14);if(c&&!p.quer){for(const x of l.slice(0,capM(n)))x.quem=id;p.sent=0;q.y=0;q.z=mz-.75;p.fase='busca';p.ir(rotaT(p,c.lugar.x,-.02));}}
 else if(p.fase==='busca'){if(!p.andando){p.olha(Math.PI,dt);if((p.t-=dt)<=0){const l=[];for(const c of ENT)if(c.quem===id&&c.fase==='pronto'){if(av&&saldo()+1e-6<custoAv()*(l.length+1))c.quem='';else l.push(c)}for(const c of l){c.fase='mao';poeSac(c);p.sacs.push(c)}if(l.length&&av){const v=cent(custoAv()*l.length);gastaT(v,'k');if(p.pg)conta_g('Chamou motoboy avulso',v)}poePeds();if(l.length)gravar();p.fase='vaiM';if(l.length)poeMao(p,true);p.ir(rotaT(p,mx,mz-.75));toca('pega')}}else p.t=.35}
 else if(p.fase==='vaiM'){if(!p.andando){poeMao(p,false);p.sacs=p.sacs.filter(c=>c.fase==='mao'||c.fase==='rua');if(!p.sacs.length&&!av){p.fase='livre';return}senta(p,id);for(const c of p.sacs)c.fase='rua';p.fase='sai';p.vm=.4}}
 else if(p.fase==='sai'||p.fase==='chega'){const ent=p.fase==='chega',al=mx-M.x;p.vm=ent?Math.max(.8,Math.min(8.5,al*1.7)):Math.min(10,p.vm+6*dt);M.x+=p.vm*dt;if(ent&&M.x>=mx-.05){M.x=mx;p.fase='livre'}senta(p,id);
  if(!ent&&M.x>Math.max(26,camP.x+24)){p.fase='rua';p.g.visible=MOTOG[id].visible=false;p.t=rnd(15,27)*(1+.35*(p.sacs.length-1))/(1+.09*(n-1))}}
 else if(p.fase==='rua'){if((p.t-=dt)<=0){const k=p.sacs.length;for(const c of p.sacs)if(c.fase==='rua')entregaE(c,av);p.sacs=[];if(av){p.fase='some';return}ganhaXP(id,k);M.x=Math.min(-25,camP.x-24);p.g.visible=MOTOG[id].visible=true;p.fase='chega';senta(p,id)}}
 p.anima(p.sent?'Sit_Chair_Idle':p.andando?'Walking_A':'Idle',p.andando?p.vel/2.6:1)}
function motoboys(dt){for(const id in MOTOG)if(id!=='av'&&!EQ[id]){loja.remove(MOTOG[id]);delete MOTOG[id]}
 for(const id of IDM){const p=EQ[id];if(!p)continue;const casa=foraH(id)||noite();if(MOTOG[id]&&p.fase!=='rua')MOTOG[id].visible=!casa;const a=p.aus;if(ausente(p,id,dt)){if(p.sent){p.sent=0;p.g.position.y=0;if(!a)p.g.position.z=VAGM[id][1]-.75}continue}if(p.g.position.y>0&&!p.sent)p.g.position.y=0;const n=nivT(id);p.vel=3.7*(1+.08*(n-1))*ritmo(id);p.anda(dt);passoMoto(p,id,dt,n)}
 if(AVU){const p=AVU;if(p.esp>0){if((p.esp-=dt)<=0){fazMoto('av');MOTOG.av.position.x=Math.min(-25,camP.x-24);p.g.visible=true;p.fase='chega';senta(p,'av')}}else{p.vel=3.7;p.anda(dt);if(p.fase==='livre'&&!prontos().length&&!p.sacs.length){p.fase='sai';p.vm=.4}passoMoto(p,'av',dt,2);if(p.fase==='some')tiraAv()}}}
function tiraAv(){if(!AVU)return;for(const c of AVU.sacs||[])if(c.fase!=='fim')entregaE(c,true);AVU.fora();AVU=null;if(MOTOG.av){loja.remove(MOTOG.av);delete MOTOG.av}}
function chamaAvulso(){if(!precisaAv()||S.din<custoAv())return false;const p=vesteP(new Pessoa('mage',{},-26,15.2),'av',0,{md:'mage',vi:1});p.g.visible=false;p.fase='esp';p.sacs=[];p.t=0;p.esp=rnd(5,9);AVU=p;toca('ok');avisa({tp:'entrega',t:'O motoboy avulso já vem'});return true}
/* motos voltam para a vaga e as mãos ficam vazias (fim do dia, recarregar) */
function zeraMotos(){for(const id of IDM){const p=EQ[id];if(p){p.sacs=[];p.sent=0;poeMao(p,false);p.g.position.y=0}if(MOTOG[id])MOTOG[id].position.set(VAGM[id][0],-.1,VAGM[id][1])}tiraAv()}
/* estoquista da faixa 3: leva a sacola da bancada até a moto */
levaMoto=function(p,dt){let e=p.lm;if(!e){const m=IDM.map(i=>EQ[i]).find((q,i)=>q&&naPosto(IDM[i])&&q.fase==='livre'&&q.sent&&!q.quer),c=prontos()[0];if(!m||!c)return false;c.quem='estq';e=p.lm={c,m,f:0};p.ir(rotaT(p,c.lugar.x,-.02))}
 p.vel=3.5*(1+.08*(nivT('estq')-1))*ritmo('estq');const ch=p.anda(dt),solta=()=>{poeMao(p,false);p.lm=null};if(e.c.fase==='fim'){solta();return false}
 if(ch&&!e.f){e.f=1;e.c.fase='mao';poeSac(e.c);poeMao(p,true);const id=EQ.moto1===e.m?'moto1':'moto2';p.ir(rotaT(p,VAGM[id][0]+.7,14.3));toca('pega')}
 else if(ch){solta();const ok=IDM.some(i=>EQ[i]===e.m)&&!e.m.aus&&e.m.fase==='livre';if(ok){const id=EQ.moto1===e.m?'moto1':'moto2';e.c.quem=id;e.m.sacs=e.m.sacs||[];e.m.sacs.push(e.c);ganhaXP('estq',2)}else{e.c.quem='';e.c.fase='pronto';poeSac(e.c)}}
 p.anima(p.andando?'Walking_A':'Idle',p.andando?p.vel/2.6:1);return true};
/* quem está mesmo com o pedido: a pessoa existe, não saiu da loja e tem ele na mão, na moto ou indo buscar */
function comQuem(c){const p=c.quem==='av'?AVU:EQ[c.quem];if(!p||p.aus&&p.aus!=='bra')return false;return c.quem==='estq'?!!p.lm&&p.lm.c===c:(p.sacs||[]).includes(c)||c.fase==='pronto'&&p.fase==='busca'}
function soltaE(c){const p=c.quem==='av'?AVU:EQ[c.quem];if(p){if(p.lm&&p.lm.c===c)p.lm=null;if(p.sacs){p.sacs=p.sacs.filter(x=>x!==c);if(p.sacs.length)return volta2(c)}poeMao(p,false)}volta2(c)}
function volta2(c){c.quem='';c.fase='pronto';c.tpr=0;c.pac=Math.max(c.pac,30);poeSac(c)}
function passoEnt(dt){motoboys(dt);if(!temEnt())return;for(const c of ENT)if(c.quem&&!comQuem(c))soltaE(c);poePeds();
 if(S.tut>2&&S.ges>1&&!S.entp&&entraCli()&&(tEnt-=dt)<=0){const m=IDM.filter(tem).length;const cz=1+['chap1','chap2'].filter(naPosto).length+(gerNo()?1:0),fz=ENT.filter(c=>c.fase==='espera').length,at=GENTE.filter(c=>c.fase==='espera').length;/* não entope: conforme a equipe da cozinha */if(fz>=cz||at>cz*3)tEnt=5;else{tEnt=(time().length?1:2.2)*[25,18.5,14][m]*RG.movimento.entrega/(movH()*olho())*(1.5-.1*S.nota)*rnd(.75,1.25)*(tRush>0?.75:1);novaEnt()}}
 for(const c of ENT.slice()){if(c.fase==='espera'||c.fase==='pronto'||c.fase==='mao')c.pac-=dt;if(c.fase==='espera')c.tp=c.falta.every(t=>EST[t].q>=contaT(c.falta,t))?c.tp+dt:0;if(c.fase==='pronto'){c.tpr+=dt;poeSac(c)}if(c.pac<=0&&(c.fase==='espera'||c.fase==='pronto'&&!c.quem))cancelaE(c)}
 if(POAV){const v=precisaAv()&&!(gerNo()&&S.din>=custoAv());POAV.m.visible=v;POAV.falta=v?()=>'Faltam '+R$(Math.ceil(custoAv()-S.din)):null}}
let POAV=null;function montaEnt(){POAV=new Posto({g:'ent',x:2.75,z:.42,s:1.35,T:.5,nome:()=>'Motoboy|avulso',pr:()=>R$(custoAv())+NB+'cada',pode:()=>precisaAv()&&S.din>=custoAv(),faz:()=>chamaAvulso()},loja);POAV.m.visible=false}
/* ---------- gerente: cuida do dia a dia quando está na loja e presta contas à noite ----------
   Cobre posto vazio, chama diarista, conversa com quem está chateado, repõe estoque, chama motoboy avulso e acalma cliente.
   Não contrata, não demite, não dá aumento e não compra melhoria. Nível baixo erra ou paga mais. S.rg = o que ele resolveu hoje [{t,v,n}] */
const gerNo=()=>naPosto('ger')&&!noite(),gerCuida=()=>!!EQ.ger&&!foraH('ger')&&!reb('ger')&&!['sai','fora','dodoi'].includes(EQ.ger.aus),nvG=()=>nivT('ger')-1;
const ERRAG=[.32,.2,.11,.04,0],CAROG=[1.08,1.05,1.02,1,1];
function conta_g(t,v=0){const u=S.rg.find(x=>x.t===t);if(u){u.n++;u.v=cent(u.v+v)}else if(S.rg.length<20)S.rg.push({t,v:cent(v),n:1});ganhaXP('ger',1)}
function gerFalta(id){const e=ficha(id),er=sorte()<ERRAG[nvG()],m=er?1.35:1,v=Math.round(custoD(id)*m),nm=e.nm;if(saldo()-v>=folha()*.5+S.contas.filter(c=>c.d<=S.dia).reduce((a,c)=>a+totC(c),0)&&chamaD(id,m))conta_g(nm+' faltou: diarista'+(er?' (pagou caro)':''),v);else conta_g(nm+' faltou: cobriu o posto')}
/* na abertura: dois do mesmo setor não almoçam juntos */
function gerAlmoco(){for(const [a,b] of[['chap1','chap2'],['caixa','atend'],['moto1','moto2']])if(tem(a)&&tem(b)&&ficha(a).al===ficha(b).al){ficha(b).al=HAL.find(h=>h!==ficha(a).al);conta_g('Acertou o almoço de '+nomeE(b))}if(tem('ger')&&tem('caixa')&&ficha('ger').al===ficha('caixa').al)ficha('ger').al=HAL.find(h=>h!==ficha('caixa').al&&(!tem('atend')||h!==ficha('atend').al))||11}
const vazio=id=>!!EQ[id]&&!naPosto(id)&&EQ[id].aus!=='vem';
function escolheG(){if(S.imp&&S.imp.tp==='r'&&!S.imp.f&&S.imp.id!=='ger'){const q=EQ[S.imp.id];if(q&&q.g.visible&&!['fora','sai','vem'].includes(q.aus)&&q.fase!=='rua')return'fala'}
 const at=vazio('atend'),pd=GENTE.some(c=>c.fase==='pede'),li=GENTE.some(c=>c.fase==='espera'&&c.tp>4)||ENT.some(c=>c.fase==='espera'&&c.tp>4);
 if(FILA.length&&!naPosto('caixa')&&(vazio('caixa')||FILA.length>1))return'caixa';if(at&&(pd||li||SEATS.some(s=>s.sujo&&!s.quem)))return'atend';
 if(['chap1','chap2'].some(vazio)&&!['chap1','chap2'].some(naPosto)&&EST.some(e=>e.c||pend(e.i)>0||e.q>0))return'chap';
 if(CHAO.length&&!naPosto('estq')&&INGR.some((_,i)=>usaV(i)&&S.est[i]<capE()*.3))return'estq';
 if(GENTE.some(c=>!c.calm&&['esp','pede','espera'].includes(c.fase)&&c.pac/c.pacM<.3&&!(c.fase==='pede')))return'calma';if(GENTE.some(c=>c.fase==='pede'&&c.pac/c.pacM<.5))return'atend';if(vazio('caixa'))return'caixa';return''}
let tGer=0;function gerente(dt){const p=EQ.ger;if(!p||ausente(p,'ger',dt)){if(p)p.cob='';return}if(!noite()&&precisaAv()&&S.din>=custoAv()&&chamaAvulso())AVU.pg=1;
 if(p.fase==='livre'&&!p.leva.length&&!p.cx.length&&(tGer-=dt)<=0){tGer=.5;const n=escolheG();if(n!==p.cob){p.cob=n;p.rota=[];p.alvG=null}}
 const v=3.4*(1+.09*nvG())*ritmo('ger'),q=p.g.position;if(p.cob==='atend')return atendente(p,'ger',dt);if(p.cob==='chap')return chapeiro(p,'ger',0,dt);if(p.cob==='estq')return estoqF(p,'ger',dt);
 p.vel=v;p.anda(dt);let faz='Idle';
 if(p.cob==='caixa'){if(!p.andando){if(perto(q,-.7,.2,.3)){p.olha(0,dt);if(tServe>0)faz='Interact'}else p.ir(rotaT(p,-.7,.2))}}
 else if(p.cob==='fala'){const id=S.imp&&S.imp.id,a=id&&EQ[id];if(a&&!p.andando){if(perto(q,a.g.position.x,a.g.position.z,1.6)){p.olha(Math.atan2(a.g.position.x-q.x,a.g.position.z-q.z),dt);faz='Interact';if((p.tF=(p.tF===undefined?1.6:p.tF)-dt)<=0){p.tF=undefined;const er=sorte()<ERRAG[nvG()]*1.2;if(er){ficha(id).hu=Math.min(100,ficha(id).hu+6);S.imp.f=1;const b=EQ[id];if(b.aus==='bra')b.aus='';if(b.bal)b.bal.visible=false;conta_g('Conversou com '+nomeE(id)+', sem sucesso')}else{falaCom(id);if(S.imp)S.imp.f=1;conta_g('Conversou com '+nomeE(id))}p.cob=''}}else p.ir(rotaT(p,a.g.position.x+(a.g.position.x>0?-1:1)*1.1,a.g.position.z))}}
 else if(p.cob==='calma'){let c=p.alvG;if(!c||c.fase==='sai'||c.calm||!GENTE.includes(c)){c=p.alvG=GENTE.filter(c=>!c.calm&&['esp','espera'].includes(c.fase)&&c.pac/c.pacM<.35).sort((a,b)=>a.pac-b.pac)[0];if(!c)p.cob='';else p.ir(rotaT(p,...(c.lugar?juntoDe(c.lugar):[c.g.position.x+1,c.g.position.z])))}else if(!p.andando){c.calm=1;c.pac=Math.min(c.pacM,c.pac+c.pacM*(.22+.06*nvG()));flut('Já vai sair!',q,3);conta_g('Acalmou clientes');p.alvG=null}}
 else if(!p.andando&&!perto(q,p.casa[0],p.casa[1],.4))p.ir(rotaT(p,...p.casa));
 p.anima(p.andando?'Walking_A':faz,p.andando?p.vel/2.6:1)}
const gerCx=()=>gerNo()&&EQ.ger.cob==='caixa'&&perto(EQ.ger.g.position,-.7,.2,.6);
/* promover alguém da equipe com nível 4 ou 5 */
const sfG=id=>{const e=ficha(id),v=salM(id,e);let s=Math.max(1,e.sf);while(s<2&&salM('ger',{n:e.n-2,sf:s})<v)s=cent(s+.01);return s};
const podeProm=()=>time().filter(id=>id!=='ger'&&niv(id)>3&&!foraH(id));
function promove(id){if(tem('ger')||!podeProm().includes(id))return false;const e=Object.assign({},ficha(id)),n=e.n-2,p=EQ[id],sf=sfG(id);if(id==='estq'&&e.fl)S.u.auto=1;if(S.imp&&S.imp.id===id)S.imp=null;if(p.leva.length||p.cx.length)solta1(p);p.fora();delete EQ[id];delete S.c[id];delete S.eqp[id];if(id==='caixa')mcx.visible=true;S.c.ger=true;S.eqp.ger=Object.assign(e,{n,sf,x:0,fx:1,fl:0,hu:Math.min(100,e.hu+25),al:HAL.find(h=>!tem('caixa')||h!==ficha('caixa').al)});ergue('ger');if(noite())some(EQ.ger);toca('compra');avisa({tp:'equipe',id:'ger',t:e.nm+' agora é gerente'});gravar();return true}
const linhaG1=()=>{const n=S.rg.reduce((a,u)=>a+u.n,0),b=el('button','rg1');b.append(el('span','','Gerente resolveu '+n+(n===1?' coisa':' coisas')),el('b','','Ver tudo'));b.setAttribute('aria-expanded',false);b.onclick=()=>{b.replaceWith(linhasG(20));toca('ok');roMais()};return b};
const linhasG=(mx=6)=>{const r=el('div','qd rg');r.append(el('b','rgt','O gerente resolveu'));for(const u of S.rg.slice(0,mx)){const d=el('div');d.append(el('span','',u.t+(u.n>1?' ('+u.n+')':'')),el('b','',u.v?R$(u.v):''));r.append(d)}return r};
/* ---------- comandas penduradas no vidro ---------- */
let comG=null,kCom='';const COMN=7,comX=i=>-2.6+i*1.01;
function montaCom(){const c=canv(1024,128,()=>{});comG=chapa(8.1,1.01,matT(c,1,1,true,{transparent:true,depthWrite:false}),.95,1.62,-1.02,-.42);comG.renderOrder=4;loja.add(comG);kCom='-'}
function pintaCom(){const l=[...GENTE,...ENT].filter(c=>c.fase==='espera'&&!c.voa).sort((a,b)=>a.hora-b.hora).slice(0,COMN),k=l.map(c=>{const h=c.pac/c.pacM;return(c.ent?'e':'')+c.falta.join('')+'|'+(h>.5?0:h>.22?1:2)}).join();if(k===kCom||!comG)return;kCom=k;const cv=comG.material.map.image,g=cv.getContext('2d');g.clearRect(0,0,1024,128);
 l.forEach((c,i)=>{const h=c.pac/c.pacM,r=resumo(c.falta),x=6+i*127;g.fillStyle='#fffdf6';rr(g,x,2,118,124,10);g.fill();g.fillStyle=CORB[h>.5?0:h>.22?1:2];rr(g,x,2,118,22,10);g.fill();g.fillRect(x,14,118,10);if(c.ent){g.fillStyle='#c99a63';rr(g,x+36,0,46,24,5);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(x+59,9,9,Math.PI,0);g.stroke()}const w=r.b?60:r.q>1?80:92,y=r.b&&r.q>1?25:26+(98-w)/2;g.drawImage(ICO[r.t],x+(r.b||r.q>1?1:13),y,w,w);if(r.b)g.drawImage(ICO[r.b],x+57,y,60,60);if(r.q>1){g.fillStyle='#33211a';g.font='800 44px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText(r.q,x+(r.b?59:96),r.b?105:80)}});comG.material.map.needsUpdate=true}
function voaCom(c){c.voa=1;const m=new T.Sprite(balaoI('nota',0));m.scale.setScalar(.8);const i=GENTE.filter(x=>x.fase==='espera'&&x!==c).length;voa(m,V(c.g.position.x,2,c.g.position.z),()=>V(comX(Math.min(i,COMN-1)),1.6,-1),.45,()=>{c.voa=0})}
/* ---------- portas do vidro: abrem sozinhas ---------- */
let PTS=[];function montaPortas(){const c=[ '#fff1da','#5f9cc6','#d9483b','#b9c4cb','#d9ae55'][nl('equ')];for(const p of PTS)descarta(p.g);PTS=[-1,1].map(s=>{const M=mont();M.geo(cub(1.62,.1,.08,.03),c,0,1.98,0).geo(cub(1.62,.16,.08,.03),c,0,.1,0);for(const q of[-1,1])M.geo(cub(.09,1.95,.08,.03),c,q*.77,1,0);M.geo(cub(1.5,1.8,.03,.008),'#c4ecf8',0,1.05,0,0,0,0,1,matGl);M.geo(cub(.05,.4,.14,.02),'#ff7a2f',-s*.58,1.05,0);const g=M.fim();g.position.set(s*5,0,-1.5);loja.add(g);return{g,s,k:0}})}
function passoPortas(dt){for(const p of PTS){const ab=[...JOGS.map(j=>j.p),...Object.values(EQ),...SAINDO].some(q=>q.g.visible&&Math.abs(q.g.position.x-p.s*5)<1.1&&Math.abs(q.g.position.z+1.5)<1.5);const k=cl(p.k+(ab?1:-1)*dt*5,0,1);if(k!==p.k){p.k=k;p.g.position.x=p.s*(5-1.5*k*k*(3-2*k))}}}
/* ---------- caminhos da equipe, sempre pelas portas ---------- */
const naCoz=z=>z<-1.6;
function rotaT0(p,x,z){const a=p.g.position,r=[];if(naCoz(a.z)&&naCoz(z))return[[x,z]];
 if(naCoz(a.z)){const d=x>=0?5:-5,l=raia(x);r.push([d,-3.9],[d,-.2],[l,-.2],[l,z],[x,z]);return r}
 const l0=raia(a.x),po=Math.abs(a.x)>4.3&&a.z<.3;if(po&&naCoz(z))return[[Math.sign(a.x)*5,-3.9],[x,z]];if(po)r.push([a.x,-.2],[l0,-.2]);if(naCoz(z)){const d=a.x>=0?5:-5;r.push([l0,a.z],[l0,-.2],[d,-.2],[d,-3.9],[x,z]);return r}
 const l=raia(x),az=po?-.2:a.z;r.push([l0,az]);if(l!==l0){const q=az>.3&&az<2.3?2.4:az;r.push([l0,q],[l,q])}r.push([l,z],[x,z]);return r}
const juntoDe=s=>s.ent?[s.x,-3.2]:[s.x-Math.sign(s.x)*.95,s.z];
/* escolhe um cliente com tudo pronto e que ninguém está servindo */
function tarefa(p,lim){const liv=EST.map(e=>e.q);for(const k in EQ){const q=EQ[k];if(q!==p&&q.ent)for(const t of q.ent.t)liv[t]--}
 for(const c of [...GENTE,...ENT].filter(c=>c.fase==='espera'&&!Object.values(EQ).some(q=>q!==p&&q.ent&&q.ent.c===c)).sort((a,b)=>a.hora-b.hora)){const f=c.falta.slice();for(const j of JOGS)for(const t of j.p.leva){const i=f.indexOf(t);if(i>=0)f.splice(i,1)}if(!f.length)continue;const l=[];const v=liv.slice();for(const t of f)if(l.length<lim&&v[t]>0){v[t]--;l.push(t)}l.sort((a,b)=>LANCHES[b].x-LANCHES[a].x);if(l.length===Math.min(lim,f.length)||(l.length&&c.pac/c.pacM<.35))return{c,t:l}}return null}
const larga=p=>{for(const t of p.leva)EST[t].q++;p.poe([])};
/* leva da cozinha à mesa. Devolve true enquanto estiver ocupado com isso */
function garcom(p,id,dt){const e=p.ent;if(!e)return false;const vivo=e.c.fase==='espera'&&e.c.lugar;
 if(p.fase==='busca'){if(!vivo&&!p.leva.length){p.ent=null;p.fase='livre';p.rota=[];return false}if(p.andando)return true;p.olha(Math.PI,dt);p.t-=dt;if(p.t>0)return true;const t=e.t[0];if(t===undefined){p.fase='leva';if(vivo)p.ir(rotaT(p,...juntoDe(e.c.lugar)));return true}
  if(EST[t].q>0&&Math.abs(p.g.position.x-EST[t].x)<.8){EST[t].q--;p.poe([...p.leva,t]);e.t.shift();p.t=.22;const n=e.t[0];if(n!==undefined&&n!==t)p.ir(rotaT(p,EST[n].x-.3,-5.05))}else if(EST[t].q>0)p.ir(rotaT(p,EST[t].x-.3,-5.05));else e.t.shift();return true}
 if(p.fase==='leva'){if(!vivo||!p.leva.length){if(p.leva.length)larga(p);p.ent=null;p.fase='livre';return false}if(p.andando)return true;const s=e.c.lugar,q=p.g.position;p.olha(Math.atan2(s.x-q.x,s.z-s.s*.6-q.z),dt);p.t-=dt;if(p.t>0)return true;const i=p.leva.findIndex(t=>e.c.falta.includes(t));if(i<0){larga(p);p.ent=null;p.fase='livre';return false}const l=p.leva.slice(),t=l.splice(i,1)[0];p.poe(l);serve1(e.c,t,q);ganhaXP(id,.6);p.t=.18;return true}
 p.ent=null;return false}
function comecaEnt(p,e){p.ent=e;p.fase='busca';p.t=0;p.ir(rotaT(p,EST[e.t[0]].x-.3,-5.05))}
/* ---------- equipe ---------- */
function equipe(dt){
 for(const p of SAINDO.slice()){p.vel=3.9;p.anima('Walking_A',1.5);if(p.anda(dt)){p.fora();SAINDO.splice(SAINDO.indexOf(p),1)}}
 const k=EQ.caixa;if(k&&!ausente(k,'caixa',dt)){k.olha(0,dt);k.anima(tServe>0?'Interact':'Idle',1.3)}mcx.visible=!naPosto('caixa')&&!noite()&&!gerCx();
 /* chapeiro: cozinha junto (mais rápido) e, com prato esperando, leva à mesa */
 ['chap1','chap2'].forEach((id,n)=>{const p=EQ[id];if(!p||ausente(p,id,dt))return;chapeiro(p,id,n,dt)});
 const a=EQ.atend;if(a&&!ausente(a,'atend',dt))atendente(a,'atend',dt);gerente(dt)}
function chapeiro(p,id,n,dt){p.vel=3.2*(1+.12*ef(id))*ritmo(id);p.anda(dt);const lim=2+Math.round(ef(id)*.8),ot=EQ[n?'chap1':'chap2'];
  if(p.fase==='coz'){const e=EST[p.alvo];if(!p.andando){p.olha(Math.PI,dt);if(e.c){e.bo=Math.max(e.bo||0,(.7+.22*ef(id))*ritmo(id));p.fez=1}}if(!e.c&&!pend(e.i)&&!p.andando){if(p.fez)ganhaXP(id,1);p.fez=0;p.fase='livre'}else if((p.tz=(p.tz||0)-dt)<=0){p.tz=.5;const t=tarefa(p,lim);if(t&&!naPosto('atend')&&!e.c||t&&t.c.tp>5){p.fez=0;comecaEnt(p,t)}}}
  else if(p.fase==='livre'){const f=EST.filter(e=>e.on&&(e.c||pend(e.i)>0)&&!(ot&&ot.fase==='coz'&&ot.alvo===e.i)).sort((a,b)=>pend(b.i)-pend(a.i))[0],t=tarefa(p,lim);if(t&&(!f||!naPosto('atend')||t.c.tp>3))comecaEnt(p,t);else if(f){p.fase='coz';p.alvo=f.i;p.ir(rotaT(p,f.x-.45+n*.9,-5.05))}else if(!p.andando&&!perto(p.g.position,p.casa[0],p.casa[1],.3))p.ir(rotaT(p,...p.casa))}
  else garcom(p,id,dt);
  p.anima(p.andando?'Walking_A':p.fase==='coz'?'Interact':'Idle',p.andando?p.vel/2.6:1.2)}
function atendente(a,id,dt){a.vel=3.4*(1+.12*ef(id))*ritmo(id);a.anda(dt);const pp=a.g.position;
  if(a.fase==='livre'){const di=s=>Math.hypot(s.x-pp.x,s.z-pp.z),pd=GENTE.filter(c=>c.fase==='pede').sort((x,y)=>x.pac-y.pac+(di(x.lugar)-di(y.lugar))*1.5)[0],sj=SEATS.filter(s=>s.sujo&&!s.quem).sort((x,y)=>di(x)-di(y))[0],t=tarefa(a,2+Math.round(ef(id)*.6));
   if(pd&&!(t&&t.c.tp>6)){a.alvo=pd;a.fase='vai';a.ir(rotaT(a,...juntoDe(pd.lugar)))}else if(sj&&(ESP.length||!t)){a.alvo=sj;a.fase='vai';a.ir(rotaT(a,...juntoDe(sj)))}else if(t)comecaEnt(a,t);else if(!a.andando&&!perto(pp,a.casa[0],a.casa[1],.3))a.ir(rotaT(a,...a.casa))}
  else if(a.fase==='vai'){const al=a.alvo;if(al.g?al.fase!=='pede':!al.sujo){a.fase='livre';a.rota=[]}else if(!a.andando){a.fase=al.g?'anota':'limpa';a.t=(al.g?.8:1.6)*Math.pow(.82,ef(id))/ritmo(id)}}
  else if(a.fase==='anota'){const c=a.alvo;a.olha(Math.atan2(c.g.position.x-pp.x,c.g.position.z-pp.z),dt);a.t-=dt;if(a.t<=0||c.fase!=='pede'){if(anotaP(c))ganhaXP(id,.35);a.fase='livre'}}
  else if(a.fase==='limpa'){const s=a.alvo;a.olha(Math.atan2(s.x-pp.x,MESAS[s.m][1]-pp.z),dt);a.t-=dt;if(a.t<=0||!s.sujo){const g=cent(limpaLugar(s)/2);if(g){S.cx=cent(S.cx+g);conta('gor',g);anota('g',g);pintaNotas();flut('+'+R$c(g),{x:s.x,y:0,z:s.z},1.9)}ganhaXP(id,.6);a.fase='livre'}}
  else garcom(a,id,dt);
  a.anima(a.andando?'Walking_A':a.fase==='limpa'||a.fase==='anota'?'Interact':'Idle',a.andando?a.vel/2.6:1.4)}
/* ---------- mãos de quem joga: pegar pronto, anotar, entregar ---------- */
function maosJ(j,dt,p){const J=j.p;j.tPega-=dt;j.tPoe-=dt;
 if(J.cx.length)j.tPega=.1;
 if(j.tPega<=0&&p.z<-3.6)for(const e of EST){if(!e.on||!perto(p,e.x,-5.2,1.35))continue;
  if(e.q>0&&J.leva.length<cap(j)&&querT(e.i)>contaT(J.leva,e.i)){e.q--;const l=[...J.leva,e.i];j.tPega=.14;voa(esc1(e.i),V(e.x,1.4,-6.3),()=>V(p.x,1.3+l.length*.35,p.z),.2);J.poe(l);toca('pega');break}
  /* sobrou na mão porque o cliente desistiu: volta para a cozinha e serve ao próximo */
  const i=J.leva.findIndex(t=>naMao(t)>querT(t));if(i>=0){const l=J.leva.slice(),t=l.splice(i,1)[0];J.poe(l);EST[t].q++;j.tPega=.2;toca('poe');break}}
 if(J.leva.length&&j.tPoe<=0&&p.z<.6)for(const c of ENT){if(c.fase!=='espera'||Math.abs(p.x-c.lugar.x)>1.3||!(p.z<-2.6&&p.z>-3.9||p.z>-.7&&p.z<.5))continue;const i=J.leva.findIndex(t=>c.falta.includes(t));if(i>=0){const l=J.leva.slice(),t=l.splice(i,1)[0];J.poe(l);serve1(c,t,p);j.tPoe=.16;break}}
 if(p.z<-1)return;
 if(j.tPoe<=0)for(const c of GENTE){if(c.fase!=='pede'&&c.fase!=='espera'||!perto(p,c.lugar.x,c.lugar.z,1.75))continue;
  if(c.fase==='pede'){if(J.cx.length)continue;if(anotaP(c))S.an++;j.tPoe=.3;break}
  const i=J.leva.findIndex(t=>c.falta.includes(t));if(i>=0){const l=J.leva.slice(),t=l.splice(i,1)[0];J.poe(l);serve1(c,t,p);j.tPoe=.16;break}}}
/* ---------- primeiros passos: o texto e a seta seguem o que está acontecendo ---------- */
const altB=()=>deit()?4.85:4.35;
function passo1(){const p=J.g.position,m=c=>[c.lugar.x,c.lugar.z,altB()],es=GENTE.find(c=>c.fase==='espera'),lv=GENTE.find(c=>c.fase==='espera'&&J.leva.some(t=>c.falta.includes(t))),sj=SEATS.find(s=>s.sujo&&!s.quem),pd=GENTE.find(c=>c.fase==='pede'),pr=es&&EST.find(e=>e.q>0&&es.falta.includes(e.i));
 if(lv)return['Leve o lanche até a mesa',m(lv)];if(FILA.length&&!FILA[0].andando)return['Receba no caixa: fique no círculo',[CXC[0],CXC[1],.6]];if(FILA.length)return['O cliente vai pagar no caixa',[CXC[0],CXC[1],.6]];if(pd)return['Chegue perto para anotar o pedido',m(pd)];if(pr)return['O lanche ficou pronto: pegue na cozinha',[pr.x,-6.2,2.3]];if(sj)return['Limpe a mesa e pegue a gorjeta',[sj.x,sj.z,1.6]];if(es)return['A cozinha está fazendo o lanche',null];if(GENTE.some(c=>c.fase==='come'))return['O cliente está comendo',null];return[S.vend>0?'Espere o próximo cliente':'Loja pronta: espere o primeiro cliente',null]}
function aprendeu(){S.tut=3;fazPads();recado('Você aprendeu! Agora faça a loja crescer');gravar()}
function avalia(n){S.nota=cl(S.nota+(n-S.nota)*.07,1,5)}
/* a pilha do caixa é uma peça só, que troca conforme junta: notas soltas e depois maços com cinta */
function pintaNotas(){const n=S.cx<=0?0:cl(Math.ceil(S.cx/(20*mult())),1,40);if(n===nNotas&&notas.children.length===(n?1:0))return;nNotas=n;while(notas.children.length)notas.remove(notas.children[0]);if(n){const g=pilhaN(n);g.traverse(o=>o.castShadow=false);notas.add(g)}}
function ganha(v,p){S.din=cent(S.din+v);flut('+'+R$c(v),p,S.mar.dono?4.6:3.6);toca('din');const d=$('din');d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')}
/* ---------- textos que sobem ---------- */
const FL=[];
function flut(t,p,y,ruim){if(FL.length>9)FL.shift().e.remove();const e=document.createElement('div');e.className='fl'+(ruim?' r':'');e.textContent=t;$('hud').append(e);FL.push({e,p:V(p.x,(p.y||0)+y,p.z),t:0})}
/* ---------- passo do jogo ---------- */
const perto=(p,x,z,r)=>{const a=p.x-x,b=p.z-z;return a*a+b*b<r*r};
let joy={x:0,z:0};
function caixaCol(p,x0,x1,z0,z1){const r=.42,a=x0-r,b=x1+r,c=z0-r,d=z1+r;if(p.x>a&&p.x<b&&p.z>c&&p.z<d){const e=[p.x-a,b-p.x,p.z-c,d-p.z],m=Math.min(...e);if(m===e[0])p.x=a;else if(m===e[1])p.x=b;else if(m===e[2])p.z=c;else p.z=d}}
function roda(p,x,z,r){const a=p.x-x,b=p.z-z,d=Math.hypot(a,b);if(d<r){if(d<.01){p.z=z+r;return}p.x=x+a/d*r;p.z=z+b/d*r}}
/* cada pessoa jogando: boneco, comando, mãos e tempos dela. Hoje é uma; a loja (S) não sabe quantas são */
const novoJog=joy=>({p:null,joy,pad:null,po:null,tPega:0,tPoe:0,tLimpa:0,tPad:0,tTx:0,tCx:0,tDeixa:0,tCheio:0,tPo:0,fPo:false,tPar:0}),JOGS=[novoJog(joy)];
/* por onde dá para andar: retângulos que se encostam; fora deles volta para o ponto mais perto */
const AREAS=()=>{const a=[[-5.55,5.55,-5.4,8.6],[-7.5,7.5,8.6,13.4],...AREAR];if(temEsc())a.push([-7.2,-5.5,PORTA[0]+.38,PORTA[1]-.38],[-12,-6.95,-5.75,-1.4]);if(temAnx())a.push([5.3,7.2,PORTA[0]+.38,PORTA[1]-.38],[6.95,12.55,-5.4,-1.4]);return a};
function prende(p){let m=1e9,bx=0,bz=0;for(const [a,b,c,d] of AREAS()){const x=cl(p.x,a,b),z=cl(p.z,c,d),q=(x-p.x)**2+(z-p.z)**2;if(q<m){m=q;bx=x;bz=z}}p.x=bx;p.z=bz}
function jogador(dt){for(const j of JOGS)passoJog(j,dt)}
function passoJog(j,dt){const J=j.p,joy=j.joy,p=J.g.position,v=5*(1+.11*nv('tenis'))*agil(),m=Math.hypot(joy.x,joy.z),f=m>1?1/m:1;J.mov=m>.12;
 if(J.mov){p.x+=joy.x*f*v*dt;p.z+=joy.z*f*v*dt;J.olha(Math.atan2(joy.x,joy.z),dt);J.anima('Running_A',.75+.5*Math.min(1,m)*(v/5))}else J.anima('Idle');
 if(nl('dec'))for(const s of[-1,1]){roda(p,s*5.55,3.95,.72);roda(p,s*5.55,7.35,.72);if(nl('dec')>1)roda(p,s*5.6,5.9,.6)}
 const nf=nl('fac');if(nf){const x1=nf>3?7.5:6.65,z1=[0,8.42,8.84,9.6,9.6][nf];caixaCol(p,3.6,x1,7.95,z1);caixaCol(p,-x1,-3.6,7.95,z1)}if(CHAO.length)caixaCol(p,2.5,2.5+Math.ceil(CHAO.length/3)*.92,12.8,14.3);
 caixaCol(p,-4,4,-2.6,-.56);caixaCol(p,-1.55,.15,1,1.72);MESAS.forEach((q,i)=>{if(temM(i))roda(p,q[0],q[1],1.12)});
 prende(p);bateRua(p);
 caixasJ(j,dt,p);
 maosJ(j,dt,p);
 // dinheiro
 if(S.cx>0&&(perto(p,CAIXA[0],CAIXA[1],1.35)||noCx(p))){const v=S.cx;S.cx=0;for(let i=0;i<Math.min(7,nNotas);i++)voa(nota(v/4),V(-1.35+rnd(-.2,.2),1.2+i*.1,1.2),()=>V(p.x,1.4,p.z),.22+i*.04);pintaNotas();ganha(v,p)}
 // gorjeta e limpeza
 j.tLimpa-=dt;if(j.tLimpa<=0)for(const s of SEATS)if((s.sujo||s.gor)&&!s.quem&&perto(p,s.x,s.z,1.75)){const g=limpaLugar(s);if(g){conta('gor',g);anota('g',g);voa(nota(),V(s.x,1.2,s.z),()=>V(p.x,1.4,p.z));ganha(g,p)}else toca('poe');j.tLimpa=.3;break}
 // comprar
 let dentro=null;for(const q of PADS)if(Math.abs(p.x-q.c.x)<(q.c.s||2.1)/2&&Math.abs(p.z-q.c.z)<(q.c.s||2.1)/2)dentro=q;
 if(dentro!==j.pad){if(j.pad){j.pad.av=false;if(PADS.includes(j.pad))j.pad.pinta()}j.pad=dentro;j.tPad=j.fal=0;}
 if(dentro&&!J.mov){j.tPad+=dt;if(j.tPad<=.8){if((j.tTx-=dt)<=0){j.tTx=.07;dentro.pinta(j.tPad/.8)}}else{const c=dentro.c,P=preco(c),pg=S.c[c.id]||0,q=Math.min(P-pg,S.din,Math.max(P/1.1*dt,1*dt*30));if(P-pg<=.001)compra(c,j);else if(j.fal||S.din<P-pg-.001){if(!j.fal){j.fal=1;dentro.pinta();recado('Faltam '+R$(Math.ceil(P-pg-S.din)))}else if(j.fal<2&&S.din>=P-pg-.001){j.fal=2;recado('Saia e volte para comprar')}}else if(q>0){S.din-=q;anota('x',q);S.c[c.id]=pg+q;j.tTx-=dt;if(j.tTx<=0){j.tTx=.07;dentro.pinta();if(Math.random()<.7)voa(nota(),V(p.x,1.2,p.z),()=>V(c.x+rnd(-.4,.4),.1,c.z+rnd(-.4,.4)),.25);toca('pega')}if(P-S.c[c.id]<=.001)compra(c,j)}}}
 passoPosto(j,dt);vePlaca(j,dt);vaiFalar(j,dt);
}
const esc1=t=>{const m=lanche(t);m.scale.setScalar(.6);return m};

function limpaLugar(s){const g=s.gor;if(s.sujo)conta('lim');s.sujo=0;s.gor=0;if(s.pr){loja.remove(s.pr);s.pr=null}if(S.tut<3&&S.vend>0)aprendeu();if(s.din){loja.remove(s.din);s.din=null}return g}
function compra(c,j){if(c.id==='filial'){S.c.filial=preco(c);if(!j.pad||j.pad.av)return;j.pad.av=true;{const y=Math.ceil(acertoL()+pisoL()-saldo());if(y>0){aviso('Falta fechar as contas','Para sair daqui: '+R$(Math.ceil(acertoL()))+' de acerto e '+R$(pisoL())+' para começar a outra. O que você já pagou continua valendo.','Faltam'+NB+R$(y),gravar,'Entendi');return}}aviso('Abrir a loja '+(S.loja+1)+'?','Vão junto: dinheiro, uniformes, marca, escritório e suas melhorias. O resto começa do zero. O que estava separado fica com a loja antiga.'+(acertoL()>=1?' Acerto de contas: '+R$(Math.ceil(acertoL()))+'.':'')+(S.fi>0?' O fiado de '+R$c(S.fi)+' vai junto.':''),'Movimento'+NB+'x2',()=>{const u=nv('unif'),sb=cent(saldo()-acertoL());if(sb<pisoL())return;S.arq=[...S.arq,{loja:S.loja,ha:S.ha}].slice(-20);S.ha=ha0();S.hl=[];S.hist=[];S.loja++;S.c={};S.u=u?{unif:u}:{};S.din=Math.floor(sb);S.cx=0;S.renda=0;S.nota=4.5;S.est=INGR.map(()=>0);S.cxs=INGR.map(()=>0);S.par={};S.pre=[];S.rg=[];S.ent={n:0,v:0,c:0};S.peds=[];S.npd=0;S.lo={};S.met=[];S.eqp={};S.cand={};S.contas=[];S.med={l:0,a:0,g:0,v:0};S.kw={};S.res=0;S.ac=ac0();S.pot=pot0();S.vm={v:0,d:0};S.v12=[];S.mv=0;S.a13=0;S.ud=null;S.fin=fin0();S.s0=saldo();S.hd=0;S.fase='dia';S.dc=0;S.imp=null;joy.x=joy.z=0;monta();gravar();toca('compra')},'Abrir','Depois');return}
 const esc0=temEsc();S.c[c.id]=true;ergue(c.id,true);toca('compra');S.din=cent(S.din);{const q={l1:[0,1],l2:[3,4],beb:[6],piz:[7,2,4],esf:[7,1],sor:[8]}[c.id];if(q)pede(INGR.map((_,i)=>q.includes(i)?1:0),true)}if(c.id==='m1'&&!esc0){refaz('par');montaEsc(true);montaQuaL();pintaQuadro()}flut(c.n+'!',{x:c.x,y:0,z:c.z},2.4);for(const q of JOGS)q.pad=null;fazPads();gravar();marca()}

let tFal=0;
let parado=0;const PP={x:0,z:0};let apD=0;function aperto(){if(apD===S.dia||S.hd<6||S.fase!=='dia'||!$('avi').hidden||!$('gav').hidden)return;apD=S.dia;const h=S.hist.filter(x=>Number.isFinite(x.b)&&x.d<S.dia).slice(-3);if(!h.length||!time().length||S.avs.some(a=>a.tp==='aperto'&&a.d>S.dia-7))return;
 const eq=eqDia(),sb=Math.max(0,h.reduce((a,x)=>a+x.v+x.g-x.i-(x.k||0),0)/h.length),ct=casaDia();if(h.length<2||sb>=(eq+ct)*.95||saldo()>(eq+ct)*20)return;avisa({tp:'aperto',t:sb<eq?'A equipe custa mais do que a loja vende':'A loja vende pouco para pagar tudo',x:'Por dia sobram '+R$(sb)+' das vendas. Equipe e contas custam '+R$(eq+ct)+'. Atenda junto, melhore a loja ou fique com menos gente.',dec:1,ac:[['equipe','Ver a equipe'],['ok','Depois']]})}
function passo(dt){relogio+=dt;aperto();{const p=J.g.position;if(Math.hypot(p.x-PP.x,p.z-PP.z)>.5){PP.x=p.x;PP.z=p.z;parado=0}else parado+=dt}jogador(dt);equipe(dt);estoquista(dt);passoCam(dt);passoRush(dt);passoDia(dt);pintaPostos(dt);if(temEsc()&&!S.vis)tVisE+=dt;if((tFal-=dt)<=0){tFal=.25;pintaFalta()}if((naPosto('estq')&&faixaE()>1||gerNo())&&!noite()&&(tAuto-=dt)<=0){tAuto=3;pedeSo()}
 cozinha(dt);passoEnt(dt);passoPortas(dt);passoPre(dt);
 // chegada
 tCheg-=dt;if(tCheg<=0){const lug=2*MESAS.filter((_,i)=>temM(i)).length,base=Math.min(8.5,1.2+30/lug)*(tem('letra')?.92:1);tCheg=base*RG.movimento.intervalo/(movH()*olho())*(1.45-.09*S.nota)*rnd(.8,1.2)*(1-.05*nl('fac'))*(1-.025*nv('unif'))*(tRush>0?.55:1);if(ESP.length<Math.min(EMAX,1+MESAS.filter((_,i)=>temM(i)).length)&&entraCli()&&temAlgo()&&(S.tut>2||GENTE.length<1))chega()}
 // atendimento
 const f=FILA[0],naCx=JOGS.some(j=>noCx(j.p.g.position)),gc=!naPosto('caixa')&&gerCx(),serv=naPosto('caixa')||naCx||gc,qc=gc?'ger':'caixa';
 if(f&&!f.andando&&serv){tServe+=dt;const L=naCx?.5:1.3*Math.pow(.82,ef(qc))/ritmo(qc);if(tServe>=L){tServe=0;cobra(f);if(!naCx)ganhaXP(qc,gc?.2:1)}}else tServe=0;
 passoCli(dt);
 tSalva+=dt;if(tSalva>=5){tSalva=0;gravar()}
 if(entraCli())tRenda+=dt;if(tRenda>=20){S.renda=S.renda?S.renda*.7+ganhoJ/tRenda*.3:ganhoJ/tRenda;tRenda=0;ganhoJ=0}
}
/* ---------- desenho ---------- */
let camX=0;const camP=V(0,0,-2.6),alvoC=V(0,0,0);
function enfeita(dt,dv=dt){for(const p of[...GENTE,...Object.values(EQ),J])p.mexe(dt);for(const p of SAINDO)p.mexe(dt);if(AVU)AVU.mexe(dt);if(CONT)CONT.mexe(dt);{const r=genteRua();for(const p of r)if(!p.mq)p.mexe(dt);sombras([...GENTE,...Object.values(EQ),...JOGS.map(j=>j.p),...SAINDO,CONT,AVU,...r])}brilhos(dv);luz(dv);
 for(let i=VOOS.length-1;i>=0;i--){const v=VOOS[i];v.t+=dt;const k=Math.min(1,v.t/v.T),b=v.para();v.o.position.lerpVectors(v.de,b,k);v.o.position.y+=Math.sin(k*Math.PI)*.7;if(k>=1){C.remove(v.o);VOOS.splice(i,1);v.fim&&v.fim()}}
 for(let i=SURGE.length-1;i>=0;i--){const s=SURGE[i];s.t+=dv/.4;const k=Math.min(1,s.t);s.g.scale.setScalar(s.g.userData.e*(1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2)));if(k>=1){SURGE.splice(i,1);R.shadowMap.needsUpdate=true;s.fim&&s.fim()}}
 for(let i=CRESCE.length-1;i>=0;i--){const s=CRESCE[i];s.t+=dv/.55;const k=Math.min(1,s.t);s.g.scale[s.e]=s.e==='x'?Math.max(.02,1-Math.pow(1-k,3)):Math.max(.02,1+2.1*Math.pow(k-1,3)+1.1*Math.pow(k-1,2));if(s.v&&(s.e==='x'?k>=1:k>.12)){descarta(s.v);s.v=null}if(k>=1){CRESCE.splice(i,1);R.shadowMap.needsUpdate=true}}
 const p=J.g.position;{const a=Math.abs(p.x),k=cl((a-5.6)/3.4,0,1);camX=Math.sign(p.x)*(Math.min(2.6,a*.62)+(a-2.6)*k*(a>2.6))}alvoC.set(camX,0,cl(p.z,-2.7,10)+.3);if(p.x>9&&p.z>0)alvoC.z-=(deit()?1.5:altT()<640?2.6:1.9)*cl((p.x-9)/3,0,1);const gv=!$('gav').hidden;if(foco){if(J.mov)foco=null;else if(!gv&&(tFoco-=dv)<=0)foco=null}if(foco)alvoC.set(REF[foco].f[0],0,REF[foco].f[1]);const de=deit(),ba=innerHeight<=480;if(de&&!foco)alvoC.z+=cl((p.z-7.5)/2.5,0,1)*1.4;
 /* na rua: quanto falta descer para o topo da placa da lojinha passar do painel */
 let dR=0;if(p.x>7.6&&p.z>0&&!foco){v1.set(camP.x,5.3,LZ0-.25).project(cam);const h=tela.clientHeight||innerHeight,b=deit()?-h*.055*(1-cl((p.z-7.5)/2.5,0,1))-44*cl((4.5-p.z)/4,0,1)-30*cl((p.z-7.5)/2.5,0,1):-(HUT-12)*.85;dR=cl((p.x-7.6)/1.6,0,1)*cl(HB+8+b-((-v1.y*.5+.5)*h+vDesl),0,130)}
 {const y=foco&&gv&&!ba?$('cx').offsetHeight/2:de?-altT()*.055*(1-cl((p.z-7.5)/2.5,0,1))-44*cl((4.5-p.z)/4,0,1)-30*cl((p.z-7.5)/2.5,0,1)-dR:-(HUT-12)*.85-dR,x=gv&&ba&&de?$('cx').offsetWidth/2:0,k=1-Math.exp(-dv*9);vDesl+=(y-vDesl)*k;hDesl+=(x-hDesl)*k}
 if(Math.abs(vDesl)>1||hDesl>1)cam.setViewOffset(innerWidth,altT(),hDesl,vDesl,innerWidth,altT());else if(cam.view&&cam.view.enabled)cam.clearViewOffset();
 /* a parte alta da fachada só aparece vista da rua, para não tapar o salão */
 {const g=GL.fac&&GL.fac.userData.alta,q=foco==='fac'||(foco===null&&(p.z>8.9||(vFac>.5&&p.z>8.45)))?1:0,v0=vFac;vFac=cl(vFac+(q?1:-1)*dv*4,0,1);if(g){g.visible=vFac>0;g.scale.y=Math.max(.02,vFac*(2-vFac));if(vFac!==v0&&(vFac===0||vFac===1))R.shadowMap.needsUpdate=true}}
 camP.lerp(alvoC,1-Math.exp(-dv*(foco?5:6)));cam.position.set(camP.x,dist*.74,camP.z+dist*.672);cam.lookAt(camP.x,0,camP.z);cam.updateMatrixWorld();letreiroF(dv);tapados();veRua();nomes();
 const w=innerWidth,h=altT();for(let i=FL.length-1;i>=0;i--){const f=FL[i];f.t+=dt;if(f.t>1.1){f.e.remove();FL.splice(i,1);continue}v1.copy(f.p);v1.y+=f.t*1.1;v1.project(cam);const m=f.e.offsetWidth/2;f.e.style.transform='translate('+cl((v1.x*.5+.5)*w-m,6,w-m*2-6)+'px,'+(-v1.y*.5+.5)*h+'px)';f.e.style.opacity=f.t>.7?1-(f.t-.7)/.4:1}
 poeSeta(guia())}
/* ---------- encaixe da cena com o painel ---------- */
const deit=()=>innerWidth>innerHeight;let HUT=12,HB=60,HF=70,letM=null,letO=1,hDesl=0,longe=false;
/* medidas do painel: topo seguro, fim da linha de cima, altura da barra de baixo e fim dos ícones */
let TAMPA=[],encK='';
/* deitado: dinheiro, relógio e missão em fila, na mesma linha */
function encosta(){const m=$('mis'),d=$('dia'),l=$('din').offsetWidth+8,x=$('din').offsetParent.getBoundingClientRect().left+l+(d.hidden?0:d.offsetWidth+8),w=Math.max(120,$('est').getBoundingClientRect().left-8-x),k=deit()?[l,x,w,txtM].join():'';if(k===encK)return;encK=k;m.style.fontSize='';if(!k)return;const s=document.body.style;s.setProperty('--dl',l+'px');s.setProperty('--ml',x+'px');s.setProperty('--mw',w+'px');for(let f=14;f>10&&m.scrollWidth>m.clientWidth;f--)m.style.fontSize=f+'px'}
function mede(){encosta();const f=i=>$(i).getBoundingClientRect(),d=f('din'),r=f('rus');HUT=d.top||12;HB=(deit()?d.bottom:Math.max(d.bottom,f('dia').bottom))||60;HF=deit()?16:Math.max(20,altT()-(r.height?r.top:f('mis').top));TAMPA=['dia','abr','din','est','som','bes','bme','mis','rus','eq'].map(f).filter(q=>q.width)}
/* letreiro do fundo some inteiro quando ficaria cortado pelo painel */
function letreiroF(dt){if(!letM)return;const w=innerWidth,h=altT();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const a of[-3.2,3.2])for(const b of[-.8,.8]){v1.set(a,b,0).applyMatrix4(letM.matrixWorld).project(cam);const x=(v1.x*.5+.5)*w,y=(-v1.y*.5+.5)*h;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 const ini=!$('ini').hidden,ok=!ini&&y0>4&&x0>-4&&x1<w+4&&!TAMPA.some(r=>x1>r.left-3&&x0<r.right+3&&y1>r.top&&y0<r.bottom+3);if(ini)letO=0;letO=cl(letO+(ok?1:-1)*dt*6,0,1);letM.material.opacity=letO;letM.visible=letO>.01}
/* balões que ficam atrás do letreiro da fachada levantada não aparecem por cima dele */
function atras(s,h){if(vFac<.25||!GL.fac||!nl('fac'))return false;const F=FACS[nl('fac')];s.getWorldPosition(v2);if(v2.z>8.2)return false;for(const e of[0,h*.5,h]){const y0=v2.y+e,k=(8.4-v2.z)/(cam.position.z-v2.z),y=y0+(cam.position.y-y0)*k,x=v2.x+(cam.position.x-v2.x)*k;if(y>2.2&&y<3.35&&Math.abs(x)<6.8||y>=3.3&&y<3.4+F.h&&Math.abs(x)<F.w/2+.5||nl('fac')>1&&y>=3.3&&y<5.4+F.h&&Math.abs(x)<1.5)return true}return false}
function seguraB(s){const c=s.center;s.getWorldPosition(v1);const k=altT()/(2*Math.tan(cam.fov*Math.PI/360))/-v2.copy(v1).applyMatrix4(cam.matrixWorldInverse).z,w=s.scale.x*k;v1.project(cam);const x=(v1.x*.5+.5)*innerWidth;let a=.5;if(x>-w*.4&&x<innerWidth+w*.4){if(x-w/2<4)a=(x-4)/w;else if(x+w/2>innerWidth-4)a=1-(innerWidth-4-x)/w}c.x=cl(a,-.1,1.1)}
function tapados(){for(const c of GENTE)if(c.sp&&c.sp.visible&&c.fase!=='sai')seguraB(c.sp);for(const c of GENTE)if(c.sp)c.sp.layers.set(c.sp.visible&&atras(c.sp,1.4)?1:0);for(const e of EST)if(e.sp){e.sp.layers.set(e.sp.visible&&atras(e.sp,1.2)?1:0);if(e.sp.visible)desce(e.sp)}}
function desce(s){s.getWorldPosition(v1);const k=altT()/(2*Math.tan(cam.fov*Math.PI/360))/-v2.copy(v1).applyMatrix4(cam.matrixWorldInverse).z,a=s.scale.y*k,m=s.scale.x*k/2;v1.project(cam);const x=(v1.x*.5+.5)*innerWidth,y=(-v1.y*.5+.5)*altT();let d=0;for(let i=0;i<2;i++)for(const r of TAMPA)if(r.top<altT()/2&&x+m>r.left-2&&x-m<r.right+2&&y+d>r.top&&y+d-a<r.bottom+3)d=r.bottom+3-y+a;const c=y>0&&d<a*(deit()?2.4:1.15)?d/a:0;s.center.y+=(c-s.center.y)*.25}
/* seta: em cima do alvo sempre que ele aparece; se está fora da tela ou sob o painel, fica perto do jogador, virada para a câmera, e aponta para lá */
const PBX=new T.Vector3(0,-1,0),v3=V(0,0,0);
function cabo(l){for(const [i,h] of[[1,.97],[3,.8]]){const c=seta.children[i];c.scale.y=(h+l)/h;c.position.y=.68+l/2}}
function poeSeta(a){seta.visible=!!a&&!pausa;if(!a)return;const p=J.g.position,w=innerWidth,h=altT(),s=Math.sin(relogio*5)*.2,m=longe?10:0,px=h/(2*dist*Math.tan(cam.fov*Math.PI/360));
 v1.set(a[0],a[2]+.5,a[1]).project(cam);const x=(v1.x*.5+.5)*w,y=(-v1.y*.5+.5)*h,g=14+m;longe=x<22+m||x>w-22-m||y<36+m||y>h-HF-6-m||TAMPA.some(r=>x>r.left-g&&x<r.right+g&&y>r.top-g&&y<r.bottom+g);
 if(!longe){cabo(0);seta.scale.setScalar(cl(44/(px*1.4),1,1.35));seta.rotation.set(-.62,0,0);seta.position.set(a[0],a[2]+s,a[1]);return}
 cabo(.55);const k=cl(62/(px*1.95),.85,1.5);v2.set(p.x,1,p.z).project(cam);let dx=x-(v2.x*.5+.5)*w,dy=(v2.y*.5-.5)*h+y;dy=-dy;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;v1.setFromMatrixColumn(cam.matrixWorld,0).multiplyScalar(dx);v3.setFromMatrixColumn(cam.matrixWorld,1).multiplyScalar(dy);v1.add(v3);
 seta.scale.setScalar(k);seta.quaternion.setFromUnitVectors(PBX,v1);const q=1.64*k+(dy>0?1.05+.65*dy:1.05+.1*-dy)+s*.6;seta.position.set(p.x+v1.x*q,1+v1.y*q,p.z+v1.z*q)}
/* número ao lado das caixas na mão */
const NCX={};function numCx(n){return NCX[n]||(NCX[n]=new T.SpriteMaterial({map:texC(canv(128,128,g=>{g.fillStyle='#33211a';g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.arc(64,64,54,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.font='800 78px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,70)})),transparent:true}))}
/* ---------- o que fazer agora ---------- */
let txtM='';
/* cliente sentado esperando para pedir, quando não há atendente para anotar. Sem nada para vender, vale o aviso do estoque */
const semNota=()=>{if(S.tut<3||naPosto('atend')||J.cx.length||!temAlgo())return null;const l=GENTE.filter(c=>c.fase==='pede'&&c.lugar),u=l.find(c=>c.pac/c.pacM<=.5);if(u||S.an>9||!l.length)return u||null;return ajudaE()&&!vemCx()?null:l[0]};
function guia(){if(J.g.position.x>8.5&&J.g.position.z>0&&!J.cx.length)return null;const sn=semNota();if(sn)return[sn.lugar.x,sn.lugar.z,altB()];const aj=ajudaE();if(aj)return aj[1];if(guiaEsc())return[PC[0],PC[1],.6];if(POAV&&POAV.m.visible)return[2.75,.42,.9];const rv=rebV();if(rv)return[rv.g.position.x,rv.g.position.z,4.65];if(S.tut<3)return passo1()[1];
 const c=!S.pre.length&&PADS.find(q=>S.din>=preco(q.c)-(S.c[q.c.id]||0));if(c)return[c.c.x,c.c.z-.3,.9];if(S.cx>0&&!EQ.caixa&&S.vend<8)return[CXC[0],CXC[1],.6];return null}
function missao(){if(semNota())return'Chegue perto para anotar o pedido';
 const aj=ajudaE();if(aj)return aj[0];if(S.tut<3)return passo1()[0];if(noite())return S.contas.some(devida)?'Loja fechada: há conta para pagar':'Loja fechada';if(guiaEsc())return'Conheça o seu escritório';if(EQ.caixa&&EQ.caixa.aus==='fora'&&FILA.length)return EQ.caixa.depois==='almoco'?nomeP('caixa')+' foi almoçar: fique no caixa':'Caixa vazio: atenda no círculo';if(POAV&&POAV.m.visible)return'Entrega pronta: chame um motoboy';if(rebV())return nomeE(S.imp.id)+' está de cara fechada: vá conversar';if(S.pre.length&&preOk(S.pre[0]))return missaoL(S.pre[0]);const pg=q=>preco(q.c)-(S.c[q.c.id]||0),q=PADS.find(q=>S.din>=pg(q))||PADS.slice().sort((a,b)=>pg(a)-pg(b))[0];if(!q)return'Loja completa! Agora melhore tudo';const f=preco(q.c)-(S.c[q.c.id]||0);if(S.din>=f)return q.c.n+(JOGS[0].pad===q&&JOGS[0].fal?': saia e volte ao quadrado':': pare no quadrado');return q.c.n+': faltam '+R$(Math.ceil(f-S.din))}
let dinT='',notT='';
function hud(f){const d=R$(S.din);if(d!==dinT||f)$('din').textContent=dinT=d;const n=S.nota.toFixed(1).replace('.',',');if(n!==notT||f)$('not').textContent=notT=n;const m=missao();if(m!==txtM||f)$('mis').textContent=txtM=m;hudDia();hudV2()}
let rusT='';
function hudV2(){const a=$('bes'),b=$('bme');a.hidden=!temIng();b.hidden=S.tut<3;a.classList.toggle('novo',!vemCx()&&!CHAO.length&&!J.cx.length&&falta().length>0);b.classList.toggle('novo',prontaM());const s=Math.ceil(tRush),r=s<=0?'':s>59?'+50% · 1:00':'+50% · 0:'+String(s).padStart(2,'0');if(r!==rusT){$('rus').hidden=!r;$('rut').textContent=rusT=r;document.body.classList.toggle('rush',!!r)}mede()}
function marca(){const b=Object.keys(REF).some(k=>nl(k)<LMAX&&S.din>=custoR(k))||Object.keys(MELH).some(k=>MELH[k].a>=0&&nv(k)<NMX(k)&&(!MELH[k].q||tem(MELH[k].q))&&S.din>=custo(k));$('eq').classList.toggle('novo',b&&S.tut>=3)}
/* ---------- gaveta ---------- */
const ABAS=['Você','Equipe','Cozinha','Loja','Lista'];let aba=0,conf=false,ultF=null;
function gavetaF(){const A=$('abas'),L=$('lis'),top=L.scrollTop;A.textContent='';for(const i of['rn','rp']){const e=$(i);if(e)e.remove()}$('gt').textContent=modo==='fim'?'Fim de '+dtS(S.dia).toLowerCase():TITULO[modo];$('vol').hidden=modo!=='uni'&&!(modo==='con'&&deEsc);A.hidden=!['mel','esc','est'].includes(modo);$('cx').className='m-'+modo;const abas=(N,v,f)=>N.forEach((n,i)=>{const b=el('button','',n);b.setAttribute('role','tab');b.setAttribute('aria-selected',i===v);b.onclick=()=>{f(i);conf=false;certeza='';gaveta();L.scrollTop=0};A.append(b)});if(modo==='esc')abas(ABE,abaE,i=>abaE=i);if(modo==='est')abas(ABS,abaS,i=>abaS=i);
 if(modo!=='mel'){L.textContent='';({uni:janUni,est:janEst,met:janMet,esc:janEsc,fim:janFim,con:janCon})[modo](L);L.scrollTop=top;return}
 abas(ABAS.map((n,i)=>i===4&&S.pre.length?n+' '+S.pre.length:n),aba,i=>aba=i);L.textContent='';let n=0;if(aba===4){janLista(L);L.scrollTop=top;return}
 if(aba===3){abaLoja(L);L.append(el('p','nt','Na loja de móveis, na rua, tudo custa 10% menos'));L.scrollTop=top;return}
 if(aba===1){janEquipe(L);n=1}
 if(aba===0){const d=el('div','it'),t=el('div'),b=el('button','cp','Escolher');t.append(el('b','','Uniformes'),el('small','','Cada um novo atrai mais clientes'));b.setAttribute('aria-label','Escolher uniforme');b.onclick=()=>{modo='uni';gaveta();L.scrollTop=0};d.append(t,b);L.append(d);n++}

 for(const k in MELH){const m=MELH[k];if(m.a!==aba||(m.q&&!tem(m.q)))continue;n++;const d=document.createElement('div');d.className='it';const t=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small'),v=document.createElement('div'),c=document.createElement('button');b.textContent=m.n;s.textContent=m.d;t.append(b,s);const mxn=NMX(k);v.className='ni';v.setAttribute('role','img');v.setAttribute('aria-label','Nível '+nv(k)+' de '+mxn);for(let i=0;i<mxn;i++){const e=document.createElement('i');if(i<nv(k))e.className='on';v.append(e)}c.className='cp';const mx=nv(k)>=mxn;c.textContent=mx?'Máximo':R$(custo(k));c.disabled=mx;c.setAttribute('aria-label',m.n+', '+c.textContent);if(!mx)botaoC(c,'m',k,custo(k),()=>{const p=custo(k);if(nv(k)>=mxn||S.din<p)return;gasta(p,'x');sobe(k);if(k==='cont'&&temEsc())refazMob(true);toca('compra');if(k==='prat')pintaPrat();gravar();gaveta();hud();marca()});d.append(t,c,v);L.append(d)}
 if(!n){const d=document.createElement('p');d.className='vz';d.textContent='Contrate alguém na loja para melhorar a equipe aqui.';L.append(d)}
 if(aba===0){const b=document.createElement('button');b.className='li';b.textContent=conf?'Toque de novo para apagar tudo':'Recomeçar do zero';b.onclick=()=>{if(!conf){conf=Date.now();gaveta();return}if(Date.now()-conf<1200){conf=Date.now();return}conf=false;const s=S.som;recomecou=true;S=novo();S.som=s;fecha();monta();gravar();comeco()};L.append(b)}
 L.scrollTop=top}
const roMais=()=>{const l=$('lis');$('cx').classList.toggle('mais',l.scrollHeight-l.scrollTop-l.clientHeight>10)};$('lis').addEventListener('scroll',roMais,{passive:true});addEventListener('resize',()=>{mede();roMais()});
function gaveta(){gavetaF();if(!$('gav').hidden)roMais()}
let deEsc=false;function abre(m='mel'){dE=1;deEsc=false;joy.x=joy.z=0;solta();conf=false;pausa=true;modo=m;pedido=INGR.map(()=>0);if(m==='est'&&abaS===0&&S.tut<3&&!vemCx())pedido=INGR.map((_,i)=>usaI(i)&&S.est[i]<KS()?1:0);foco=null;$('gav').className='';$('lis').scrollTop=0;if(aba===1&&!time().length)aba=0;certeza='';$('gav').hidden=false;gaveta();$('lis').scrollTop=0;roMais();$('fec').focus({preventScroll:true})}
function fecha(){$('gav').hidden=true;setTimeout(filaAv);pausa=!$('ini').hidden||!$('avi').hidden;const q=$({mel:'eq',uni:'eq',est:'bes',met:'bme',esc:'eq',fim:'eq',con:'eq'}[modo]);dE=1;hudDia();q.focus({preventScroll:true});q.blur();marca()}
function aviso(t,p,v,ok,b='Oba!',dep,okD){pausa=true;joy.x=joy.z=0;solta();$('at').textContent=t;$('ap').textContent=p;$('av').textContent=v;$('ab').textContent=b;const D=$('avi').firstElementChild;let q=D.querySelector('.li');if(q)q.remove();const f=()=>{$('avi').hidden=true;pausa=!$('ini').hidden;setTimeout(()=>{novidades();filaAv()})};$('ab').onclick=()=>{f();ok&&ok()};if(dep){q=document.createElement('button');q.className='li dep';q.textContent=dep;q.onclick=()=>{f();okD&&okD()};D.append(q)}$('avi').hidden=false;$('ab').focus({preventScroll:true})}
/* conta uma vez só o que mudou, depois dos outros avisos */
function novidades(){if(!S.nov||!$('avi').hidden||!$('ini').hidden)return;S.nov=0;aviso('Novidades na loja','O cliente senta, pede e paga ao sair. Alguém precisa anotar: você ou um atendente. '+(S.mx>1?'Seu dinheiro foi multiplicado por '+S.mx+', porque os preços também subiram.':''),'',()=>{gravar();if(S.ges>1&&custoDia()>0)aviso('Agora 1 dia é 1 dia','Salários e contas são do mês. Hoje é '+dtC(S.dia)+' e não há nada a pagar. O primeiro salário é em '+dtC(salarioD(S.dia-diaM(S.dia)+1+diasMes(S.dia)))+', só dos dias trabalhados. Toda noite a loja separa '+R$(Math.ceil(custoDia()))+'.','',gravar,'Entendi')},'Vamos lá')}
/* rendimento enquanto fora */
function fora(desde){const s=(Date.now()-desde)/1000;if(s<90||!tem('caixa')||!(tem('chap1')||tem('chap2'))||!S.renda)return;const v=Math.floor(Math.min(s,DIA)*S.renda*.3);if(v<5)return;entra(v,'e');gravar();hud();if(!$('avi').hidden)return;aviso('Sua equipe trabalhou','Enquanto você estava fora, a loja vendeu:',R$(v),()=>toca('din'))}
/* ---------- controles ---------- */
let pid=null,jx=0,jy=0;const JY=$('joy');
function solta(){pid=null;joy.x=joy.z=0;JY.style.opacity=0}
let semTela=0;tela.addEventListener('webglcontextlost',()=>{semTela=setTimeout(()=>{if(R.getContext().isContextLost()){gravar();pausa=true;aviso('A tela apagou','O celular fechou o 3D. Seu jogo está salvo.','',()=>location.reload(),'Voltar ao jogo')}},3000)});tela.addEventListener('webglcontextrestored',()=>{clearTimeout(semTela);R.shadowMap.needsUpdate=true});
tela.addEventListener('pointerdown',e=>{ligaSom();if(pausa||pid!==null)return;pid=e.pointerId;try{tela.setPointerCapture(pid)}catch(x){}jx=e.clientX;jy=e.clientY;JY.style.left=jx+'px';JY.style.top=jy+'px';JY.firstChild.style.transform='';JY.style.opacity=1});
tela.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;let x=e.clientX-jx,y=e.clientY-jy;const d=Math.hypot(x,y),M=46;if(d>M){const k=(d-M)/d;jx+=x*k*.9;jy+=y*k*.9;JY.style.left=jx+'px';JY.style.top=jy+'px';x*=M/d;y*=M/d}joy.x=x/M;joy.z=y/M;JY.firstChild.style.transform='translate('+x+'px,'+y+'px)'});
for(const n of['pointerup','pointercancel','lostpointercapture'])tela.addEventListener(n,e=>{if(e.pointerId===pid)solta()});
const TEC={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]},press=new Set();
function tecl(){let x=0,z=0;for(const k of press){x+=TEC[k][0];z+=TEC[k][1]}if(pid===null){joy.x=x;joy.z=z}}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.target.tagName==='INPUT')return;if(k==='escape'&&!$('gav').hidden)return fecha();if(TEC[k]&&!pausa){press.add(k);tecl();e.preventDefault()}});
addEventListener('keyup',e=>{if(press.delete(e.key.toLowerCase()))tecl()});addEventListener('blur',()=>{press.clear();solta()});
for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());
const ISOM='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>',iS=()=>{$('som').innerHTML=ISOM+(S.som?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>';$('som').setAttribute('aria-label',S.som?'Desligar som':'Ligar som')};
$('som').onclick=()=>{ligaSom();S.som=S.som?0:1;iS();gravar();toca('ok')};
$('eq').onclick=()=>{ligaSom();if(pronto&&$('ini').hidden)abre()};$('bes').onclick=()=>{ligaSom();abre('est')};$('abr').onclick=()=>{ligaSom();abreDia()};$('dia').onclick=()=>{ligaSom();if(!pronto||!$('ini').hidden)return;abaE=2;abre('esc')};$('bme').onclick=()=>{ligaSom();abre('met')};$('vol').onclick=()=>{if(modo==='con'){modo='esc';abaE=1}else{modo='mel';aba=0}certeza='';gaveta();$('lis').scrollTop=0};$('fec').onclick=fecha;let foraG=0;$('gav').addEventListener('pointerdown',e=>{foraG=e.target===$('gav')?$('gav').classList.contains('dig')?2:1:0});$('gav').addEventListener('click',e=>{if(e.target!==$('gav'))return;const f=foraG;foraG=0;if(f===1)fecha();else if(f===2&&document.activeElement)document.activeElement.blur()});
$('jog').onclick=()=>{ligaSom();reler();$('ini').hidden=true;pausa=false;$('hud').style.visibility='';const t0=S.t;fora(t0);marca();novidades();comeco();filaAv()};
/* quem começa do zero: a loja está vazia e o primeiro pedido é guiado */
function comeco(){if(S.tut>2||temAlgo()||vemCx()||CHAO.length||J.cx.length||!$('avi').hidden)return;aviso('Sua loja está vazia','Você tem '+R$(S.din)+'. Peça os ingredientes do misto: pão, presunto e queijo.','',()=>{abaS=0;abre('est')},'Fazer o pedido')}
/* só na abertura, antes de jogar: ali não há nada por gravar. Nunca repete: o número vai no endereço e na memória da visita */
const VJ=+((/[?&]v=(\d+)/.exec((document.currentScript||{}).src||'')||[])[1]||0);let trocando=false;
async function buscaNova(){if(!VJ||trocando||$('ini').hidden)return;try{const u=new URL(location.href),r=await fetch(u.pathname,{cache:'no-store'});if(!r.ok)return;const n=+((/jogo-v\d+\.js\?v=(\d+)/.exec(await r.text())||[])[1]||0);let ja=0;try{ja=+sessionStorage['sanduba-n']||0}catch(e){}if(n<=VJ||ja>=n||+u.searchParams.get('n')>=n||trocando||$('ini').hidden)return;trocando=true;try{sessionStorage['sanduba-n']=n}catch(e){}location.replace(u.pathname+'?n='+n)}catch(e){}}
buscaNova();
let saiu=0;document.addEventListener('visibilitychange',()=>{if(!document.hidden)buscaNova();press.clear();solta();if(document.hidden){saiu=Date.now();gravar()}else if(saiu){ult=0;if($('ini').hidden){if(!$('gav').hidden)fecha();if(!reler())fora(saiu);else fora(S.t)}saiu=0}});addEventListener('pagehide',gravar);
/* ---------- laço ---------- */
let ult=0,acH=0,lento=0,qd=0;
function laco(t){requestAnimationFrame(laco);const dt0=ult?(t-ult)/1000:.016;ult=t;const dt=cl(dt0,0,.05);if(!pausa)passo(dt);enfeita(pausa&&$('ini').hidden?0:dt,dt);if(tRec>0&&(tRec-=dt)<=0)$('tos').className='';if(tRec<=0&&FREC.length&&$('gav').hidden&&$('avi').hidden&&$('ini').hidden)recado(FREC.shift());acH-=dt;if(acH<=0){acH=.12;hud()}if((acM-=dt)<=0){acM=1;marca()}
 R.render(C,cam);if(!pausa&&dt0<.5){qd++;lento+=dt0;if(qd>=90){if(lento/qd>.038&&pr>1){pr=Math.max(1,pr-.35);tam();R.render(C,cam)}qd=0;lento=0}}}
let acM=1;
function convite(){const v=S.vend||S.tut>2;$('jog').disabled=false;$('jog').textContent=v?'Continuar':'Abrir a loja';$('dica').textContent=v?'Jogo guardado: loja '+S.loja+', '+R$(S.din):'Arraste o dedo para andar. Anote os pedidos, sirva as mesas e faça a loja crescer.'}
let falhou=false;
/* leitura das duas cópias do banco (v2 e v1); lido.r fica vazio enquanto não terminar bem */
const lido={r:null,erro:false};let lida=null,busca=null,procura=false;
const leDois=()=>Promise.all([CHAVE,...ANT].map(k=>copiaLe(k)));
function escolhe(a){const maior=(x,y)=>x&&y?(y.t>x.t?y:x):x||y,b0=ler(),w0=velho(ANT.map(k=>ler(k))),r=lido.r;let o=maior(a,b0),m=0;deV1=0;
 if(r){if(!o)o=r.g||(w0&&r.v&&w0.eh===r.v.eh?maior(w0,r.v):r.v&&(!w0||r.v.eh>w0.eh)?r.v:w0);else o=o.semV1?decide(o,r.g,r.v):maior(o,r.g)}else if(!o){o=w0;deV1=w0?w0.eh:0;m=1}else m=o.semV1;
 S=o||novo();S.semV1=m;meuT=o?Math.max(o.t,b0?b0.t:0):0;tBD=r?(r.g?r.g.t:0):b0?b0.t:0;return!!o}
/* a leitura terminou com o jogo já aberto */
function tarde(){const r=lido.r;if(!r||!S.semV1||recomecou)return;const c=decide(S,r.g,r.v);if(r.g)tBD=Math.max(tBD,r.g.t);deV1=0;if(c===S){S.semV1=0;return}adota(c)}
async function comeca(ini){$('hud').style.visibility='hidden';tam();R.render(C,cam);{const a=valida(ini&&ini.S);lida=leDois().catch(()=>{bd=null;return leDois()}).then(r=>{lido.r={g:r[0],v:velho(r.slice(1))}},()=>{lido.erro=true;bd=null});await prazo(lida,1500).catch(()=>{});
 if(!escolhe(a)&&!lido.r&&!lido.erro){procura=true;$('jog').textContent='Procurando…';busca=prazo(lida,8500).catch(()=>{}).then(()=>{procura=false;escolhe(a);iS()})}}iS();$('hud').style.visibility='hidden';
 try{const L=[['cozinha'],['rogue'],['mage'],['knight'],['barbarian'],['cidade']];let n=0;const an=()=>{n++;if(falhou||procura)return;$('jog').textContent='Carregando '+Math.round(n/14*100)+'%'};
  const [gs,is,,ex]=await Promise.all([Promise.all(L.map(l=>glb('m/'+l[0]+'.glb?v=5').then(r=>(an(),r)))),Promise.all(L.map(l=>img('m/'+l[0]+'.png?v=4').then(r=>(an(),r)))),document.fonts&&Promise.race([Promise.all([document.fonts.load('800 40px "Baloo 2"')]),new Promise(o=>setTimeout(o,2500))]).catch(()=>{}),glb('m/extra.glb?v=4').then(r=>(an(),r))]);
  const tk=srgb(new T.Texture(is[0]));tk.flipY=false;tk.needsUpdate=true;matK=new T.MeshLambertMaterial({map:tk});
  gs[0].scene.updateMatrixWorld(true);const ac=[];gs[0].scene.traverse(o=>{if(o.name.startsWith('P_'))ac.push(o)});for(const o of ac){o.position.set(0,0,0);if(!o.isMesh)o.rotation.set(0,0,0);o.traverse(m=>{if(m.isMesh)m.material=matK});PECA[o.name.slice(2)]=o}
  ['rogue','mage','knight','barbarian'].forEach((n,i)=>{BASE[n]=gs[i+1].scene;PX[n]=is[i+1]});for(const a of gs[1].animations)CLIP[a.name]=a;
 {const t=srgb(new T.Texture(is[5]));t.flipY=false;t.needsUpdate=true;matC=new T.MeshLambertMaterial({map:t});gs[5].scene.updateMatrixWorld(true);const l=[];gs[5].scene.traverse(o=>{if(o.name.startsWith('P_'))l.push(o)});for(const o of l){o.position.set(0,0,0);PECA[o.name.slice(2)]=o}for(const n in BASE)uneBase(BASE[n]);const b=srgb(new T.Texture(PX.mage));b.flipY=false;b.needsUpdate=true;matLv=new T.MeshLambertMaterial({map:b});ex.scene.updateMatrixWorld(true);ex.scene.traverse(o=>{if(o.name.startsWith('P_'))PECA[o.name.slice(2)]=o});criaMarca();criaCed();pintaMarca()}
 matSom.map=texC(canv(64,64,g=>{const d=g.createRadialGradient(32,32,4,32,32,31);d.addColorStop(0,'rgba(40,20,10,1)');d.addColorStop(.42,'rgba(40,20,10,.85)');d.addColorStop(.7,'rgba(40,20,10,.32)');d.addColorStop(1,'rgba(40,20,10,0)');g.fillStyle=d;g.fillRect(0,0,64,64)}));
 MISTO=new T.Group();{const f=new T.Shape(),a=.4,q=.13;f.moveTo(-a+q,-a);f.lineTo(a-q,-a);f.quadraticCurveTo(a,-a,a,-a+q);f.lineTo(a,a-q);f.quadraticCurveTo(a,a,a-q,a);f.lineTo(-a+q,a);f.quadraticCurveTo(-a,a,-a,a-q);f.lineTo(-a,-a+q);f.quadraticCurveTo(-a,-a,-a+q,-a);const L=[],fa=(c1,c2,h,y,e,r)=>L.push([new T.ExtrudeGeometry(f,{depth:h,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:5}).rotateX(-Math.PI/2).scale(e,1,e).rotateY(r||0).translate(0,y,0),[c1,c2]]);fa('#e9b76a','#b9732f',.13,.03,1);fa('#ee8f8f','#d9696f',.05,.22,1.07,.12);fa('#ffcf3f','#f5b51e',.03,.31,1.1,-.1);fa('#edbd70','#b9732f',.13,.39,1);MISTO.add(new T.Mesh(junta(L),matV))}
 icones();BRAVO=simb('#e0304a',g=>{g.beginPath();g.moveTo(38,44);g.lineTo(54,52);g.moveTo(90,44);g.lineTo(74,52);g.stroke();g.beginPath();g.arc(64,98,20,3.6,5.8);g.stroke()});FELIZ=simb('#2fae66',g=>{g.beginPath();g.arc(46,52,7,0,7);g.arc(82,52,7,0,7);g.fill();g.beginPath();g.arc(64,64,26,.4,2.74);g.stroke()});
 ICOI=INGR.map(g=>{const o=new T.Group();o.add(g.k?PECA[g.k].clone():new T.Mesh(ingG[g.g](),matV));const b=new T.Box3().setFromObject(o),c=b.getCenter(V(0,0,0)),s=b.getSize(V(0,0,0));o.children[0].position.sub(c);const G=new T.Group();G.add(o);o.scale.setScalar(1/Math.max(s.x,s.y,s.z));return fotoO(G,112,112,[1.1,1.35,2.5],[0,-.02,0],23)});montaCami();
 seta=new T.Group();for(const [c,e] of[['#ffffff',.085],['#ff7a2f',0]]){const m=new T.MeshBasicMaterial({color:hx(c),side:e?T.BackSide:T.FrontSide,depthTest:false,transparent:true}),a=new T.Mesh(new T.ConeGeometry(.42+e*1.3,.62+e*2.6,24),m),b=new T.Mesh(new T.CylinderGeometry(.17+e,.17+e,.8+e*2,16),m);a.rotation.x=Math.PI;b.position.y=.68;a.renderOrder=b.renderOrder=e?8:9;seta.add(a,b)}seta.rotation.x=-.62;C.add(seta);
 if(busca)await busca;monta();
 }catch(e){falhou=true;console.error(e);$('jog').disabled=false;$('jog').textContent='Tentar de novo';$('jog').onclick=()=>location.reload();return}
 pronto=true;if(S.semV1)lida.then(tarde);convite();requestAnimationFrame(laco);
 window.__J={contador,FREC,compra,cabe,acertoL,pisoL,resDeve,simples12:venda12,filaAv,valeAv,fazAv,poePeds,validaPeds,voltaPeds,CXC,valE,sfG,get ENT(){return ENT},get AVU(){return AVU},get MOTOG(){return MOTOG},get POAV(){return POAV},novaEnt,chamaAvulso,precisaAv,prontos,custoAv,entregaE,fimEnt,avisa,mostraAv,ACOES,gerNo,gerCuida,gerFalta,promove,podeProm,escolheG,set graV(v){graV=v},set graD(v){graD=v},saldoJ:saldo,motoG,sacolaO,fazMoto,lojaDe,donoDe,guardaHist,poeLista,passoPre,guarda,livre,preP,preN,sobeFx,FAIXA,naLista,PRE,pedeSo,peca,lanche,ingO,temAnx,ANX,estacao,mont,rotaT,KS,VL,salM,ENC,dataG,RG,novidades,pagaC,viraMes,fechaConta,separa,deve,faltaG,guardado,custoE,custoDia,eqDia,casaDia,inssD,simplesP,salarioD,venceD,dataD,diaM,diasMes,dtS,dtC,atrasoS,faltaC,vivoS,movH,olho,decimo,mesA,valorC,kwT,custoF,juntoDe,contaT,embora,get ESP(){return ESP},temAlgo,dispo,pend,querT,LANCHES,valor,custoI,podeF,pedeF,custoF,MARCAS,passo1,cadeira,anotaP,serve1,anotaPed:anotaP,cap,querV:usaV,usaI,tempoL,PAC,set abaS(v){abaS=v},DIN0,get S(){return S},JOGS,set semImp(v){SEMIMP=v},sorteiaDia,avisaDia,acidente,chamaD,custoD,foraH,ehDi,reb,falaCom,daFolga,daAumento,hum,LOJ,PMOV,precoM,precoA,CLI,cliente,proxC,sePaga,ganhoI,notaV,pilhaN,aparE,abreCon:id=>{alvoC2=id;abre('con')},passoPosto,get camP(){return camP},FUNC,VAGA,contrata,demite,treina,salario,custoT,custoC,custoM,MOB,nm,PC,PORTA,abreDia,fechaDia,pagaC,poeConta,folha,lucro,time,noite,gest,ficha,niv,ef,novosCand,vagaLivre,podeVaga,refazMob,pintaMarca,refazMarca,limpaNome,LOGOS,pintaQuadro,doMes,volta,some,ausente,saldo,FINK,get POSTOS(){return POSTOS},get CONT(){return CONT},set abaE(v){abaE=v},set aba(v){aba=v},totC,treinavel,xpP,RUA,longeJ,relogioSombra:R.shadowMap,passo,joy,get J(){return J},get EST(){return EST},get FILA(){return FILA},get PADS(){return PADS},get SEATS(){return SEATS},get GENTE(){return GENTE},get EQ(){return EQ},R,monta,preco,custo,MELH,set pausa(v){pausa=v},enfeita,hud,gravar,CAIXA,valida,get CHAO(){return CHAO},get TRANS(){return TRANS},get CAMI(){return CAMI},get GL(){return GL},get tRush(){return tRush},set tRush(v){tRush=v},set esperaR(v){esperaR=v},get PADDO(){return padDentro},pede,cabe,precoC,custoP,custoR,custoU,REF,UNIF,INGR,capE,refaz,mostra,vesteTodos,abre,fecha,recebeM,andaM,prontaM,monta,C,cam,amostra,fotoU,missao,ZC,PRAT,capCx,get foco(){return foco},set foco(v){foco=v},Pessoa,vesteP}}
S=novo();const H=window.claude&&window.claude.hot;if(H&&H.snapshot)H.snapshot(()=>pronto?{S:Object.assign({},S,{t:Date.now()})}:{});if(H&&H.ready)H.ready(comeca);else comeca(H&&H.data);
}
