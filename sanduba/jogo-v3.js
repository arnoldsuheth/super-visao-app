{
'use strict';
const T=THREE,$=i=>document.getElementById(i),V=(x,y,z)=>new T.Vector3(x,y,z),rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const NB='\u00a0',R$=v=>{v=Math.floor(v);return 'R$'+NB+(v>=1e6?(v/1e6).toFixed(1).replace('.',',')+NB+'mi':v.toLocaleString('pt-BR'))};
/* ---------- dados do jogo ---------- */
const LANCHES=[{n:'Misto',p:5,t:3.2,x:-3,r:[]},{n:'Burger',p:12,t:4.2,x:1,r:[0,1,2]},{n:'Natural',p:20,t:5.2,x:5,r:[0,3,4]},{n:'Refri',p:4,t:2.4,x:-1,r:[]}];
const MESAS=[[4.2,2],[4.2,5.9],[-4.2,2],[-4.2,5.9],[4.2,11],[-4.2,11]];
const COMPRAS=[
 {id:'m1',n:'Mesa 2',p:25,x:4.2,z:5.9,f:'Mais lugar para sentar'},
 {id:'l1',n:'Burger',p:260,x:1,z:-4.7,f:'Lanche novo'},
 {id:'m2',n:'Mesa 3',p:320,x:-4.2,z:2,f:'Mais lugar para sentar'},
 {id:'beb',n:'Refri',p:560,s:1.4,x:-1,z:-5.1,f:'Máquina de bebidas'},
 {id:'m3',n:'Mesa 4',p:650,x:-4.2,z:5.9,f:'Mais lugar para sentar'},
 {id:'l2',n:'Natural',p:1100,x:4.9,z:-4.7,f:'Lanche novo'},
 {id:'fora',n:'Calçada',p:2400,x:1.3,z:9.6,f:'Duas mesas do lado de fora'},
 {id:'letra',n:'Letreiro',p:4500,x:1.3,z:3.9,f:'Atrai mais clientes'},
 {id:'filial',n:'Nova loja',p:12000,x:1.3,z:9.6,f:'Os lanches passam a valer o dobro'}];
const MELH={
 tenis:{a:0,n:'Tênis',d:'Você anda mais rápido',p:40},
 band:{a:0,n:'Bandeja',d:'Carrega mais lanches e caixas',p:50},
 unif:{a:-1,n:'Uniforme',d:'Mais clientes',p:90}, /* agora sobe ao comprar uniformes (UNIF) */
 auto:{a:1,n:'Pedido automático',d:'O estoquista pede sozinho, sem gastar tudo',p:1400,q:'estq',mx:1},
 seg:{a:1,n:'Kit de segurança',d:'Quase acaba com os acidentes',p:650,mx:1},
 cont:{a:1,n:'Contador',d:'Paga contas e salários sozinho',p:2600,q:'l1',mx:1},
 c0:{a:2,n:'Chapa do misto',d:'Faz o misto mais rápido',p:60},
 c1:{a:2,n:'Fogão do burger',d:'Faz o burger mais rápido',p:240,q:'l1'},
 c2:{a:2,n:'Bancada do natural',d:'Faz o natural mais rápido',p:700,q:'l2'},
 c3:{a:2,n:'Máquina de refri',d:'Enche os copos mais rápido',p:200,q:'beb'},
 ingr:{a:2,n:'Ingredientes melhores',d:'Todo lanche vale mais',p:150},
 prat:{a:2,n:'Estoque maior',d:'Cabe mais ingrediente',p:300,q:'ing'}};
const NMAX=5,NMX=k=>MELH[k].mx||NMAX,CHAVE='sanduba-v3',V2='sanduba-v2',VELHA='sanduba-v1',EUK=['tenis','band'];
/* ---------- guardar ---------- */
const novo=()=>({v:1,din:0,cx:0,c:{},u:{},nota:4.5,loja:1,tut:0,som:1,renda:0,vend:0,t:Date.now(),est:[0,0,0,0,0],cxs:[0,0,0,0,0],te:0,lo:{},uni:0,unis:[0],met:[],cnt:{},nov:0,semV1:0,eu:{},eqp:{},cand:{},s0:null,sem:Math.floor(Math.random()*2147483647),dia:1,hd:0,fase:'dia',ges:0,vis:0,dk:0,dc:0,contas:[],med:{l:0,a:0,g:0,v:0},fin:fin0(),hist:[],mob:{},mes:null,mar:mar0(),imp:null,suj:0,e2:1});
let S=null;
function valida(o){if(!o||typeof o!=='object')return null;const b=novo();for(const k of['din','cx','nota','loja','tut','som','renda','vend','t'])if(Number.isFinite(o[k])&&o[k]>=0)b[k]=Math.min(o[k],1e15);b.nota=cl(b.nota,1,5);b.loja=Math.max(1,Math.floor(b.loja));
 for(const c of COMPRAS){const v=o.c&&o.c[c.id];if(v===true)b.c[c.id]=true;else if(Number.isFinite(v)&&v>0)b.c[c.id]=v}
 for(const id in FUNC){const v=o.c&&o.c[id];if(v===true)b.c[id]=true;else if(Number.isFinite(v)&&v>0)b.din+=v} /* meio pago no chão: devolve */
 for(const k in MELH){const v=o.u&&o.u[k];if(Number.isInteger(v)&&v>0)b.u[k]=Math.min(NMX(k),v)}return validaV3(o,validaV2(o,b))}
/* campos da versão 3. Quem vem da v1 ou v2 fica com tudo: os treinos viram nível, cada um ganha nome, e não chega com conta atrasada */
function validaV3(o,b){const f=(v,d,a=0,m=1e15)=>Number.isFinite(v)?cl(v,a,m):d,it=(v,d,a,m)=>Math.floor(f(v,d,a,m)),ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},tx=(v,m)=>typeof v==='string'?limpaNome(v,m):'';
 const eu=ob(o.eu||o.u);for(const k of EUK){const v=eu[k];if(Number.isInteger(v)&&v>0)b.eu[k]=Math.min(NMAX,v);delete b.u[k]}
 const fic=(e,id)=>{const d=fichaN(id);return{n:it(e.n,1,1,5),x:f(e.x,0),al:HAL.includes(e.al)?e.al:d.al,nm:tx(e.nm,10)||d.nm,md:e.md==='rogue'||e.md==='mage'?e.md:d.md,vi:it(e.vi,d.vi,0,VIS.length-1),sf:f(e.sf,1,.5,2),fo:FORTE[e.fo]?e.fo:'an',hu:f(e.hu,75,0,100),pt:f(e.pt,0),fr:it(e.fr,0,0),mt:MOTF[e.mt]?e.mt:'',di:it(e.di,0,0),av:it(e.av,0,0,9),cv:it(e.cv,0,0),tb:e.tb?1:0}};
 if(o.eqp&&typeof o.eqp==='object'){for(const id in FUNC)if(b.c[id])b.eqp[id]=fic(ob(o.eqp[id]),id)}
 else{const u=ob(o.u),g=k=>it(u[k],0,0,5),de={caixa:g('tcaixa'),chap1:Math.max(g('tchap'),g('bchap')),chap2:Math.max(g('tchap'),g('bchap')),atend:g('tatend'),estq:[0,1.25,3.75,5][Math.min(3,g('festq'))]};for(const id in FUNC)if(b.c[id])b.eqp[id]=fichaN(id,1+Math.ceil(de[id]*.8));if(b.vend>0||b.c.m1===true)b.nov=1;if(b.c.l1===true||Object.keys(b.eqp).length)b.ges=2}
 if('ges'in o){b.dia=it(o.dia,1,1);b.hd=f(o.hd,0,0,DIA);b.fase=['dia','fim','noite'].includes(o.fase)?o.fase:'dia';b.ges=it(o.ges,0,0,2);b.vis=o.vis?1:0;b.dk=o.dk?1:0;b.s0=Number.isFinite(o.s0)&&o.s0>=0?cent(o.s0):null;b.dc=it(o.dc,0,0);b.sem=it(o.sem,b.sem,0,2147483647);b.nov=o.nov?1:o.e2?0:b.vend>0?2:0;if(o.imp&&'acr'.includes(o.imp.tp)&&b.eqp[o.imp.id])b.imp={tp:o.imp.tp,id:o.imp.id,h:f(o.imp.h,0),n:it(o.imp.n,1,0,2),f:o.imp.f?1:0};b.suj=f(o.suj,0,0,1)}
 for(const k in b.med)b.med[k]=f(ob(o.med)[k],0);for(const k of FINK)b.fin[k]=f(ob(o.fin)[k],0);
 if(Array.isArray(o.contas))for(const c of o.contas)if(c&&CONTA[c.k]&&!b.contas.some(x=>x.k===c.k)&&Number.isFinite(c.v)&&c.v>0)b.contas.push({k:c.k,v:cent(c.v),m:cent(f(c.m,0)),d:it(c.d,b.dia,1),n:c.n?1:0});
 if(Array.isArray(o.hist))for(const h of o.hist.slice(-12))if(h&&Number.isFinite(h.d))b.hist.push(Object.assign({d:it(h.d,1,1)},Object.fromEntries(FINK.map(k=>[k,f(h[k],0)]))));
 for(const k in MOB){const v=ob(o.mob)[k];if(Number.isInteger(v)&&v>0)b.mob[k]=Math.min(MMAX,v)}
 for(const g in VAGA){const l=ob(o.cand)[g];if(Array.isArray(l)&&l.length)b.cand[g]=l.slice(0,3).map(c=>{const e=fic(ob(c),VAGA[g].l[0]);return{n:Math.min(2,e.n),nm:e.nm,md:e.md,vi:e.vi,fo:e.fo,sf:e.sf}})}
 if(o.mes&&FUNC[o.mes.id]){const e=fic(o.mes,o.mes.id);b.mes={nm:e.nm,md:e.md,vi:e.vi,id:o.mes.id}}
 const m=ob(o.mar),lg=(v,d)=>Array.isArray(v)&&v.length===3&&v.every(Number.isInteger)&&LOGOS[v[0]]&&COR8[v[1]]&&COR8[v[2]]&&v[1]!==v[2]?v.slice():d;b.mar={n:'n'in m?tx(m.n,14):NOMEP,l:lg(m.l,b.mar.l),u:lg(m.u,b.mar.u),ig:m.ig?1:0,dono:tx(m.dono,10)};return b}

/* campos da versão 2. Quem já jogava: ganha estoque inicial e os uniformes que o nível antigo dava */
function validaV2(o,b){const li=(a,m)=>[0,1,2,3,4].map(i=>{const v=Array.isArray(a)?+a[i]:0;return Number.isFinite(v)?cl(Math.floor(v),0,m):0});b.est=li(o.est,9999);b.cxs=li(o.cxs,12);b.te=[0,1,2,3,4].includes(o.te)?o.te:0;b.nov=o.nov?1:0;b.semV1=o.semV1?1:0;
 if(!Array.isArray(o.est)&&b.c.l1===true){b.est=[80,80,80,80,80];b.te=3}else if(b.c.l1===true&&!b.te)b.te=3;
 for(const k in REF){const v=o.lo&&o.lo[k];if(Number.isInteger(v)&&v>0)b.lo[k]=Math.min(LMAX,v)}
 const m=b.u.unif||0;b.unis=Array.isArray(o.unis)?UNIF.map((_,i)=>i).filter(i=>i===0||o.unis.includes(i)):UNIF.map((_,i)=>i).filter(i=>i<=m);b.uni=Array.isArray(o.unis)?(b.unis.includes(o.uni)?o.uni:0):m;const q=Math.max(m,Math.min(NMAX,b.unis.length-1));if(q)b.u.unif=q;
 if(o.cnt&&typeof o.cnt==='object')for(const k in METAS)if(Number.isFinite(o.cnt[k])&&o.cnt[k]>=0)b.cnt[k]=o.cnt[k];
 if(Array.isArray(o.met))for(const x of o.met)if(x&&METAS[x.k]&&b.met.length<3&&!b.met.some(y=>y.k===x.k)&&[x.n,x.i,x.r].every(v=>Number.isFinite(v)&&v>=0)&&x.n>0)b.met.push({k:x.k,n:x.n,i:x.i,r:x.r});return b}
/* V2 e VELHA são os jogos das versões 2 e 1: só são lidos, nunca gravados nem apagados */
function ler(ch=CHAVE){let o=null;try{o=JSON.parse(localStorage.getItem(ch))}catch(e){}return valida(o)}
let meuT=0;const tSalvo=()=>{try{return +(JSON.parse(localStorage.getItem(CHAVE))||{}).t||0}catch(e){return 0}};
function reler(){if(tSalvo()<=meuT)return false;const o=ler();if(!o)return false;tBD=Math.max(tBD,o.t);if(!$('avi').hidden&&!R.getContext().isContextLost()){$('avi').hidden=true;pausa=!$('ini').hidden}S=o;meuT=o.t;monta();iS();return true}
/* segunda cópia (IndexedDB): vale se o espaço comum do navegador estiver cheio ou falhar */
let bd=null,semCopia=0,tBD=0,recomecou=false;const prazo=(p,ms)=>Promise.race([p,new Promise((k,n)=>setTimeout(n,ms))]);
const abreBD=()=>bd||(bd=new Promise((k,n)=>{const q=indexedDB.open('sanduba',1);q.onupgradeneeded=()=>q.result.createObjectStore('jogo');q.onsuccess=()=>{const b=q.result;b.onclose=()=>{bd=null};b.onversionchange=()=>{b.close();bd=null};k(b)};q.onerror=q.onblocked=n}));
const copiaLe=(ch=CHAVE)=>abreBD().then(b=>new Promise((k,n)=>{const q=b.transaction('jogo').objectStore('jogo').get(ch);q.onsuccess=()=>k(valida(q.result));q.onerror=n}));
/* lê e grava na mesma transação: se lá houver um jogo mais novo que o último que esta aba conhece, não grava por cima e devolve ele */
/* semV1:1 no jogo = ele começou sem conseguir ler a cópia do banco (v2 ou v1). Enquanto a marca existir, o banco é conferido antes de gravar.
   Vale o jogo com mais progresso: loja, depois total de vendas, depois dinheiro. deV1: nesta visita o jogo veio da v1 do espaço comum, então uma v2 do banco vale mais */
let deV1=0;const passa=(x,y)=>{const p=o=>[o.loja,o.vend],a=p(x),b=p(y);for(let i=0;i<2;i++)if(a[i]!==b[i])return a[i]>b[i];return false};
const decide=(o,g,v)=>{const c=g||v;return c&&((deV1&&g)||(deV1===1&&v&&v.eh2)||passa(c,o))?c:o};
/* entre as versões velhas vale a 2; se ela começou sem conseguir ler a 1, vale a que tem mais progresso */
const velho=(v2,v1)=>{if(v2)Object.defineProperty(v2,'eh2',{value:true});return v2&&(!v1||!v2.semV1||!passa(v1,v2))?v2:v1};
const poeBD=o=>abreBD().then(b=>new Promise((k,n)=>{const x=b.transaction('jogo','readwrite'),l=x.objectStore('jogo'),q=l.get(CHAVE);let novo=null,pos=false;
 const poe=()=>{l.put(Object.assign({},o,{semV1:0}),CHAVE).onsuccess=()=>{pos=true;tBD=o.t;recomecou=false}};
 q.onsuccess=()=>{const g=valida(q.result);if(o.semV1&&!recomecou){const w2=l.get(V2),w=l.get(VELHA);w.onsuccess=()=>{const c=decide(o,g,velho(valida(w2.result),valida(w.result)));if(c!==o)novo=c;else{poe();S.semV1=0;deV1=0}};return}if(g&&g.t>tBD&&!recomecou){novo=g;return}poe()};x.oncomplete=()=>pos||novo?k(novo):n();x.onerror=x.onabort=n}));
const copiaGrava=o=>prazo(poeBD(o).catch(()=>{bd=null;return poeBD(o)}),5000);
function adota(o){S=o;tBD=o.t;meuT=Math.max(o.t,tSalvo());if(pronto){monta();iS();convite();if(!$('gav').hidden)gaveta();gravar()}}
function gravar(){if(!pronto||!$('ini').hidden)return;if(tSalvo()>meuT)return;S.t=meuT=Date.now();const o=JSON.parse(JSON.stringify(S));let ok=true;try{localStorage.setItem(CHAVE,JSON.stringify(o))}catch(e){ok=false}
 copiaGrava(o).then(n=>{semCopia=0;if(n&&!recomecou)adota(n)},()=>{if(!ok&&!semCopia){semCopia=1;if($('avi').hidden)aviso('Seu jogo não está salvando','Este navegador não deixa guardar. Abra o jogo no Safari ou no Chrome, fora do modo privado.','',null,'Entendi')}})}
let pronto=false;
const tem=id=>S.c[id]===true||(id==='ing'&&temIng()),nv=k=>(EUK.includes(k)?S.eu:S.u)[k]||0,sobe=k=>{(EUK.includes(k)?S.eu:S.u)[k]=nv(k)+1},mult=()=>Math.pow(2,S.loja-1),preco=c=>Math.round(c.p*Math.pow(2.3,S.loja-1)),custo=k=>Math.round(MELH[k].p*Math.pow(1.8,nv(k))*Math.pow(2.3,S.loja-1)/5)*5;
const cent=v=>Math.round(v*100)/100,R$c=v=>{v=cent(v);return Number.isInteger(v)?R$(v):'R$'+NB+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})},agil=()=>1+.04*nl('piso');
const temL=i=>i===0||tem(i===3?'beb':'l'+i),temM=i=>i===0||(i<4?tem('m'+i):tem('fora')),valor=i=>Math.round(LANCHES[i].p*mult()*(1+.2*nv('ingr'))*(1+.06*nl('par'))),cap=()=>3+nv('band'),tempoL=i=>LANCHES[i].t*Math.pow(.84,nv('c'+i))*Math.pow(.94,nl('equ'));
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
 poeCx(l){this.cx=l;descarta(this.cxg);this.cxg=null;if(!l.length)return;const M=mont(),g=this.cxg=new T.Group();l.slice(-2).forEach((i,k)=>{M.kit(INGR[i].c,0,k*.33,0,0,.4);etiqueta(M,0,k*.33,0,.4)});g.add(M.fim());if(l.length>1){const s=new T.Sprite(numCx(l.length));s.scale.setScalar(.72);s.position.set(.72,.42,.1);s.renderOrder=7;g.add(s)}g.position.set(0,.74,.8);this.g.add(g)}
 ir(pts){this.rota=pts.map(p=>[p[0],p[1]])}
 get andando(){return this.rota.length>0}
 anda(dt){if(!this.rota.length)return true;const [x,z]=this.rota[0],p=this.g.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),q=this.vel*dt;if(d<=q){p.x=x;p.z=z;this.rota.shift();return !this.rota.length}p.x+=dx/d*q;p.z+=dz/d*q;this.olha(Math.atan2(dx,dz),dt);return false}
 olha(a,dt){let d=a-this.dir;d=Math.atan2(Math.sin(d),Math.cos(d));this.dir+=d*Math.min(1,dt*13);this.g.rotation.y=this.dir}
 mexe(dt){this.mx.update(dt);if(this.aus==='bra'){this.g.updateMatrixWorld(true);for(const [l,q] of[['l',1],['r',-1]]){mira(this.os['upperarm'+l],this.os['lowerarm'+l],this.dir,q*.45,-.8,.35);mira(this.os['lowerarm'+l],this.os['wrist'+l]||this.os['hand'+l],this.dir,-q*.95,.12,.42)}}else if(this.leva.length||this.cx.length){this.g.updateMatrixWorld(true);for(const l of['l','r']){mira(this.os['upperarm'+l],this.os['lowerarm'+l],this.dir,l==='l'?.1:-.1,-.62,.8);mira(this.os['lowerarm'+l],this.os['wrist'+l]||this.os['hand'+l],this.dir,l==='l'?-.1:.1,.12,1)}}}
 fora(){C.remove(this.g);this.mx.stopAllAction();this.b.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton.boneTexture){o.skeleton.boneTexture.dispose();o.skeleton.boneTexture=null}})}
}
const v1=V(0,0,0),v2=V(0,0,0),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion();
function mira(o,f,dir,x,y,z){if(!o||!f)return;o.updateWorldMatrix(true,true);v1.setFromMatrixPosition(o.matrixWorld);v2.setFromMatrixPosition(f.matrixWorld).sub(v1).normalize();const c=Math.cos(dir),s=Math.sin(dir);v1.set(x*c+z*s,y,-x*s+z*c).normalize();q1.setFromUnitVectors(v2,v1);o.getWorldQuaternion(q2);o.parent.getWorldQuaternion(q3);o.quaternion.copy(q3.invert().multiply(q1).multiply(q2));o.updateMatrixWorld(true)}
class Pilha{constructor(pai,x,y,z,esc=.62,col=1){this.col=col;this.g=new T.Group();this.g.position.set(x,y,z);pai.add(this.g);this.e=esc;this.m=[];this.k=''}
 poe(l){const k=l.join();if(k===this.k)return;this.k=k;for(const m of this.m)this.g.remove(m);this.m=l.map((t,i)=>{const m=lanche(t);m.scale.setScalar(this.e);m.position.y=Math.floor(i/this.col)*this.e*.78;if(this.col>1)m.position.x=(i%2-.5)*this.e*(this.dx||1.05);m.rotation.y=i*.7;this.g.add(m);return m})}}
let MISTO;
/* copo com tampa e canudo */
const copoG=()=>guardaG('copo',M=>{M.geo(torno([[0,0],[.19,0],[.2,.02],[.25,.5],[.25,.52]],22),'#e0304a').geo(torno([[.213,.16],[.242,.4]],22),'#fff6e8',0,0,0,0,0,0,V(1.02,1,1.02)).geo(torno([[.275,.5],[.28,.53],[.27,.57],[.2,.6],[0,.6]],22),'#fff8ee').geo(cil(.026,.026,.36,8),'#2d7ff0',.05,.74,0,0,0,-.16)});
function lanche(t){const g=new T.Group();if(t===3){const c=new T.Mesh(copoG(),matV);c.castShadow=c.receiveShadow=true;g.add(c)}else if(t===0)g.add(MISTO.clone());else g.add(PECA[t===1?'food_burger':'food_vegetableburger'].clone());return g}
/* ---------- som ---------- */
let AC=null;
function toca(n){if(!S.som||!AC||AC.state!=='running')return;try{const t=AC.currentTime,f={pega:[[520,.05]],poe:[[380,.05]],din:[[880,.05],[1320,.09]],compra:[[523,.08],[659,.08],[784,.08],[1046,.2]],ruim:[[240,.12],[170,.2]],ok:[[660,.07],[880,.1]],buzina:[[392,.1],[494,.18]]}[n];let d=0;for(const [h,l] of f){const o=AC.createOscillator(),g=AC.createGain();o.type=n==='ruim'?'sawtooth':'triangle';o.frequency.value=h;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(n==='ruim'?.05:.11,t+d+.008);g.gain.exponentialRampToValueAtTime(.001,t+d+l+.05);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+l+.08);d+=l}}catch(e){}}
function ligaSom(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume().catch(()=>{})}catch(e){}}
/* ---------- estado vivo ---------- */
let tSalva=0,mcx,J,EST=[],BAL=[[],[],[],[]],balP=[],FILA=[],GENTE=[],EQ={},SEATS=[],PADS=[],loja,notas,seta,tCheg=1,tServe=0,sujoT=0,ganhoJ=0,tRenda=0,pausa=true,relogio=0,placaL=null;
const CAIXA=[-1,-3.8],FX=-1,FZ=.35,FD=1.3,FMAX=6;
const VOOS=[];
function voa(o,de,para,t=.28,fim){if(VOOS.length>26){fim&&fim();return}o.position.copy(de);C.add(o);VOOS.push({o,de:de.clone(),para,t:0,T:t,fim})}
function junta(l){const P=[],N=[],K=[];for(const [g0,cs] of l){const gs=g0.groups.slice(),ix=g0.index,p=g0.attributes.position,n=g0.attributes.normal;for(const q of gs){const c=hx(cs[q.materialIndex]);for(let i=q.start;i<q.start+q.count;i++){const a=ix?ix.getX(i):i;P.push(p.getX(a),p.getY(a),p.getZ(a));N.push(n.getX(a),n.getY(a),n.getZ(a));K.push(c.r,c.g,c.b)}}g0.dispose()}const g=new T.BufferGeometry();[['position',P],['normal',N],['color',K]].forEach(([k,v])=>g.setAttribute(k,new T.Float32BufferAttribute(v,3)));return g}
const nota=v=>notaV(v||5*mult());
/* balões de pedido */
const BALAO={};let ICO=[];
/* quantos itens do tipo i o cliente c quer; e se já está tudo no balcão */
const quer=(c,i)=>(c.ped===i?c.q:0)+(i===3&&c.beb?1:0),tudoB=c=>BAL[c.ped].length>=c.q&&(!c.beb||BAL[3].length>0);
function balao2(t,q,h){const k='b'+t+'-'+q+'-'+h;if(BALAO[k])return BALAO[k];const w=q>1?420:360,c=canv(w,256,g=>{const cor=['#2fae66','#f2a516','#e0304a'][h],m=w/2;{const q=g.createLinearGradient(0,60,0,204);q.addColorStop(0,'#fff');q.addColorStop(1,'#f1e6d2');g.fillStyle=q}g.strokeStyle=cor;g.lineWidth=13;rr(g,14,14,w-28,190,46);g.fill();g.stroke();g.fillStyle=cor;g.beginPath();g.moveTo(m-32,204);g.lineTo(m,248);g.lineTo(m+32,204);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(m-20,196);g.lineTo(m,228);g.lineTo(m+20,196);g.fill();g.drawImage(ICO[t],26,34,146,146);if(q>1){g.fillStyle='#33211a';g.font='800 84px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText(q,200,116)}g.drawImage(ICO[3],w-172,34,146,146)});return BALAO[k]=new T.SpriteMaterial({map:texC(c),depthTest:false,transparent:true})}
const balaoDe=(c,h)=>c.beb?balao2(c.ped,c.q,h):balao(c.ped,c.q,h);
function balao(t,q,h){const k=t+'-'+q+'-'+h;if(BALAO[k])return BALAO[k];const c=canv(256,256,g=>{const cor=['#2fae66','#f2a516','#e0304a'][h];{const q=g.createLinearGradient(0,60,0,204);q.addColorStop(0,'#fff');q.addColorStop(1,'#f1e6d2');g.fillStyle=q}g.strokeStyle=cor;g.lineWidth=13;rr(g,14,14,228,190,46);g.fill();g.stroke();g.beginPath();g.moveTo(98,204);g.lineTo(128,246);g.lineTo(158,204);g.closePath();g.fill();g.fillStyle=cor;g.beginPath();g.moveTo(96,204);g.lineTo(128,248);g.lineTo(160,204);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(108,196);g.lineTo(128,228);g.lineTo(148,196);g.fill();const w=q>1?138:168;g.drawImage(ICO[t],q>1?20:44,q>1?40:25,w,w);if(q>1){g.fillStyle='#33211a';g.font='800 84px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText(q,196,116)}});return BALAO[k]=new T.SpriteMaterial({map:texC(c),depthTest:false,transparent:true})}
let BRAVO,FELIZ;
function simb(cor,f){return new T.SpriteMaterial({map:texC(canv(128,128,g=>{g.fillStyle=cor;g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(64,64,54,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.fillStyle='#fff';g.lineCap='round';g.lineWidth=10;f(g)})),depthTest:false,transparent:true})}
function icones(){const n=192,rt=new T.WebGLRenderTarget(n,n);if(NOVA)rt.texture.colorSpace='srgb';const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#e8c9ae',.95*LZ));const d=new T.DirectionalLight('#fff',.55*LZ);d.position.set(2,4,3);s.add(d);const k=new T.PerspectiveCamera(26,1,.1,20);k.position.set(0,1.75,2.6);k.lookAt(0,.36,0);
 ICO=[0,1,2,3].map(t=>{const o=lanche(t);s.add(o);R.setClearColor(0,0);R.setRenderTarget(rt);R.clear();R.render(s,k);const b=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,b);s.remove(o);const c=canv(n,n,g=>{const i=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=(y*n+x)*4,e=((n-1-y)*n+x)*4,al=b[a+3];for(let j=0;j<3;j++){let v=al?Math.min(255,b[a+j]*255/al):0;i.data[e+j]=ICOLIN?255*Math.pow(v/255,1/2.2):v}i.data[e+3]=al}g.putImageData(i,0,0)});return c});R.setRenderTarget(null);rt.dispose()}
const ICOLIN=true;
/* ---------- loja ---------- */
/* ====================================================================
   VERSÃO 2: ingredientes e caminhão, reforma da loja, uniformes, metas e rush
   ==================================================================== */
/* ---------- montador: junta várias peças numa só (menos trabalho para o celular) ---------- */
const matV=new T.MeshLambertMaterial({vertexColors:true}),matL=new T.MeshBasicMaterial({vertexColors:true}),matVid=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.42,depthWrite:false});let matC;
const lerA=a=>{const r=a.array||a.data.array,d=!a.normalized?1:r instanceof Int8Array?127:r instanceof Uint8Array?255:r instanceof Int16Array?32767:65535;return[i=>a.getX(i)/d,i=>a.getY(i)/d,i=>a.getZ(i)/d,i=>a.getW(i)/d]};
function mont(){const B=new Map(),ex=[],v=V(0,0,0),n3=new T.Matrix3();
 const mt=(x,y,z,rx,ry,rz,s)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),s.isVector3?s:V(s,s,s));
 const mete=(g,M,mat,c)=>{let b=B.get(mat);if(!b)B.set(mat,b={P:[],N:[],U:[],K:[]});const p=lerA(g.attributes.position),n=lerA(g.attributes.normal),u=!c&&lerA(g.attributes.uv),ix=g.index,q=ix?ix.count:g.attributes.position.count;n3.getNormalMatrix(M);
  for(let i=0;i<q;i++){const a=ix?ix.getX(i):i;v.set(p[0](a),p[1](a),p[2](a)).applyMatrix4(M);b.P.push(v.x,v.y,v.z);v.set(n[0](a),n[1](a),n[2](a)).applyMatrix3(n3).normalize();b.N.push(v.x,v.y,v.z);if(c)b.K.push(c.r,c.g,c.b);else b.U.push(u[0](a),u[1](a))}};
 const geom=b=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));if(b.K.length)g.setAttribute('color',new T.Float32BufferAttribute(b.K,3));else g.setAttribute('uv',new T.Float32BufferAttribute(b.U,2));g.userData.meu=1;return g};
 const M={kit(nome,x,y,z,ry=0,s=1,mat=matK){const o=PECA[nome],m=mt(x,y,z,0,ry,0,s);o.updateWorldMatrix(true,true);o.traverse(k=>{if(k.isMesh)mete(k.geometry,m.clone().multiply(k.matrixWorld),mat)});return M},
  geo(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1,mat=matV){mete(g,mt(x,y,z,rx,ry,rz,s),mat,hx(c));g.dispose();return M},
  tex(g,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1){mete(g,mt(x,y,z,rx,ry,rz,s),mat);g.dispose();return M},
  mais(o){ex.push(o);return M},so(){return geom(B.get(matV))},
  fim(){const G=new T.Group();for(const [mat,b] of B){const o=new T.Mesh(geom(b),mat);if(mat!==matL&&mat!==matVid)o.castShadow=o.receiveShadow=true;if(mat===matVid)o.renderOrder=2;G.add(o)}for(const o of ex)G.add(o);return G}};return M}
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
 piso:{n:'Piso',p:130,e:'Mais agilidade',s:['Original','Madeira clara','Xadrez retrô','Madeira nobre','Mármore'],f:[0,3.4]},
 par:{n:'Paredes',p:155,e:'Mais valor',s:['Original','Azulejo','Listras','Tijolinho','Verde nobre'],f:[0,-7.6]},
 mes:{n:'Mesas e cadeiras',p:175,e:'Mesa livre antes',s:['Originais','Madeira','Retrô','Toalha e vela','Mármore'],f:[1.8,3.6]},
 equ:{n:'Equipamentos',p:200,e:'Mais velocidade',s:['Originais','Azul e madeira','Creme retrô','Inox','Preto e dourado'],f:[0,-6]},
 dec:{n:'Decoração',p:120,e:'Mais paciência',s:['Sem decoração','Plantas','Tapete e abajur','Quadros e flores','Varal de luzes'],f:[0,2.4]},
 fac:{n:'Fachada',p:210,e:'Mais clientes',s:['Sem fachada','Toldo','Letreiro','Vitrine','Luxo'],f:[0,5.8]}};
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
 if(i===1){k('stove_multi',0,0,0);k('extractorhood',0,0,-1);if(n>=2)k('pot_A_stew',-.5,1.2,-.45,.3,.55)}if(i===3){k('kitchencounter_straight_B',0,0,0);refri(M,x,z,n)}if(i===2){k('kitchencounter_straight_B',0,0,0);k('kitchencabinet',0,0,-1);k('jar_A_medium',-.65,1,-.5);k('jar_C_medium',.7,1,-.5);if(n>=3)k('cuttingboard',0,1,-.3,0,.7)}}
/* máquina de refrigerante, em cima do balcão, na cor do nível dos equipamentos */
const REFC=['#d63c35','#3f7fb3','#d9483b','#8b98a1','#2b2f37'];
function refri(M,x,z,n){const c=REFC[n],m=n===4?'#e2b757':'#dfe6ea';M.geo(cub(1.5,1.3,.72,.09),c,x,1.68,z-.5).geo(cub(1.24,.62,.06,.02),'#2a2f36',x,1.5,z-.15).geo(cub(1.4,.09,.5,.03),m,x,1.06,z-.02).geo(cub(1.52,.08,.76,.03),m,x,2.35,z-.5);
 [['#e0304a',-.38],['#ffb52e',0],['#3fae5a',.38]].forEach(([k,a])=>{M.geo(cub(.24,.16,.2,.04),m,x+a,1.76,z-.06).geo(cil(.035,.045,.12,10),'#33383f',x+a,1.64,z-.04).geo(cil(.065,.065,.03,14),k,x+a,1.77,z+.05,Math.PI/2)});
 const p=chapa(1.2,.36,matT(canv(320,96,(g,w,h)=>{g.fillStyle='#fff6e8';rr(g,3,3,w-6,h-6,26);g.fill();g.fillStyle=n===4?'#8a6420':c;g.textAlign='center';g.textBaseline='middle';g.font='800 66px '+FONTE;g.fillText('REFRI',w/2,h/2+5)}),1,1,true,{alphaTest:.5}),x,2.09,z-.128,0);M.mais(p)}
const FAZ={
 piso(M,n){if(n===0){const P=PISOS[(S.loja-1)%PISOS.length];M.mais(chapa(12,8.6,matT(canv(128,128,g=>dXad(P[0],P[1])(g,128)),6,4.3),0,0,3.7)).mais(chapa(12,7.4,matT(canv(128,128,g=>dXad('#ffffff','#d5e6e2')(g,128)),8,4.9),0,0,-4.3));return}
  const [d,u,k,q]=PISO(n);M.mais(chapa(12,8.6,matT(canv(512,512,g=>d(g,512)),12/u,8.6/u),0,0,3.7)).mais(chapa(12,7.4,matT(canv(256,256,g=>k(g,256)),12/q,7.4/q),0,0,-4.3))},
 par(M,n){const m=n?tinta(PARC[n]):matK;for(let i=0;i<3;i++)M.kit(i===1?'wall':'wall_window_closed',-4+i*4,0,-8.25,0,1,m);for(const s of[-1,1])for(let i=0;i<4;i++)if(s<0&&i===1&&temEsc())M.kit('wall',-6.25,0,-1.29,Math.PI/2,V(.645,.3,1),m);else M.kit('wall',s*6.25,0,-6+i*4,s*-Math.PI/2,V(1,.3,1),m);
  if(!n)return;M.mais(chapa(12,4,matT(canv(1152,384,g=>{PAREDE[n](g,96);for(const x of[1,7+2])g.clearRect(x*96,96,192,192)}),1,1,false,{alphaTest:.5}),0,2,-7.985,0));
  const f=PARF[n];M.geo(cub(12.9,.14,.62,.04),f,0,4.04,-8.25);M.geo(cub(12,.2,.08,.03),f,0,.1,-7.95);for(const [a,b] of[[-6,-5],[-3,3],[5,6]])M.geo(cub(b-a,.12,.09,.03),f,(a+b)/2,2,-7.95);if(temEsc())M.geo(cub(.62,.1,3.95,.04),f,-6.25,1.22,-6.03).geo(cub(.62,.1,10.6,.04),f,-6.25,1.22,2.7);else M.geo(cub(.62,.1,16,.04),f,-6.25,1.22,0);M.geo(cub(.62,.1,16,.04),f,6.25,1.22,0)},
 mes(M,n){MESAS.forEach((m,i)=>{if(temM(i))mesaUm(M,n,m[0],m[1],i)})},
 equ(M,n){const m=n?tinta(EQC[n]):matK,k=(p,x,y,z,r,s)=>M.kit(p,x,y,z,r,s,m);k('fridge_A_decorated',-5,0,-7);if(!tem('beb'))k('kitchencounter_sink',-1,0,-7);if(!temIng())k('kitchencounter_straight_A_decorated',3,0,-7);for(let i=0;i<4;i++)k(i===1?'kitchencounter_straight_B':'kitchencounter_straight_A',-3+i*2,0,-1.6);
  for(const i of[0,1,2,3])if(temL(i)&&i!==pulaE)estacao(M,i,LANCHES[i].x,-7);
  if(n>=2&&!tem('beb'))k('jar_D_medium',-1.75,1,-7.6,0,.8);
  if(n>=1){const c=[0,'#5f9cc6','#fff1da','#dfe8ec','#e2b757'][n];M.geo(cub(8.12,.09,.09,.03),c,0,.93,-.52)}
  if(n===4)for(let i=0;i<8;i++)M.geo(esf(.05,8),'#f3d58a',-3.5+i,.5,-.5)},
 dec(M,n){if(n>=1)for(const s of[-1,1]){plantaV(M,s*5.55,3.95);plantaV(M,s*5.55,7.35)}
  if(n>=2){const g=(w,d,c,y)=>M.geo(cub(w,.012,d,.004),c,-.7,y,4);g(3,4.6,'#b9382f',.008);g(2.7,4.3,'#ffe1a8',.012);g(2.45,4.05,'#d65745',.016);for(let i=-1;i<2;i++)M.geo(cil(.42,.42,.01,4),'#ffe1a8',-.7,.021,4+i*1.25);for(const s of[-1,1])abajur(M,s*5.6,5.9)}
  if(n>=3){quadros(M,[[2.5,3.35,.6],[2.5,2.5,.6]]);for(const s of[-1,1])for(let z of[-4,0,4]){if(s<0&&z===-4)z=-5.9;M.geo(cub(.42,.3,2.2,.05),'#8a5a33',s*6.25,1.4,z);mato(M,s*6.25,1.6,z,2,{v:1,c:['#ff7a8a','#ffd166','#ffffff']})}}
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
 matCeu=new T.MeshBasicMaterial({color:hx('#8ccfb6')});luzT=-1;plano(200,160,0,-.12,10,matCeu);plano(150,6.6,15,-.06,11.2,xadrez('#e9e1d3','#ddd3c2',56.7,2.5));plano(150,.42,15,-.03,14.62,cor('#c9bda9'));plano(150,12.6,15,-.1,20.5,cor('#5d6470'));for(let i=-9;i<18;i++)F.geo(cub(2.4,.02,.25,.005),'#f4efe4',i*5,-.085,20.6);
 F.kit('menu',-1.85,1,-2.1,0,.9).kit('ketchup',-.05,1,-.95,0,.6).kit('mustard',.2,1,-.95,0,.6);
 // caixa registradora
 F.geo(cub(.75,.34,.6,.05),'#d9433f',-.95,1.17,-1.75).geo(cub(.66,.4,.1,.03),'#33383f',-.95,1.56,-1.63,.25).geo(cub(.54,.26,.02,.005),'#8ff0b0',-.95,1.57,-1.69,.25,0,0,1,matL);
 for(let i=0;i<9;i++)F.geo(cub(.085,.03,.07,.012),i===8?'#3fae5a':'#fff6e8',-1.13+(i%3)*.11,1.355,-1.99+Math.floor(i/3)*.1);F.geo(cub(.66,.1,.02,.008),'#a82f2c',-.95,1.08,-2.055).geo(cub(.16,.025,.03,.01),'#ffd166',-.95,1.09,-2.07).geo(cub(.8,.03,.66,.012),'#33383f',-.95,1.015,-1.75).geo(cub(.12,.02,.2,.005),'#ffffff',-.72,1.37,-1.9,-.3);
 plano(2.6,1.3,-1,.012,8.7,cor('#b9382f'));
 for(const s of[-1,1])F.kit('crate_tomatoes',s*7.6,-.05,6.6,0,.75).kit('crate_lettuce',s*7.6,-.05,4.6,.2,.75);
 loja.add(F.fim());
 for(let i=0;i<4;i++){EST[i]={i,q:0,t:0,on:false,x:LANCHES[i].x,z:-7};EST[i].p=new Pilha(loja,EST[i].x+(i>1?0:.42),i>1?1:1.2,-6.35,.6,i===3?2:1)}
 balP=[[-3,-1.75],[1,-1.75],[3.15,-1.75],[2.07,-1.75]].map(a=>new Pilha(loja,a[0],1.02,a[1],.64,2));EST[3].p.dx=balP[3].dx=.65;
 notas=new T.Group();notas.position.set(-2.15,1.04,-1);loja.add(notas); 
 // marcas no chão: caixa, prateleira do estoque e caixas na calçada
 mcx=marcaR(CAIXA[0],CAIXA[1],1.5);mcx.visible=!tem('caixa');marcaP=marcaR(PRAT[0],PRAT[1],1.4);marcaC=marcaR(ZC[0]-.35,ZC[1],1.3);
 SEATS=[];MESAS.forEach((m,i)=>{for(const s of[-1,1])SEATS.push({m:i,x:m[0],z:m[1]+s*1.32,s,quem:null,sujo:0,gor:0,pr:null,din:null,atend:false})});
}
const marcaR=(x,z,s)=>{const m=plano(s,s,x,.018,z,new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texC(canv(128,128,g=>{g.strokeStyle='rgba(255,122,47,.95)';g.lineWidth=9;g.setLineDash([22,14]);g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='rgba(255,122,47,.2)';g.fill()}))}));m.receiveShadow=false;m.visible=false;return m};
function surge(g,fim){g.userData.e=g.scale.x;g.scale.setScalar(.01);SURGE.push({g,t:0,fim})}
const SURGE=[];
let pulaE=-1;
/* peça nova: aparece crescendo sozinha e depois entra no conjunto da parte dela */
function novaPeca(k,x,z,f){const M=mont();f(M);const g=M.fim();g.position.set(x,0,z);loja.add(g);surge(g,()=>{descarta(g);refaz(k)})}
function ergue(id,anim){const m=/^m[123]$/.test(id)?[+id[1]]:id==='fora'?[4,5]:[];if(anim)for(const i of m)novaPeca('mes',MESAS[i][0],MESAS[i][1],M=>mesaUm(M,nl('mes'),0,0,i));
 if(/^l\d$/.test(id)||id==='beb'){const i=id==='beb'?3:+id[1];EST[i].on=true;if(anim){kPrat='';pulaE=i;refaz('equ');pulaE=-1;novaPeca('equ',LANCHES[i].x,-7,M=>estacao(M,i,0,0));if(i===1)pintaPrat();if(i===2){kPrat='';pintaPrat()}}}
 if(FUNC[id])EQ[id]=funcionario(id,...{caixa:[-1,-3.15],chap1:[3.4,-3.9],chap2:[-4.6,-4.4],atend:[1.3,1],estq:CASA}[id]);
 if(id==='letra'){const c=canv(1024,256,()=>{});pintaLetra(c);const m=new T.Mesh(new T.PlaneGeometry(6.4,1.6),new T.MeshBasicMaterial({map:texC(c),transparent:true}));const o=new T.Group();o.add(m);letM=m;o.position.set(0,4.95,-8);m.rotation.x=-.5;loja.add(o);if(anim)surge(o)}
 if(!anim)R.shadowMap.needsUpdate=true}
function sombra(o){o.traverse(m=>{if(m.isMesh&&!m.geometry.userData.meu){m.castShadow=true;m.receiveShadow=true}})}
function funcionario(id,x,z){const p=vesteP(new Pessoa(ficha(id).md,{},x,z),id);p.casa=[x,z];p.fase='livre';p.t=0;p.vel=3.4;p.aus=p.quer=p.depois='';return p}
/* quadrados de compra */
class Pad{constructor(c){this.c=c;this.cv=canv(256,256,()=>{});this.tx=texC(this.cv);const s=c.s||2.1;this.m=new T.Mesh(new T.PlaneGeometry(s,s).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:this.tx,transparent:true,depthWrite:false}));this.m.position.set(c.x,.05,c.z);this.m.renderOrder=1;C.add(this.m);this.pinta()}
 pinta(k=0){const g=this.cv.getContext('2d'),c=this.c,P=preco(c),pg=S.c[c.id]||0,f=cl(pg/P,0,1);g.clearRect(0,0,256,256);g.save();rr(g,12,12,232,232,44);g.fillStyle='rgba(38,26,20,.8)';g.fill();g.clip();g.fillStyle='#1f9d57';g.fillRect(0,256-256*f,256,256*f);g.restore();rr(g,12,12,232,232,44);g.lineWidth=11;g.strokeStyle='#ffc53d';g.setLineDash([30,16]);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let s=54;do g.font='800 '+s+'px '+FONTE;while(g.measureText(c.n).width>200&&--s>24);if(k>0){g.strokeStyle='#fff';g.setLineDash([k*852,900]);g.stroke();g.setLineDash([])}g.fillText(c.n,128,98);const v=R$(Math.ceil(P-pg));s=50;do g.font='800 '+s+'px '+FONTE;while(g.measureText(v).width>204&&--s>24);{const l=Math.min(216,g.measureText(v).width+30);g.fillStyle='#ffdf80';rr(g,128-l/2,134,l,60,16);g.fill();g.fillStyle='#33211a';g.fillText(v,128,167)}this.tx.needsUpdate=true}
 tira(){C.remove(this.m);this.tx.dispose();this.m.material.dispose();this.m.geometry.dispose()}}
/* até 3 compras abertas de cada vez, em qualquer ordem; a Nova loja só depois de tudo da loja (nunca depende de contratar) */
function proximas(){const l=COMPRAS.filter(c=>!tem(c.id)),r=[];if(S.tut<3)return r;for(const c of l){if(r.length>2)break;if(c.id==='filial'&&l.length>1)break;if(c.id!=='m1'&&!tem('m1'))break;if(r.some(o=>o.x===c.x&&o.z===c.z))continue;r.push(c)}return r}
function fazPads(){const p=proximas();PADS=PADS.filter(q=>{if(p.includes(q.c))return true;q.tira();return false});for(const c of p)if(!PADS.some(q=>q.c===c))PADS.push(new Pad(c))}
/* ---------- começar / trocar de loja ---------- */
function limpa(){limpaRua();carG=null;kCar='';nNotas=-1;for(const b of BRI)if(b.o)C.remove(b.o);BRI.length=CRESCE.length=0;if(loja){loja.traverse(o=>{if(o.isMesh&&o.geometry.userData.meu){o.geometry.dispose();if(o.material.userData.meu){if(o.material.map)o.material.map.dispose();o.material.dispose()}}});for(const e of EST)if(e.sp)loja.remove(e.sp)}for(const k in GL)delete GL[k];pratG=chaoG=null;kPrat='';if(loja)loja.traverse(o=>{if(o.isMesh&&!o.geometry.userData.meu&&/^(Plane|Box)Geometry$/.test(o.geometry.type)){o.geometry.dispose();const m=o.material;if(!m.length){if(m.map&&m.map.isCanvasTexture)m.map.dispose();m.dispose()}}});for(const p of[...GENTE,...Object.values(EQ),...SAINDO,...JOGS.map(j=>j.p),CONT])p&&p.fora();SAINDO=[];CONT=null;POSTOS=[];escM=quaG=quaL=marcaE=null;for(const q of PADS)q.tira();for(const v of VOOS)C.remove(v.o);VOOS.length=0;SURGE.length=0;if(loja)C.remove(loja);GENTE=[];FILA=[];EQ={};PADS=[];BAL=[[],[],[],[]];EST=[]}
function monta(){limpa();montaBase();sombra(loja);for(const m of loja.children)if(m.isMesh&&m.geometry.type==='PlaneGeometry')m.castShadow=false;notas.traverse(o=>o.castShadow=false);
 ergue('m0');ergue('l0');for(const c of COMPRAS)if(tem(c.id))ergue(c.id);for(const id in FUNC)if(tem(id))ergue(id);if(!S.cand.caixa)novosCand();for(const k in REF)refaz(k);
 CAMI.f='';if(CAMI.g)CAMI.g.visible=false;TRANS=[];CHAO=[];S.cxs.forEach((n,i)=>{for(let k=0;k<n;k++)CHAO.push(i)});pintaPrat();pintaChao();pintaFalta();poeMetas();foco=null;tRush=0;if(esperaR<=0)esperaR=rnd(330,480);
 for(const j of JOGS){j.p=vesteP(new Pessoa('mage',{},1,-3.6),'J');j.pad=j.po=null}J=JOGS[0].p;pintaMarca();if(temEsc()){montaEsc();montaQuaL();pintaQuadro()}poeEquipe();luzT=-1;pintaCard();camP.set(0,0,-2.6);fazPads();tCheg=.4;pintaNotas();R.shadowMap.needsUpdate=true;hud(true)}
/* ---------- uniformes ---------- */
const UNIF=[
 {n:'Clássico',p:0,r:'#ff7a2f',r2:'#7a3416',c:'#33415c',h:'bone',hc:'#ff7a2f',tq:'#f4f4f4'},
 {n:'Retrô',p:90,r:'#fff4e4',r2:'#d63c35',c:'#7a1f1f',a:'#d63c35',at:'#fff4e4',h:'papel',hc:'#fff8ee',hf:'#d63c35',tq:'#d63c35'},
 {n:'Violeta',p:190,r:'#8a5cf0',r2:'#4b2f96',c:'#2d2350',a:'#f3ecff',at:'#8a5cf0',h:'boina',hc:'#5b34c4',tq:'#f3ecff'},
 {n:'Marinheiro',p:400,r:'#ffffff',r2:'#2456ad',c:'#16294f',a:'#2d66c9',at:'#ffffff',h:'bone',hc:'#2456ad',tq:'#ffffff'},
 {n:'Feira',p:830,r:'#3fa45b',r2:'#7a4f2f',c:'#4d3020',a:'#e8c890',at:'#8a5a33',h:'palha',hc:'#f0cd83',hf:'#c8402f',tq:'#f7efdc'},
 {n:'Chef',p:1750,r:'#2b2f37',r2:'#15171b',c:'#15171b',a:'#f7f3ea',at:'#d9ae55',h:'toque',hc:'#2b2f37',hf:'#d9ae55',tq:'#2b2f37'}];
const custoU=i=>Math.round(UNIF[i].p*Math.pow(2.3,S.loja-1)/5)*5;
const GEOR={},guardaG=(k,f)=>GEOR[k]||(GEOR[k]=(()=>{const M=mont();f(M);return M.so()})());
const CHAP={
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
const UM={caixa:['#e5484d','#8f2430'],chap1:['#ffffff','#c9d3d8'],chap2:['#ffffff','#c9d3d8'],atend:['#1fa38a','#0f5e50'],estq:['#f0b323','#8a5f12'],cont:['#3f5f8f','#26364f']};
/* aparência: o dono é sempre o mesmo; funcionário usa a ficha dele */
const cara=(id,e)=>{if(id==='J')return{h:'#3a2519'};if(id==='cont')return{h:'#8d8a86',p:'#d99a6c'};const v=VIS[(e||aparE(id)).vi]||VIS[0];return{h:v[0],p:v[1]}};
function traje(id,u=S.uni,mod='mage',e){const U=UNIF[u],co=/^chap/.test(id),o=!u&&UM[id];return{cor:Object.assign({r:o?o[0]:U.r,r2:o?o[1]:U.r2,c:U.c},cara(id,e)),ch:co?CHAP.toque(U.tq,u?U.hf||U.at:null):CHAP[U.h](o?o[0]:U.hc,U.hf),hk:co?'toque':U.h,tq:co||U.h==='toque',av:u?avental(U,mod):null}}
function vesteP(p,id,u,e){const t=traje(id,u,p.mod,e);p.b.traverse(o=>{if(o.isSkinnedMesh)o.material=roupa(p.mod,t.cor)});if(!p.ch){p.ch=new T.Mesh(t.ch,matV);p.os.head.add(p.ch)}p.ch.geometry=t.ch;p.ch.position.set(0,(t.tq?-.06:-.24)+(p.mod==='rogue'?.98:.95),-.02);if(t.av&&!p.av){p.av=new T.Mesh(t.av,matV);p.os.spine.add(p.av)}if(p.av){p.av.visible=!!t.av;if(t.av)p.av.geometry=t.av}p.toq=t.tq;if(id!=='cont')poeLogo(p,t.hk);return p}
/* roupas que ninguém está usando saem da memória quando juntam muitas */
function limpaRoupa(){if(Object.keys(matP).length<80)return;const u=new Set();for(const p of[...GENTE,...Object.values(EQ),...SAINDO,...JOGS.map(j=>j.p),CONT])if(p)p.b.traverse(o=>{if(o.isSkinnedMesh)u.add(o.material)});for(const k in matP)if(!u.has(matP[k])){matP[k].map.dispose();matP[k].dispose();delete matP[k]}}
function vesteTodos(){for(const j of JOGS)if(j.p)vesteP(j.p,'J');for(const k in EQ)vesteP(EQ[k],k)}
const UFO={};
function fotoU(i){if(UFO[i])return UFO[i];const p=vesteP(new Pessoa('mage',{},0,0),'J',i);C.remove(p.g);p.sb.visible=false;p.g.rotation.y=.35;p.mx.setTime(.4);const c=fotoO(p.g,184,216,[0,2.1,9.7],[0,1.42,0],18);p.fora();return UFO[i]=c}
/* ---------- estoque ---------- */
const INGR=[{n:'Pão',p:.6,k:'food_ingredient_bun',c:'crate_buns'},{n:'Carne',p:1.3,k:'food_ingredient_burger_uncooked',c:'crate_steak'},{n:'Queijo',p:.7,k:'food_ingredient_cheese',c:'crate_cheese'},{n:'Alface',p:1.9,k:'food_ingredient_lettuce',c:'crate_lettuce'},{n:'Tomate',p:2,k:'food_ingredient_tomato',c:'crate_tomatoes'}];
const RECEITA=LANCHES.map(l=>l.r),CXU=40,PRAT=[3,-5.05],ZC=[2.05,12.75];let ICOI=[];
const capE=()=>120+40*nv('prat'),usaI=i=>i===0?temIng():i<3?tem('l1'):tem('l2'),precoC=i=>Math.round(INGR[i].p*CXU*mult()),cabe=i=>usaI(i)?Math.max(0,Math.floor((capE()+20-S.est[i])/CXU)-S.cxs[i]):0;
const temI=l=>RECEITA[l].every(i=>S.est[i]>0),dispo=l=>!l||BAL[l].length>0||(EST[l]&&EST[l].q>0)||temI(l),soma=a=>a.reduce((x,y)=>x+y,0),custoP=q=>Math.round(soma(q.map((n,i)=>n*precoC(i)))*dE);
const falta=()=>[0,1,2,3,4].filter(i=>usaI(i)&&S.est[i]<1);
let CHAO=[],TRANS=[],CAMI={f:'',x:-30,t:0,carga:[]},tAuto=0,pratG=null,chaoG=null,marcaP=null,marcaC=null;
const capCx=j=>3+Math.floor(nv('band')/2);
function pede(q,gratis){const c=gratis?0:custoP(q);if(!soma(q))return false;if(!gratis){if(S.din+1e-6<c)return false;gasta(c,'i')}q.forEach((n,i)=>{S.cxs[i]+=n;for(let k=0;k<n;k++)TRANS.push(i)});return true}
/* pedido sozinho: usa no máximo 40% do dinheiro que existe */
function pedeSo(){if(CAMI.f||TRANS.length)return;const pj=i=>S.est[i]+CXU*S.cxs[i],us=[0,1,2,3,4].filter(usaI);if(!us.some(i=>pj(i)<=capE()*.5))return;let b=(S.din+S.cx)*.4;const q=[0,0,0,0,0];for(;;){const i=us.filter(i=>cabe(i)-q[i]>0&&precoC(i)<=b).sort((x,y)=>pj(x)+q[x]*CXU-pj(y)-q[y]*CXU)[0];if(i===undefined)break;q[i]++;b-=precoC(i)}
 const c=custoP(q),k=Math.min(S.cx,c);if(!c)return;S.cx=cent(S.cx-k);S.din=cent(S.din-c+k);anota('i',c);pintaNotas();pede(q,true)}
function pilhaC(M,i,n,x,y,z,s){for(let k=0;k<Math.max(1,n);k++)M.kit(k===n-1?INGR[i].c:'crate',x,y+k*.8*s,z,0,s)}
let kPrat='';
function pintaPrat(){if(!temIng())return;const n=[0,1,2,3,4].map(i=>S.est[i]<1?0:Math.min(3,Math.ceil(S.est[i]/capE()*3-.01))),k=n.join()+tem('l2');if(k===kPrat&&pratG)return;kPrat=k;descarta(pratG);const M=mont();M.geo(cub(1.96,1.02,.98,.05),'#a86b3c',3,.51,-7.47).geo(cub(1.96,.42,.92,.05),'#c98a54',3,.21,-6.52).geo(cub(1.98,.06,1.02,.02),'#e2b27a',3,1.02,-7.47).geo(cub(1.98,.06,.96,.02),'#e2b27a',3,.42,-6.52);
 const L=tem('l2')?[[0,2.36,1.05,-7.45,.31],[1,3,1.05,-7.45,.31],[2,3.64,1.05,-7.45,.31],[3,2.54,.45,-6.52,.42],[4,3.46,.45,-6.52,.42]]:[[0,2.36,1.05,-7.45,.31],[1,3,1.05,-7.45,.31],[2,3.64,1.05,-7.45,.31]];for(const [i,x,y,z,s] of L)pilhaC(M,i,n[i],x,y,z,s);pratG=M.fim();loja.add(pratG);R.shadowMap.needsUpdate=true}
const lugCx=k=>[2.95+Math.floor(k/3)*.92,(k%3)*.33,13.22];
function pintaChao(){descarta(chaoG);chaoG=null;marcaC.visible=CHAO.length>0;if(!CHAO.length){R.shadowMap.needsUpdate=true;return}const M=mont();CHAO.forEach((i,k)=>{const [x,y,z]=lugCx(k),tampa=k%3<2&&k+1<CHAO.length;M.kit(tampa?'crate':INGR[i].c,x,y,z,0,.42);etiqueta(M,x,y,z,.42)});chaoG=M.fim();loja.add(chaoG);R.shadowMap.needsUpdate=true}
const umaCx=i=>peca(INGR[i].c,0,0,0,0,.4,null);
function pegaCx(p){const i=CHAO.pop(),k=p.cx.length;pintaChao();const de=lugCx(CHAO.length);voa(umaCx(i),V(...de),()=>V(p.g.position.x,.9+k*.33,p.g.position.z),.2);p.poeCx([...p.cx,i])}
function guardaCx(p){const l=p.cx.slice(),i=l.pop();p.poeCx(l);S.est[i]+=CXU;S.cxs[i]=Math.max(0,S.cxs[i]-1);conta('cx');if(p===EQ.estq)ganhaXP('estq',4);voa(umaCx(i),V(p.g.position.x,1.2,p.g.position.z),()=>V(3,1.2,-6.9),.22);pintaPrat()}
/* furgão: carroceria própria, rodas do KayKit City Builder */
function montaCami(){const M=mont(),cr='#fff3df',la='#ff7a2f',vi='#2b4a63';M.geo(cub(1.96,1.72,2.75,.17),cr,0,1.42,-.85).geo(cub(1.99,.3,2.6,.05),la,0,.86,-.85).geo(cub(1.7,.26,4.5,.08),'#33383f',0,.46,.05);
 const f=new T.Shape();f.moveTo(.38,.5);f.lineTo(2.2,.5);f.quadraticCurveTo(2.4,.52,2.4,.78);f.quadraticCurveTo(2.4,1.16,2.1,1.2);f.lineTo(1.86,1.26);f.lineTo(1.36,2);f.quadraticCurveTo(1.28,2.1,1.1,2.1);f.lineTo(.38,2.1);const cab=(w,b)=>new T.ExtrudeGeometry(f,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:6}).translate(0,0,-(w-2*b)/2).rotateY(-Math.PI/2);M.geo(cab(1.86,.08),la);
 M.geo(cub(1.5,.86,.06,.02),vi,0,1.67,1.72,-.6).geo(cub(1.99,.56,.72,.1),vi,0,1.62,.98).geo(cub(1.9,.2,.22,.07),'#c9d3d9',0,.52,2.45);for(const s of[-1,1])M.geo(esf(.13,12),'#fff6c9',s*.66,.84,2.44,0,0,0,V(1,1,.5),matL).geo(cub(.12,.2,.05,.02),'#d63c35',s*.8,.75,-2.24).geo(cub(.14,.22,.1,.03),'#33383f',s*1.06,1.42,1.5);M.geo(cub(1.5,1.2,.04,.01),'#f0dfc4',0,1.45,-2.24).geo(cub(.03,1.2,.05,.01),'#c9b594',0,1.45,-2.26);
 M.kit('food_burger',0,2.26,-.85,.4,1.25);const mt=matFur;for(const s of[-1,1]){const p=chapa(2.5,1.25,mt,s*.995,1.645,-.85,0);p.rotation.y=s*Math.PI/2;M.mais(p)}
 const g=M.fim(),sb=new T.Mesh(geoP,matSom);sb.scale.set(2.9,1,6);sb.position.y=.02;g.add(sb);CAMI.r=[];PECA.car_stationwagon.traverse(o=>{if(o.isMesh&&/wheel/.test(o.name)){const w=new T.Mesh(o.geometry,matC),e=o.name.includes('left')?1:-1,fr=o.name.includes('front');w.scale.setScalar(5.6);w.position.set(e*.84,.4,fr?1.42:-1.5);g.add(w);CAMI.r.push(w)}});g.rotation.y=Math.PI/2;g.traverse(o=>{o.castShadow=o.receiveShadow=false});g.position.set(-30,-.1,17.2);g.visible=false;C.add(g);CAMI.g=g}
const XCAM=1.2;
function passoCam(dt){const c=CAMI;if(!c.f){if(TRANS.length){c.f='liga';c.t=2.5}return}
 if(c.f==='liga'){if((c.t-=dt)<=0){c.f='vem';c.x=-27;c.carga=TRANS.splice(0)}return}
 let v=0;if(c.f==='vem'){v=Math.min(9.5,.7+(XCAM-c.x)*1.5);c.x+=v*dt;if(c.x>=XCAM-.04){c.f='desce';c.t=.35;toca('buzina');recado('O caminhão chegou')}}
 else if(c.f==='desce'){if((c.t-=dt)<=0){if(c.carga.length){const i=c.carga.shift();voa(umaCx(i),V(c.x-1.6,1.4,16.4),()=>{const l=lugCx(CHAO.length-1);return V(l[0],l[1],l[2])},.3);CHAO.push(i);pintaChao();c.t=.22;toca('poe')}else{c.f='vai';c.v=.3}}}
 else if(c.f==='vai'){v=c.v=Math.min(11,c.v+7*dt);c.x+=v*dt;if(c.x>Math.max(28,camP.x+26)){c.f=''}}
 c.g.visible=c.f!=='';c.g.position.x=c.x;for(const r of c.r)r.rotation.x+=v*dt/.4}
/* balãozinho do que falta em cima da estação */
const FALTA={};
function balaoF(l){const k=l.join();if(FALTA[k])return FALTA[k];const n=l.length,w=70+n*92;return FALTA[k]=new T.SpriteMaterial({map:texC(canv(w,190,g=>{g.fillStyle='#fff';g.strokeStyle='#e0304a';g.lineWidth=11;rr(g,9,9,w-18,138,42);g.fill();g.stroke();g.fillStyle='#e0304a';g.beginPath();g.moveTo(w/2-28,146);g.lineTo(w/2,186);g.lineTo(w/2+28,146);g.fill();l.forEach((i,j)=>g.drawImage(ICOI[i],35+j*92,32,92,92))})),depthTest:false,transparent:true})}
function pintaFalta(){pintaCard();nivelE();if(S.tut>=3&&S.met.length<3)poeMetas();for(const e of EST){if(!e.on||!e.i)continue;const l=RECEITA[e.i].filter(i=>S.est[i]<1);if(!e.sp){e.sp=new T.Sprite();e.sp.center.set(.5,0);e.sp.position.set(e.x,2.15,-6.2);e.sp.renderOrder=6;loja.add(e.sp)}e.sp.visible=l.length>0;if(l.length){e.sp.material=balaoF(l);e.sp.scale.set((70+l.length*92)/190*1.25,1.25,1)}}}
/* estoquista: rua <-> prateleira, por um caminho só dele */
const IDA=[[5,-4.6],[5,-.2],[2.25,-.2],[2.25,12.1]],VOLTA=[[2.25,-.2],[5,-.2],[5,-5.05],PRAT],CASA=[3,8.95];
function estoquista(dt){const p=EQ.estq;if(!p||ausente(p,'estq',dt))return;const n=nivT('estq');p.vel=3.3*(1+.08*(n-1))*ritmo('estq');p.anda(dt);p.t-=dt;const lim=[2,3,3,4,5][n-1];
 if(p.fase==='livre'){if(CHAO.length){p.fase='busca';p.ir(p.g.position.z<0?IDA:[[2.25,p.g.position.z],[2.25,12.1]])}else if(!p.andando&&!perto(p.g.position,CASA[0],CASA[1],.4))p.ir(p.g.position.z<0?[...IDA.slice(0,3),CASA]:[CASA])}
 else if(p.fase==='busca'&&!p.andando){p.olha(.9,dt);if(p.t<=0){if(CHAO.length&&p.cx.length<lim){pegaCx(p);p.t=.24}else if(p.cx.length){p.fase='volta';p.ir(VOLTA)}else p.fase='livre'}}
 else if(p.fase==='volta'&&!p.andando){p.olha(Math.PI,dt);if(p.t<=0){if(p.cx.length){guardaCx(p);p.t=.24}else p.fase='livre'}}
 p.anima(p.andando?'Walking_A':'Idle',p.andando?p.vel/2.6:1)}
function caixasJ(j,dt,p){const J=j.p;j.tCx-=dt;j.tDeixa-=dt;
 /* balcão cheio e caixas esperando: devolve os lanches para a cozinha, para liberar as mãos */
 if(CHAO.length&&J.leva.length&&p.z<-2.5&&p.z>-4.5&&Math.abs(p.x)<4.4&&J.leva.every(t=>BAL[t].length>=8)){if((j.tCheio+=dt)>.8){j.tCheio=.6;const l=J.leva.slice(),t=l.pop();J.poe(l);EST[t].q++;voa(esc1(t),V(p.x,1.5,p.z),()=>V(EST[t].x,1.2,-6.5),.3,()=>EST[t].p.poe(Array(EST[t].q).fill(t)))}}else j.tCheio=0;
 if(CHAO.length&&perto(p,ZC[0],ZC[1],1.45)){if(J.leva.length){if(j.tDeixa<=0){j.tDeixa=5;recado('Deixe os lanches no balcão antes')}}else if(j.tCx<=0&&J.cx.length<capCx(j)){pegaCx(J);j.tCx=.2;toca('pega')}}
 if(J.cx.length&&j.tCx<=0&&perto(p,PRAT[0],PRAT[1],1.2)){guardaCx(J);j.tCx=.18;toca('poe');if(!J.cx.length)gravar()}marcaP.visible=J.cx.length>0}
/* ---------- metas ---------- */
const conta=(k,n=1)=>{S.cnt[k]=(S.cnt[k]||0)+n};
const METAS={v0:{t:n=>'Venda '+n+' mistos',b:40,v:()=>valor(0)*.35},v1:{t:n=>'Venda '+n+' burgers',b:40,v:()=>valor(1)*.3,q:'l1'},v2:{t:n=>'Venda '+n+' naturais',b:30,v:()=>valor(2)*.3,q:'l2'},v3:{t:n=>'Venda '+n+' bebidas',b:30,v:()=>valor(3)*.35,q:'beb'},at:{t:n=>'Atenda '+n+' clientes',b:30,v:()=>valor(0)*.35+(tem('l1')?valor(1)*.13:0)+(tem('l2')?valor(2)*.1:0)},lim:{t:n=>'Limpe '+n+' mesas',b:20,v:()=>valor(0)*.6+(tem('l1')?valor(1)*.2:0)},gor:{t:n=>'Junte '+R$(n)+' de gorjeta',b:0,v:()=>1.2},cx:{t:n=>'Guarde '+n+' caixas',b:4,v:()=>12*mult(),q:'ing'},ru:{t:n=>'Venda '+n+' lanches no rush',b:20,v:()=>valor(1)*.35,q:'ing'}};
function novaMeta(menos){const g=COMPRAS.filter(c=>tem(c.id)).length,l=Object.keys(METAS).filter(k=>(!METAS[k].q||tem(METAS[k].q))&&k!==menos&&!S.met.some(m=>m&&m.k===k)),k=l[Math.floor(Math.random()*l.length)],M=METAS[k],n=k==='gor'?Math.max(5,Math.round(valor(0)*(1+g*1.2)*(gest()?.5:1)/5)*5):k==='cx'?(gest()?2:3)+Math.floor(g/3):Math.max(5,Math.round(M.b*(.5+g*.3)*(gest()?.45:1)/5)*5);return{k,n,i:S.cnt[k]||0,r:Math.max(10,Math.round(n*M.v()/5)*5)}}
function poeMetas(){if(S.tut<3)return;while(S.met.length<3)S.met.push(novaMeta())}
const andaM=m=>Math.min(m.n,Math.floor((S.cnt[m.k]||0)-m.i)),prontaM=()=>S.met.some(m=>andaM(m)>=m.n);
function recebeM(j){const m=S.met[j];if(!m||andaM(m)<m.n)return;entra(m.r,'e');S.met[j]=novaMeta(m.k);toca('compra');gravar()}
/* ---------- hora do rush ---------- */
let tRush=0,esperaR=150,ganhoR=0;const DUR=60;
function passoRush(dt){if(tRush>0){tRush-=dt;if(tRush<=0){tRush=0;esperaR=rnd(330,480);recado('Fim do rush: '+R$(ganhoR));toca('ok')}}else if(temIng()&&S.vend>60&&entraCli()&&(esperaR-=dt)<=0){tRush=DUR;ganhoR=0;tCheg=.2;toca('compra')}}
/* ---------- recado curto na tela ---------- */
let tRec=0;function recado(t){const vn=CAMI.f&&V(cl(CAMI.x||0,-6,6),1,17.2).project(cam);{let v=!!vn&&vn.y>-1.15;/* em pé, com o furgão na tela, o aviso ocupa o lugar da missão: não tapa a loja nem o furgão */if(v&&!deit()){const r=$('mis').getBoundingClientRect();if(r.height>30)for(const [k,x] of [['left',r.left],['top',r.top],['width',r.width],['height',r.height]])document.body.style.setProperty('--t'+k[0],x+'px');else v=false}document.body.classList.toggle('van',v)}$('tos').textContent=t;$('tos').className='on';tRec=2.8}
/* ---------- janelas de estoque, uniformes, metas e loja ---------- */
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const copiaC=(c,k)=>{const e=el('canvas',k);e.width=c.width;e.height=c.height;e.getContext('2d').drawImage(c,0,0);e.setAttribute('aria-hidden','true');return e};
let modo='mel',pedido=[0,0,0,0,0];
const TITULO={mel:'Melhorar',uni:'Uniformes',est:'Estoque',met:'Metas do dia',esc:'Escritório',fim:'',con:'Conversa'};
function pontos(n,mx){const v=el('div','ni');v.setAttribute('role','img');v.setAttribute('aria-label','Nível '+n+' de '+mx);for(let i=0;i<mx;i++)v.append(el('i',i<n?'on':''));return v}
function abaLoja(L){for(const k in REF){const r=REF[k],n=nl(k),mx=n>=LMAX,d=el('div','it am'),t=el('div'),b=el('button','cp',mx?'Máximo':R$(custoR(k)));d.append(copiaC(amostra(k,mx?n:n+1),'fo'));t.append(el('b','',r.n),el('small','',mx?r.s[n]:r.s[n+1]),el('small','ef',r.e),pontos(n,LMAX));b.disabled=mx||S.din<custoR(k);b.setAttribute('aria-label',r.n+', '+(mx?'máximo':r.s[n+1]+', '+b.textContent));b.onclick=()=>{const p=custoR(k);if(nl(k)>=LMAX||S.din<p)return;gasta(p,'x');S.lo[k]=nl(k)+1;toca('compra');mostra(k);refaz(k,true);expoe();gravar();gaveta();hud();marca()};d.append(t,b);L.append(d)}}
function janUni(L){const g=el('div','un');UNIF.forEach((u,i)=>{const meu=S.unis.includes(i),uso=S.uni===i,b=el('button','uc'+(uso?' on':'')),p=custoU(i);b.append(copiaC(fotoU(i)),el('b','',u.n),el('span',meu?'tg':'tg pr',uso?'Em uso':meu?'Usar':R$(p)));b.disabled=!meu&&S.din<p;b.setAttribute('aria-pressed',uso);b.onclick=()=>{if(!S.unis.includes(i)){if(S.din<p)return;gasta(p,'x');S.unis.push(i);S.u.unif=Math.min(NMAX,S.unis.length-1);toca('compra')}else toca('ok');S.uni=i;vesteTodos();gravar();gaveta();hud();marca()};g.append(b)});L.append(g,el('p','nt','Cada um novo atrai mais clientes. Na rua custa 10% menos.'))}
function janEst(L){const vem=CAMI.f==='liga'||CAMI.f==='vem'||CAMI.f==='desce'||TRANS.length>0;INGR.forEach((g,i)=>{if(!usaI(i))return;pedido[i]=cl(pedido[i],0,cabe(i));const d=el('div','it es'),t=el('div'),m=el('button','pm','−'),q=el('b','qt',pedido[i]),a=el('button','pm','+'),h=S.cxs[i],br=el('div','br'),f=el('i');f.style.width=Math.min(100,S.est[i]/capE()*100)+'%';br.append(f);if(S.est[i]<1)br.className='br z';t.append(el('b','',g.n),el('small','',S.est[i]+(h?'+'+h*CXU:'')+'/'+capE()),br);m.disabled=pedido[i]<1;a.disabled=pedido[i]>=cabe(i);m.setAttribute('aria-label','Menos '+g.n);a.setAttribute('aria-label','Mais '+g.n);m.onclick=()=>{pedido[i]--;gaveta()};a.onclick=()=>{pedido[i]++;gaveta()};const st=el('div','st');st.append(m,q,a);d.append(copiaC(ICOI[i],'fo'),t,st);L.append(d)});
 const c=custoP(pedido),r=el('div','ro'),b1=el('button','b2','Repor o que falta'),b2=el('button','cp',vem?'A caminho':c?'Pedir '+R$(c):'Pedir');b1.disabled=vem||!INGR.some((_,i)=>cabe(i)>0);b1.onclick=()=>{pedido=[0,0,0,0,0];let s=S.din;for(;;){const i=[0,1,2,3,4].filter(i=>cabe(i)-pedido[i]>0&&precoC(i)<=s).sort((x,y)=>S.est[x]+(S.cxs[x]+pedido[x])*CXU-S.est[y]-(S.cxs[y]+pedido[y])*CXU)[0];if(i===undefined)break;pedido[i]++;s-=precoC(i)}const nada=!soma(pedido);gaveta();if(nada)$('rn').textContent='Falta dinheiro para uma caixa'};
 b2.disabled=vem||!c||S.din<c;b2.onclick=()=>{if(b2.disabled||!pede(pedido))return;pedido=[0,0,0,0,0];S.te=Math.max(S.te,4);toca('compra');gravar();fecha();recado('Pedido feito! O caminhão já vem');hud()};r.append(b1,b2);const n=el('p','nt',vem?'O caminhão está a caminho.':dE<1?'Preço do Atacado: 10% menos':'1 caixa = '+CXU+' unidades. No Atacado, na rua, é mais barato.');$('cx').append(n,r);n.id='rn';r.id='rp'}
function janMet(L){poeMetas();S.met.forEach((m,j)=>{const a=andaM(m),ok=a>=m.n,d=el('div','it'),t=el('div'),b=el('button','cp',ok?'Receber':R$(m.r)),br=el('div','br'),f=el('i');f.style.width=a/m.n*100+'%';br.append(f);t.append(el('b','',METAS[m.k].t(m.n)),el('small','',ok?'Prêmio: '+R$(m.r):(m.k==='gor'?R$(a)+' de '+R$(m.n):a+' de '+m.n)),br);b.disabled=!ok;b.setAttribute('aria-label',(ok?'Receber ':'Prêmio ')+R$(m.r));b.onclick=()=>{recebeM(j);gaveta();hud();marca()};d.append(t,b);L.append(d)});L.append(el('p','nt',gest()?'As metas trocam a cada dia':'Recebeu uma, chega outra no lugar.'))}
/* câmera mostra o que acabou de mudar */
let foco=null,tFoco=0,desl=0,vDesl=0;
function mostra(k){foco=k;tFoco=1.7;vDesl=0;$('gav').className='claro';const f=REF[k].f;for(let i=0;i<12;i++)BRI.push({p:V(f[0]+rnd(-4.5,4.5),rnd(.6,1.6),f[1]+rnd(-1.5,1.5)),t:-i*.035})}
const BRI=[];let geoB=null;
function brilhos(dt){for(let i=BRI.length-1;i>=0;i--){const b=BRI[i];b.t+=dt;if(b.t<0)continue;if(!b.o){geoB=geoB||(()=>{const M=mont();M.geo(new T.OctahedronGeometry(.17),'#ffe08a',0,0,0,0,0,0,1,matV);return M.so()})();b.o=new T.Mesh(geoB,matL);C.add(b.o)}const k=b.t/.8;if(k>=1){C.remove(b.o);BRI.splice(i,1);continue}b.o.position.set(b.p.x,b.p.y+k*1.5,b.p.z);b.o.rotation.y=k*7;b.o.scale.setScalar(Math.sin(k*Math.PI)*1.2+.01)}}
/* textos de ajuda do estoque: o que fazer e onde fica a seta */
const vemCx=()=>TRANS.length>0||['liga','vem','desce'].includes(CAMI.f);
function ajudaE(){if(!temIng())return null;if(J.cx.length)return['Leve as caixas para o estoque',[PRAT[0],PRAT[1],.7]];const ens=S.te>0&&S.te<3,f=falta();if(ens&&!soma(S.cxs)){S.te=3;return null}if(!ens&&(!f.length||S.tut<3))return null;
 if(CHAO.length&&(ens||!naPosto('estq')))return[ens?'Entrega grátis! Pegue as caixas na calçada':'Pegue as caixas na calçada',[ZC[0],ZC[1],.6]];if(ens||vemCx())return[ens?'Entrega grátis a caminho':'O caminhão já vem',null];if(EQ.estq&&CHAO.length+EQ.estq.cx.length)return null;return['Acabou '+'oaoao'[f[0]]+' '+INGR[f[0]].n.toLowerCase()+': faça um pedido',null]}
/* ====================================================================
   VERSÃO 3: dia de trabalho, equipe com nome, nível e salário, contas e escritório
   S = a loja (dinheiro, equipe, contas). JOGS = quem está jogando (posição, mãos, melhorias dele).
   ==================================================================== */
/* ---------- dinheiro: tudo que entra e sai passa por aqui e cai no caderno do dia ----------
   v vendas, g gorjetas, i ingredientes, s salários, c contas, m multas, x compras e melhorias, e prêmios e extras */
const FINK=['v','g','i','s','c','m','x','e'],fin0=()=>Object.fromEntries(FINK.map(k=>[k,0]));
const anota=(k,v)=>{S.fin[k]+=v};
const gasta=(v,k)=>{S.din=cent(S.din-v);anota(k,v)},entra=(v,k)=>{S.din=cent(S.din+v);anota(k,v)};
const saldo=()=>cent(S.din+S.cx);
/* contas saem do bolso e, se faltar, do caixa. Nunca fica negativo */
function gastaT(v,k){v=cent(v);if(saldo()+1e-6<v)return false;const a=Math.min(S.din,v);S.din=cent(S.din-a);S.cx=Math.max(0,cent(S.cx-(v-a)));anota(k,v);pintaNotas();return true}
const lucro=f=>cent(f.v+f.g+f.e-f.i-f.s-f.c-f.m);
/* sorteio guardado no jogo: recarregar a página não muda o resultado */
const sorte=()=>{S.sem=(S.sem*1103515245+12345)%2147483648;return S.sem/2147483648},escolhido=l=>l[Math.floor(sorte()*l.length)];
/* ---------- equipe ---------- */
const FUNC={caixa:{f:'Caixa',s:30,t:130,x:40,p:60,al:12},chap1:{f:'Chapeiro',s:34,t:170,x:60,p:130,al:11},chap2:{f:'Chapeiro',s:34,t:170,x:60,p:130,al:13},atend:{f:'Atendente',s:28,t:160,x:24,p:300,al:13},estq:{f:'Estoquista',s:30,t:180,x:30,p:420,al:12}};
/* vagas: cada função e os lugares dela na loja */
const VAGA={caixa:{n:'Caixa',d:'Atende a fila',l:['caixa']},chap:{n:'Chapeiro',d:'Leva os lanches ao balcão',l:['chap1','chap2']},atend:{n:'Atendente',d:'Limpa e divide a gorjeta',l:['atend']},estq:{n:'Estoquista',d:'Busca as caixas',l:['estq']}};
const NOMES={rogue:['Bia','Rosa','Dora','Lúcia','Carla','Vera','Nina','Tânia','Marta','Cida'],mage:['Caio','Nando','Beto','Jorge','Léo','Rui','Zeca','Pedro','Igor','Chico']};
const VIS=[['#6b3a22','#f3b189'],['#2b2320','#a86b47'],['#c98a3d','#f3b189'],['#8a4f2a','#d99a6c'],['#1f1a19','#7b4a30'],['#3a2519','#d99a6c'],['#b5532a','#f3b189'],['#1f1a19','#a86b47']];
const FORTE={ra:'Anda rápido',ap:'Aprende rápido',ec:'Salário menor',an:'Bom humor'};
const VELHOS={caixa:['Bia','rogue',0],chap1:['Nando','mage',1],chap2:['Rosa','rogue',2],atend:['Caio','mage',3],estq:['Dora','rogue',4]};
const HAL=[11,12,13],fichaN=(id,n=1)=>({n,x:0,al:FUNC[id].al,nm:VELHOS[id][0],md:VELHOS[id][1],vi:VELHOS[id][2],sf:1,fo:'an',hu:75,pt:0,fr:0,mt:'',di:0,av:0,cv:0,tb:0}),ficha=id=>S.eqp[id]||(S.eqp[id]=fichaN(id)),niv=id=>S.eqp[id]?S.eqp[id].n:1,nomeE=id=>ficha(id).nm;
/* força do treino: nível 5 = o antigo treino no máximo */
const nivT=id=>ehDi(id)?1:niv(id),ef=id=>1.25*(nivT(id)-1),SALN=[1.1,2.3,4.6,8.6,14],salC=(id,e)=>Math.round(FUNC[id].s*SALN[e.n-1]*mult()*e.sf),salario=id=>salC(id,ficha(id)),xpP=id=>FUNC[id].x*[1,2.5,5,9,1e9][niv(id)-1],custoT=id=>Math.round(FUNC[id].t*Math.pow(2.3,niv(id)-1)*Math.pow(2.3,S.loja-1)/5)*5;
const time=()=>Object.keys(FUNC).filter(tem),folha=()=>time().reduce((a,id)=>a+salario(id),0);
const ritmo=id=>agil()*(ficha(id).fo==='ra'?1.1:1)*(S.contas.some(c=>c.k==='s')?.8:1)*(reb(id)?.65:1);
/* trabalho feito: conta experiência e pontos para o funcionário do mês */
const ganhaXP=(id,v)=>{if(!EQ[id]||ehDi(id))return;const e=ficha(id);e.x=Math.min(xpP(id),e.x+v*(1+.15*nm('mesa'))*(e.fo==='ap'?1.3:1));e.pt+=v/FUNC[id].x};
const treinavel=id=>!foraH(id)&&!ehDi(id)&&niv(id)<5&&ficha(id).x>=xpP(id);
function treina(id){const p=custoT(id);if(!treinavel(id)||S.din<p)return false;gasta(p,'x');const e=ficha(id);e.n++;e.x=0;e.hu=Math.min(100,e.hu+10);toca('compra');if(EQ[id])brilha(EQ[id].g.position.x,EQ[id].g.position.z,1);gravar();return true}
const naPosto=id=>!!EQ[id]&&!EQ[id].aus;
const vagaLivre=g=>VAGA[g].l.find(id=>!tem(id)),temIng=()=>tem('l1')||tem('l2'),podeVaga=g=>g!=='estq'||temIng();
const custoC=(id,e)=>Math.round(FUNC[id].p*(id==='chap2'||(id==='chap1'&&tem('chap2'))?4:1)*(e.n>1?2:1)*Math.pow(2.3,S.loja-1)/5)*5;
/* tom de pele de cada visual, do claro ao escuro */
const TOM=VIS.map(v=>['#f3b189','#d99a6c','#a86b47','#7b4a30'].indexOf(v[1])),outraCara=(a,b)=>a.md!==b.md&&Math.abs(TOM[a.vi]-TOM[b.vi])>1;
/* par = o outro candidato da mesma função */
function candidato(g,usados,par){const so=sorte()<.5?'rogue':'mage',md=par?par.md==='rogue'?'mage':'rogue':so,vs=VIS.map((v,i)=>i).filter(i=>!par||Math.abs(TOM[i]-TOM[par.vi])>1),l=NOMES[md].filter(n=>!usados.includes(n)),nm=escolhido(l.length?l:NOMES[md]),fo=escolhido(Object.keys(FORTE));usados.push(nm);return{n:sorte()<.3?2:1,nm,md,vi:escolhido(vs),fo,sf:cent((fo==='ec'?.8:.95)+sorte()*.12)}}
function novosCand(){const u=time().map(nomeE);for(const g in VAGA){const l=[];for(let i=0;i<2;i++)l.push(candidato(g,u,l[0]));l[0].n=1;S.cand[g]=l}}
/* jogo salvo antes desta regra: troca só quem repete nome ou rosto */
function arrumaCand(){const u=time().map(nomeE);for(const g in VAGA){const l=S.cand[g]||[];l.forEach((c,i)=>{const par=i?l[0]:null;if(u.includes(c.nm)||par&&!outraCara(c,par))l[i]=Object.assign(candidato(g,u,par),{n:c.n});else u.push(c.nm)})}}
function contrata(g,i){const id=vagaLivre(g),c=S.cand[g]&&S.cand[g][i];if(!id||!c||!podeVaga(g))return false;const p=custoC(id,c);if(S.din<p)return false;gasta(p,'x');S.c[id]=true;const irm=VAGA[g].l.find(x=>x!==id&&tem(x)),al=irm&&ficha(irm).al===FUNC[id].al?HAL.find(h=>h!==ficha(irm).al):FUNC[id].al;S.eqp[id]=Object.assign(fichaN(id,c.n),c,{al});
 const u=[...time().map(nomeE),...Object.values(S.cand).flatMap(l=>l.map(c=>c.nm))];S.cand[g][i]=candidato(g,u,S.cand[g][1-i]);ergue(id);if(EQ[id]){if(noite())some(EQ[id]);else volta(EQ[id]);if(EQ[id].aus==='fora')EQ[id].depois='casa'}toca('compra');recado(c.nm+' entrou para a equipe');if(!S.ges)S.ges=1;gravar();return true}
function demite(id,semPagar){if(!tem(id))return;const p=EQ[id],e=ficha(id);if(S.imp&&S.imp.id===id)S.imp=null;if(p&&p.cad)loja.remove(p.cad);if(!semPagar&&!noite())gastaT(Math.min(saldo(),salario(id)),'s');delete S.c[id];delete S.eqp[id];delete EQ[id];if(p){if(p.leva.length)for(const t of p.leva)EST[t].q++;for(const i of p.cx)CHAO.push(i);p.poe([]);p.poeCx([]);if(CHAO.length)pintaChao();if(p.aus==='fora')p.fora();else{p.aus='sai';p.depois='fim';p.ir(rotaSai(p,xFora(longeJ())));SAINDO.push(p)}}if(id==='caixa')mcx.visible=true;recado(e.nm+' saiu da equipe');gravar()}
let SAINDO=[];
/* ---------- entrar e sair a pé ---------- */
const ladoFora=()=>Math.abs(camP.x)>7?-Math.sign(camP.x)*14:0;
const xFora=(l)=>{const k=ladoFora();return k?k+rnd(-1,1):(Math.random()<.5?-1:1)*(l?rnd(12.5,14.5):rnd(4,8))};
const longeJ=()=>J.g.position.z>3||innerWidth>innerHeight;
function rotaSai(p,x){const a=p.g.position,r=[];if(a.z<-2.6)r.push([5,Math.min(a.z,-3.2)],[5,-.2],[2.25,-.2]);else if(a.z<-.1)r.push([5,-.2],[2.25,-.2]);else if(a.x>4.4&&a.z<.5)r.push([5,-.2],[2.25,-.2]);else r.push([a.x<-1.5?-2.7:a.z>7?2.25:1.3,a.z]);const u=r[r.length-1];r.push([u[0],RUA],[x,RUA]);return r}
function rotaEntra(p){const [x,z]=p.casa;if(z>7)return[[2.25,RUA],[2.25,z],[x,z]];if(z>-.5)return[[1.3,RUA],[1.3,z],[x,z]];return[[2.25,RUA],[2.25,-.2],[5,-.2],[5,-3.6],[x,z]]}
function some(p){p.aus='fora';p.g.visible=false;p.rota=[]}
function volta(p){p.g.position.set(xFora(longeJ()),0,RUA);p.g.visible=true;p.aus='vem';p.depois='';p.ir(rotaEntra(p))}
const livreP=p=>!p.leva.length&&!p.cx.length&&p.fase==='livre';
/* devolve true quando a pessoa não está no posto (o resto da rotina dela não roda) */
function ausente(p,id,dt){if(p.aus==='dodoi'){p.anima('Sit_Chair_Idle');if((p.tD-=dt)<=0)fimAcid(p,id);return true}if(rebelde(p,id,dt))return true;
 if(!p.aus&&p.quer&&livreP(p)){p.aus='sai';p.depois=p.quer;p.quer='';p.alvo=-1;p.ir(rotaSai(p,xFora(longeJ())))}
 if(!p.aus)return false;
 if(p.aus==='sai'||p.aus==='vem'){p.vel=3.9;const ch=p.anda(dt);p.anima('Walking_A',1.5);if(ch){if(p.aus==='sai')some(p);else{p.aus='';p.fase='livre'}}}
 else if(p.aus==='fora'&&p.depois==='almoco'&&S.hd>=(ficha(id).al-7)*HS)volta(p);else if(p.aus==='fora'&&p.depois==='atraso'&&S.hd>=26)volta(p);
 return true}
/* ---------- o dia: 8h às 18h, 30 segundos cada hora ---------- */
const DIA=300,HS=30,ULT=12,gest=()=>S.ges>0,noite=()=>gest()&&S.fase==='noite',entraCli=()=>!gest()||(S.fase==='dia'&&S.hd<DIA-ULT);
let tFim=0,tLimpou=0;
const CICLO=['l','a','g','r'],CONTA={l:{n:'Luz',a:'a luz',i:'<path d="M13 2.8L5.5 13.5h5.2L10 21.2l8-11.4h-5.4z"/>'},a:{n:'Água',a:'a água',i:'<path d="M12 3.2c3.6 4.3 6 7.4 6 10.6a6 6 0 01-12 0c0-3.2 2.4-6.3 6-10.6z"/>'},g:{n:'Gás',a:'o gás',i:'<path d="M12 3c1 3.5 5.5 5.3 5.5 10.5a5.5 5.5 0 01-11 0c0-2.2 1-3.7 2.2-5 .3 1.7 1 2.5 1.8 2.8-.2-2.8 0-5.8 1.5-8.3z"/>'},r:{n:'Aluguel',a:'o aluguel',i:'<path d="M3.5 11.5L12 4l8.5 7.5M6 10v10h12V10M10 20v-5.5h4V20"/>'},s:{n:'Salários',a:'os salários',i:'<circle cx="9" cy="8" r="3.5"/><path d="M2.8 20c.3-4 2.7-6 6.2-6s5.9 2 6.2 6M16 5a3.5 3.5 0 010 6.5M18 14.5c2 .8 3 2.7 3.2 5.5"/>'}};
const descA=()=>1-.05*nm('arq'),prazoC=()=>2+nm('sofa');
/* o que cada conta mede enquanto a loja funciona */
function mede1(dt){const n=EST.filter(e=>e.on).length,ms=MESAS.filter((_,i)=>temM(i)).length;S.med.l+=dt*.17*(1+.5*n+.12*ms+.12*(nl('fac')+nl('dec')))*(1-.08*nl('equ'))*mult()*(1+.12*nl('par'))}
function valorConta(k){const m=S.med;let v;if(k==='r'){v=(30+12*MESAS.filter((_,i)=>temM(i)).length+8*Object.values(S.lo).reduce((a,b)=>a+b,0))*mult()+m.v*.12;m.v=0}else{v=m[k];m[k]=0}return Math.max(1,cent(v*descA()))}
function poeConta(k,v,d){const c=S.contas.find(c=>c.k===k);if(c){c.v=cent(c.v+v);c.n=1}else S.contas.push({k,v:cent(v),m:0,d,n:1})}
const totC=c=>cent(c.v+c.m),devida=c=>c.k==='s'||c.d<S.dia||(c.d===S.dia&&S.fase==='noite');
function pagaC(c){const t=totC(c);if(saldo()+1e-6<t)return false;gastaT(c.v,c.k==='s'?'s':'c');if(c.m)gastaT(c.m,'m');S.contas=S.contas.filter(x=>x!==c);return true}
function contador(){if(!nv('cont'))return;for(const c of S.contas.slice().sort((a,b)=>(b.k==='s')-(a.k==='s')||a.d-b.d))pagaC(c)}
/* o relógio começa com a primeira contratação ou com o burger; as contas da casa só depois do burger */
function comecaGest(){S.ges=2;S.dia=1;S.hd=0;S.fase='dia';S.fin=fin0();S.s0=saldo();S.med={l:0,a:0,g:0,v:0};novasMetas();aviso('O dia começou','A loja abre às 8h e fecha às 18h. No fim do dia você vê quanto sobrou. As contas chegam no escritório.','',gravar,'Vamos lá')}
function novasMetas(){S.met=[];poeMetas()}
function passoDia(dt){if(S.tut<3)return;if(!gest()&&tem('l1'))S.ges=1;if(S.ges===1&&$('gav').hidden&&$('avi').hidden)comecaGest();if(S.ges<2)return;if(S.fase==='noite'&&S.cx>0)recolhe();
 if(S.fase==='dia'){const h0=S.hd;S.hd+=dt;mede1(dt);
  for(const id in EQ){const p=EQ[id],t=(ficha(id).al-8)*HS;if(h0<t&&S.hd>=t&&!p.aus){p.quer='almoco';recado(nomeP(id)+' foi almoçar')}
   if(!p.aus){p.tt=(p.tt||0)+dt;if(id==='caixa'?FILA.length>=4:p.fase!=='livre')p.to=(p.to||0)+dt}}
  S.suj+=((SEATS.filter(s=>s.sujo).length>1?1:0)-S.suj)*dt/60;
  if(S.imp&&S.imp.tp==='c'&&!S.imp.f&&S.hd>=S.imp.h){const i=S.imp.id,p=EQ[i],q=p&&p.g.position;if(p&&!p.aus&&p.fase!=='limpa'&&(i!=='atend'||Math.abs(q.x-1.3)<.3||Math.abs(q.x+2.7)<.3||S.hd>S.imp.h+25)&&(i!=='estq'||q.z>8||Math.abs(q.x-2.25)<.3))acidente(i);else if(S.hd>S.imp.h+70)S.imp=null}
  if(S.hd>=DIA){S.hd=DIA;S.fase='fim';tFim=tLimpou=0;recado('Fechando a loja');toca('ok')}}
 else if(S.fase==='fim'){tFim+=dt;const cli=GENTE.some(c=>c.fase!=='sai');if(cli&&tFim>38)for(const c of GENTE.slice())if(c.fase!=='sai'){if(c.fase==='fila')FILA.splice(FILA.indexOf(c),1);embora(c,false)}
  if(!cli){if(!tLimpou)tLimpou=tFim;for(const id in EQ){const p=EQ[id];if(!p.aus&&!p.quer&&(id!=='atend'||!SEATS.some(s=>s.sujo)))p.quer='casa';else if(p.aus==='fora')p.depois='casa'}
   if(Object.values(EQ).every(p=>p.aus==='fora')||tFim-tLimpou>30)fechaDia()}}}
function recolhe(){for(const s of SEATS)if(s.gor>0){const g=cent(tem('atend')&&!foraH('atend')?s.gor/2:s.gor);s.gor=0;if(s.din){loja.remove(s.din);s.din=null}conta('gor',g);entra(g,'g')}if(S.cx>0){S.din=cent(S.din+S.cx);S.cx=0;pintaNotas()}}
function fechaDia(){S.fase='noite';recolhe();for(const id in EQ){const p=EQ[id];if(p.leva.length)for(const t of p.leva)EST[t].q++;for(const i of p.cx)CHAO.push(i);if(p.cx.length)pintaChao();p.poe([]);p.poeCx([]);p.fase='livre';p.quer='';p.depois='casa';some(p)}
 S.met.forEach((m,j)=>{if(andaM(m)>=m.n){entra(m.r,'e');S.met[j]=null}});S.met=S.met.filter(Boolean);
 contador();const f=folha();if(f){if(S.contas.some(c=>c.k==='s')||!gastaT(f,'s'))poeConta('s',f,S.dia)}
 for(const c of S.contas)if(c.k!=='s'&&c.d<=S.dia)c.m=cent(Math.min(c.v*.2,c.m+c.v*.05));contador();humorDia();
 if(S.dia%7===0)doMes();
 S.hist.push(Object.assign({d:S.dia},Object.fromEntries(FINK.map(k=>[k,cent(S.fin[k])]))));S.hist=S.hist.slice(-12);
 JOGS.forEach(j=>{j.joy.x=j.joy.z=0});gravar();abre('fim')}
/* o caderno do dia continua valendo à noite; fecha de vez quando abre o dia seguinte */
/* o que foi pago à noite entra no resumo daquele dia */
function acertaDia(){const u=S.hist[S.hist.length-1];if(u&&u.d===S.dia)for(const k of FINK)u[k]=cent(S.fin[k])}
function abreDia(){if(S.fase!=='noite')return;limpaRoupa();acertaDia();S.dia++;S.hd=0;S.fase='dia';S.fin=fin0();S.s0=saldo();let c=null;if(tem('l1')){S.dc++;const k=CICLO[(S.dc-1)%4];poeConta(k,valorConta(k),S.dia+prazoC()-1);c=CONTA[k].a}contador();for(const id of time()){const e=ficha(id),d=e.di===S.dia-1&&e.di>0;if(e.fr<S.dia)e.mt='';if(d&&EQ[id]){vesteP(EQ[id],id);if(EQ[id].pn)EQ[id].pn.visible=false}}sorteiaDia();if(S.dia%2)novosCand();novasMetas();tRush=0;esperaR=rnd(198,222);tCheg=2.5;
 Object.keys(EQ).forEach(id=>{const p=EQ[id];if(foraH(id)){some(p);p.depois='falta'}else if(reb(id)){some(p);p.depois='atraso'}else volta(p)});recado('Dia '+S.dia+(c?': chegou '+c:''));toca('compra');gravar();hud(true);avisaDia()}
/* ao recarregar no meio do dia, cada um volta para onde estaria */
function poeEquipe(){if(S.ges<2)return;for(const id in EQ){const p=EQ[id],a=(ficha(id).al-8)*HS;if(S.fase==='noite'){p.depois='casa';some(p)}else if(foraH(id)){p.depois='falta';some(p)}else if(S.fase==='dia'&&S.hd>=a&&S.hd<a+HS){p.depois='almoco';some(p)}}}
/* ---------- funcionário do mês: a cada 7 dias ---------- */
const MOTIVO={caixa:'atendeu a fila com agilidade',chap1:'não deixou faltar lanche',chap2:'não deixou faltar lanche',atend:'deixou as mesas limpas',estq:'manteve o estoque cheio'};let quaG=null;
function doMes(){const l=time().map(id=>[id,ficha(id).pt*(.6+ficha(id).hu/125)]).sort((a,b)=>b[1]-a[1]);for(const [id] of l)ficha(id).pt=0;if(!l.length||l[0][1]<=0)return;const e=ficha(l[0][0]);S.mes={nm:e.nm,md:e.md,vi:e.vi,id:l[0][0]};e.hu=Math.min(100,e.hu+12);pintaQuadro()}
function pintaQuadro(){descarta(quaG);quaG=null;if(!temEsc())return;const c=canv(256,320,(g,w,h)=>{g.fillStyle='#fff6e8';g.fillRect(0,0,w,h);g.fillStyle='#ff7a2f';g.fillRect(0,0,w,66);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 27px '+FONTE;g.fillText('FUNCIONÁRIO',w/2,22);g.fillText('DO MÊS',w/2,49);g.fillStyle='#ffe1a8';rr(g,38,80,180,176,22);g.fill();
  if(S.mes){g.save();rr(g,38,80,180,176,22);g.clip();g.drawImage(fotoP(S.mes.id,S.mes),40,78,176,176);g.restore();g.fillStyle='#33211a';g.font='800 44px '+FONTE;g.fillText(S.mes.nm,w/2,290)}else{g.fillStyle='#f3b94a';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?26:60;g.lineTo(w/2+Math.cos(a)*r,170+Math.sin(a)*r)}g.fill();g.fillStyle='#9b8b7e';g.font='800 30px '+FONTE;g.fillText('Quem será?',w/2,290)}});
 const M=mont();M.geo(cub(1.12,1.36,.1,.04),'#8a5a33',-1.44,3.22,-7.93).mais(chapa(.96,1.2,matT(c),-1.44,3.22,-7.87,0));quaG=M.fim();loja.add(quaG)}
/* parado na frente do quadro: conta o motivo em uma linha */
function vePlaca(j,dt){const p=j.p.g.position;if(!S.mes||j.p.mov||j.p.leva.length||!perto(p,-1.44,-5.2,.9)){j.tPar=Math.min(0,j.tPar);if(j.tPar<0)j.tPar+=dt;return}j.tPar+=dt;if(j.tPar>1.2){j.tPar=-40;recado(S.mes.nm+' '+MOTIVO[S.mes.id])}}
/* ---------- luz do dia ---------- */
const CEU=['#8ccfb6','#efb98c','#34566a'].map(c=>hx(c)),SOLC=['#fff1d6','#ffbf86','#a9bfff'].map(c=>hx(c)),corT=new T.Color();let kTar=0,kNoi=0,luzT=-1,matCeu=null;
function luz(dt){const t=gest()?cl((S.hd-205)/80,0,1):0,n=noite()?1:0,k=1-Math.exp(-dt*1.6);kTar+=(t-kTar)*k;kNoi+=(n-kNoi)*k;const q=kTar*10+kNoi*100;if(Math.abs(q-luzT)<.002)return;luzT=q;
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
const MOB={mesa:{n:'Mesa',s:['Mesa simples','Mesa|grande','Mesa|escura','Mesa|de chefe'],e:'Equipe aprende mais',p:220,q:[-7.45,-5.15]},arq:{n:'Arquivo',s:['Caixote','Armário','Estante','Estante|dupla'],e:'Contas 5% menores',p:260,q:[-11.35,-5.15]},sofa:{n:'Descanso',s:['Cadeira','Cadeiras|e tapete','Sofá|e planta','Sala|completa'],e:'Mais prazo nas contas',p:180,q:[-9.6,-2.75]}};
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
function nomes(){const a=J.g.position,l=[],w=innerWidth,h=altT(),px=h/(2*dist*Math.tan(cam.fov*Math.PI/360)),H=cl(17/px,.42,.62);const poe=(p,t,d,hm)=>{if(!p.pn){p.pn=new T.Sprite();p.pn.renderOrder=6;p.pn.center.set(.5,0);p.g.add(p.pn)}p.pn.visible=!!t&&p.g.visible;if(p.pn.visible){const q=placaN(t,hm);p.pn.material=q.m;p.pn.scale.set(H*q.l,H,1);p.pn.position.y=p.ch&&p.toq?2.95:2.72;l.push([d,p,H*q.l/2,H])}},tf=h/(2*Math.tan(cam.fov*Math.PI/360)),sr=caixaSeta(tf);
 for(const j of JOGS)poe(j.p,j.p===J?S.mar.dono:'',-1);for(const id in EQ){const p=EQ[id],q=p.g.position,d=(q.x-a.x)**2+(q.z-a.z)**2;poe(p,nomeP(id),d,ehDi(id)?2:hum(ficha(id)))}
 cadaL(L=>{if(L.g&&L.v)for(const p of L.ps)poe(p,p.nmR,40)});
 l.sort((x,y)=>x[0]-y[0]);const f=[];for(const [d,p,m0,k0] of l){v1.copy(p.g.position);v1.y+=p.pn.position.y;const e=tf/-v2.copy(v1).applyMatrix4(cam.matrixWorldInverse).z,m=m0*e,k=k0*e,g=p.pn.oc?9:4;v1.project(cam);let x=(v1.x*.5+.5)*w;const y=(-v1.y*.5+.5)*h,naS=sr&&x+m>sr[0]-g&&x-m<sr[1]+g&&y>sr[2]&&y-k<sr[3];
  if(d<0){const a=!naS?0:x<(sr[0]+sr[1])/2?sr[0]-4-x-m:sr[1]+4-x+m,z=p.pn.dx||0;p.pn.dx=z+(a-z)*.25;x+=p.pn.dx;p.pn.center.x=.5-p.pn.dx/(2*m)}p.pn.oc=d>=0&&(naS||x-m<3||x+m>w-3)||f.some(q=>Math.abs(q[0]-x)<q[2]+m+g&&y-k<q[1]+g&&q[1]-q[3]<y+g);if(p.pn.oc)p.pn.visible=false;else f.push([x,y,m,k])}}
/* ---------- janelas: escritório e fechamento ---------- */
let abaE=0,certeza='';const ABE=['Empregos','Equipe','Contas','Marca','Dias'],svg=d=>'<svg viewBox="0 0 24 24">'+d+'</svg>',cifra=(v,k)=>el('b',(v<0?'neg':v>0?'pos':'zer')+(k?' '+k:''),(v<0?'-':'')+R$c(Math.abs(v)));
const FEO={};function fotoP(id,e){const k=[id.slice(0,4),e.md,e.vi,S.uni].join();if(FEO[k])return FEO[k];const p=vesteP(new Pessoa(e.md,{},0,0),id,S.uni,e);C.remove(p.g);p.sb.visible=false;p.g.rotation.y=.3;p.mx.setTime(.4);const c=fotoO(p.g,144,144,[0,1.95,5.4],[0,1.56,0],20);p.fora();return FEO[k]=c}
const quando=d=>d<S.dia?'Atrasada':d===S.dia?(S.fase==='noite'?'Venceu hoje':'Vence hoje'):d===S.dia+1?'Vence amanhã':'Vence dia '+d;
const quadroL=l=>{const r=el('div','qd');for(const [a,b] of l){const e=el('div');e.append(el('span','',a),typeof b==='string'?el('b','',b):b);r.append(e)}return r};
function janContas(L){for(const c of S.contas)c.n=0;const l=S.contas.slice().sort((a,b)=>(b.k==='s')-(a.k==='s')||a.d-b.d);l.forEach(c=>{const d=el('div','it ct'),i=el('span','ci'),t=el('div'),b=el('button','cp d2');b.append(el('span','','Pagar'),el('span','',R$c(totC(c))));i.innerHTML=svg(CONTA[c.k].i);t.append(el('b','',CONTA[c.k].n),el('small',devida(c)?'ru':'',c.k==='s'?'Equipe lenta':c.m?'Multa '+R$c(c.m):quando(c.d)));b.disabled=saldo()<totC(c);b.onclick=()=>{if(pagaC(c)){toca('compra');gravar();gaveta();hud()}};d.append(i,t,b);L.append(d)});
 if(!l.length)L.append(el('p','vz','Tudo pago'));const q=[['Salários por dia',R$(folha())],['Prazo para pagar',prazoC()+' dias']];if(tem('l1'))q.splice(1,0,['Amanhã chega',CONTA[CICLO[S.dc%4]].a]);L.append(quadroL(q))}
function janVagas(L){arrumaCand();const ab=Object.keys(VAGA).filter(g=>vagaLivre(g)&&podeVaga(g));if(!ab.length)L.append(el('p','vz','Nenhuma vaga aberta'));for(const g of ab){const v=VAGA[g],id=vagaLivre(g),h=el('div','vg');h.append(el('b','',v.n),el('small','',v.d));L.append(h);
  (S.cand[g]||[]).forEach((c,i)=>{const d=el('div','it am eqp'),t=el('div'),p=custoC(id,c),b=el('button','cp d2');b.append(el('span','','Contratar'),el('span','',R$(p)));const hn=el('b','',c.nm+' ');hn.append(el('small','','Nível '+c.n));t.append(hn,el('small','',FORTE[c.fo]),el('small','',R$(salC(id,c))+'/dia'));b.disabled=S.din<p;b.setAttribute('aria-label','Contratar '+c.nm+' por '+R$(p));b.onclick=()=>{if(contrata(g,i)){gaveta();hud();marca()}};d.append(copiaC(fotoP(id,c),'fo'),t,b,el('small','ef pg',sePaga(id,c)));L.append(d)})}}
function janEquipe(L,al){for(const id of time()){const e=ficha(id),mx=e.n>=5,ok=treinavel(id),d=el('div','it am eqp'),t=el('div'),b=el('button','cp d2'),br=el('div','br xp'),f=el('i');br.setAttribute('role','img');br.setAttribute('aria-label','Experiência');const fo=foraH(id);if(fo)b.append(el('span','','Diarista'),el('span','',R$(custoD(id))));else if(mx)b.textContent='Máximo';else b.append(el('span','','Treinar'),el('span','',R$(custoT(id))));f.style.width=(mx?100:Math.min(100,e.x/xpP(id)*100))+'%';br.append(f);const h=el('b','',e.nm+' ');h.append(el('small','',FUNC[id].f));t.append(h,el('small',fo||ehDi(id)?'ru':'',fo?(e.mt==='c'?'Volta '+(e.fr===S.dia?'amanhã':'dia '+(e.fr+1)):MOTF[e.mt]+' hoje'):ehDi(id)?'Diarista hoje':e.mt==='f'&&e.fr>S.dia?'Folga amanhã':R$(salario(id))+'/dia'),pontos(e.n,5),br);
  b.disabled=fo?saldo()<custoD(id)||S.fase!=='dia':!ok||S.din<custoT(id);b.setAttribute('aria-label',mx?e.nm+' no nível máximo':'Treinar '+e.nm+', '+R$(custoT(id)));b.onclick=()=>{if(fo?chamaD(id):treina(id)){gaveta();hud();marca()}};d.append(copiaC(fotoP(id,e),'fo'),t,b);
  if(al){const s=el('div','al');s.append(el('span','','Almoço'));HAL.forEach(h=>{const q=el('button',e.al===h?'on':'',h+'h');q.setAttribute('aria-pressed',e.al===h);q.onclick=()=>{e.al=h;toca('ok');gravar();gaveta()};s.append(q)});const x=el('button','fl2');x.innerHTML=carinha(hum(e));x.firstChild.style.color=HUC[hum(e)];x.append(el('span','','Falar'));x.setAttribute('aria-label','Falar com '+e.nm);x.onclick=()=>{alvoC2=id;modo='con';deEsc=true;gaveta();$('lis').scrollTop=0};s.append(x);d.append(s)}L.append(d)}
 if(!time().length)L.append(el('p','vz','Você trabalha sozinho. Para contratar, vá ao computador do escritório.'));}
const linhasD=f=>quadroL([['Vendas',f.v],[f.e?'Gorjetas e prêmios':'Gorjetas',cent(f.g+f.e)],['Ingredientes',-f.i],['Salários',-f.s],[f.m?'Contas e multas':'Contas',-cent(f.c+f.m)]].filter(l=>!l[2]||l[1]).map(l=>[l[0],cifra(l[1]||0)]));
function janDias(L){if(S.fase==='noite')acertaDia();const h=S.hist.slice().reverse();if(!h.length){L.append(el('p','vz','O resumo aparece depois do primeiro dia.'));return}const mx=Math.max(1,...h.map(f=>Math.abs(lucro(f))));h.forEach(f=>{const d=el('div','it di'),t=el('div'),br=el('div','br'),i=el('i',lucro(f)<0?'ng':'ps');i.style.width=Math.abs(lucro(f))/mx*100+'%';br.append(i);t.append(el('b','','Dia '+f.d),el('small','','Vendeu '+R$c(f.v)),br);d.append(t,cifra(lucro(f),'gd'));L.append(d)})}
function janEsc(L){[janVagas,l=>janEquipe(l,true),janContas,janLoja,janDias][abaE](L)}
function janFim(L){if(S.cx>0)recolhe();const f=Object.fromEntries(FINK.map(k=>[k,cent(S.fin[k])]));L.append(linhasD(f));const t=el('div','qd dn'),ag=saldo(),lu=lucro(f),ini=cent(ag-lu+f.x),li=(n,v,c)=>{const d=el('div',c||'');d.append(el('span','',n),v);t.append(d)};li('Tinha ontem',el('b','',R$c(Math.abs(S.s0-ini)<.02&&S.s0!==null?S.s0:ini)));li('Lucro do dia',cifra(lu));if(f.x>0)li('Investiu na loja',cifra(-f.x));{const [r,c]=R$c(ag).split(/,(?=\d\d$)/),b=el('b','gd',r);if(c)b.append(el('small','',','+c));li('Tem agora',b,'ag')}const nt=el('div','avf');nt.id='rn';if(S.contas.some(c=>c.k==='s'))nt.append(el('p','nt ru','Faltou para os salários. Pague no escritório.'));if(S.dia%7===0&&S.mes)nt.append(el('p','nt','Funcionário do mês: '+S.mes.nm));if(nt.children.length)$('fec').before(nt);
 const o=el('div','ro um'),b=el('button','gr','Abrir amanhã');b.onclick=()=>{fecha();abreDia()};o.append(t,b);$('cx').append(o);o.id='rp'}
/* ---------- relógio do painel ---------- */
let diaT='';function hudDia(){const g=S.ges>1,b=$('dia');b.hidden=!g;{const a=!noite()||!$('gav').hidden;if($('abr').hidden!==a){$('abr').hidden=a;document.body.classList.toggle('noite',!a)}}if(!g)return;const t='Dia '+S.dia+' · '+(noite()?'fechada':Math.min(18,Math.floor(8+S.hd/HS))+'h');if(t!==diaT)$('diat').textContent=diaT=t;b.classList.toggle('novo',S.contas.length>0)}
const rebV=()=>{if(!S.imp||S.imp.tp!=='r'||S.imp.f)return null;const p=EQ[S.imp.id];return p&&p.g.visible&&!['fora','sai','vem'].includes(p.aus)?p:null};
let tVisE=0;const guiaEsc=()=>temEsc()&&!S.vis&&S.tut>=3&&tVisE<90;
/* ---------- humor e imprevistos ----------
   No máximo 1 por dia, só depois do 3º dia e com 3 pessoas ou mais; nunca com alguém já fora. O sorteio fica no jogo guardado.
   S.imp: {tp:'a' atestado | 'c' acidente | 'r' chateado, id, h hora, n dias, f já resolvido} */
let SEMIMP=false;const hum=e=>e.hu>=60?2:e.hu>=30?1:0,HUN=['Chateado','Normal','Feliz'],HUC=['#d92c44','#c98a12','#1f9d57'],BOCA=['M8.2 16.2c1.9-2.7 5.7-2.7 7.6 0','M8.5 15.2h7','M8 13.8c1.9 3.1 6.1 3.1 8 0'];
const carinha=h=>svg('<circle cx="12" cy="12" r="9"/><path d="M9 9v.8M15 9v.8'+BOCA[h]+'"/>');
const foraH=id=>{const e=S.eqp[id];return !!e&&e.fr>=S.dia&&!!e.mt&&e.di!==S.dia&&(e.mt!=='f'||e.fr===S.dia)},ehDi=id=>!!S.eqp[id]&&S.eqp[id].di===S.dia&&S.eqp[id].fr>=S.dia,reb=id=>!!S.imp&&S.imp.tp==='r'&&S.imp.id===id&&!S.imp.f;
const nomeP=id=>ehDi(id)?'Diarista':nomeE(id),aparE=id=>{const e=ficha(id);return ehDi(id)?{md:e.md,vi:(e.vi+3)%VIS.length}:e},custoD=id=>Math.round(salario(id)*1.6);
const MOTF={a:'Atestado',c:'Em recuperação',f:'De folga'};
const chAcid=()=>.13*(nv('seg')?.15:1)*(1-.13*nl('equ'))*(1-.08*nl('piso'))*(S.suj>.35?1.5:1);
/* humor muda no fim do dia: pagamento em dia sobe; salário atrasado e trabalho demais descem */
function humorDia(){const at=S.contas.some(c=>c.k==='s');for(const id of time()){const e=ficha(id),p=EQ[id],m=e.fo==='an'?.6:1;e.tb=p&&p.tt>60&&p.to/p.tt>.9?1:0;if(p)p.tt=p.to=0;e.hu=cl(e.hu+(at?-14*m:6)-(e.tb?5*m:0)-2,0,100);if(e.hu>=40)e.av=0}}
function sorteiaDia(){S.imp=null;const t=time(),a=sorte(),b=sorte(),c=sorte();if(SEMIMP||S.dia<=3||t.length<3||t.some(id=>ficha(id).fr>=S.dia))return;
 const ch=t.filter(id=>ficha(id).hu<30).sort((x,y)=>ficha(x).hu-ficha(y).hu)[0],q=t[Math.floor(b*t.length)],p1=.16,p2=p1+chAcid();
 if(ch&&(a>.4||ficha(ch).hu<18)){S.imp={tp:'r',id:ch,h:0,n:0,f:0};const e=ficha(ch);if(e.hu<18)e.av++}else if(a<p1){S.imp={tp:'a',id:q,h:0,n:1,f:0};ficha(q).fr=S.dia;ficha(q).mt='a'}else if(a<p2)S.imp={tp:'c',id:q,h:45+c*170,n:c<.5?1:2,f:0};else if(a>.9){const e=ficha(q);e.hu=Math.min(e.hu,e.fo==='an'?34:26);if(e.hu<30)S.imp={tp:'r',id:q,h:0,n:0,f:0}}}
/* perguntar: diarista cobre só hoje, pelo nível 1 */
function chamaD(id){const v=custoD(id);if(!foraH(id)||S.fase!=='dia'||!gastaT(v,'s'))return false;ficha(id).di=S.dia;vesteP(EQ[id],id);if(EQ[id].pn)EQ[id].pn.visible=false;volta(EQ[id]);toca('compra');recado('O diarista está chegando');gravar();return true}
function perguntaD(id,tit,tx){const v=custoD(id),da=saldo()>=v;aviso(tit,tx,'',()=>{if(da)chamaD(id)},da?'Diarista '+R$(v):'Eu cubro',da?'Eu cubro':'')}
const CURAT=()=>MCUR||(MCUR=simb('#3f86c4',g=>{g.save();g.translate(64,64);g.rotate(-.7);g.fillStyle='#fff';rr(g,-40,-15,80,30,15);g.fill();g.fillStyle='#3f86c4';for(const x of[-6,6])for(const y of[-5,5]){g.beginPath();g.arc(x,y,2.5,0,7);g.fill()}g.restore()}));let MCUR=null;
const solta1=p=>{if(p.leva.length)for(const t of p.leva){EST[t].q++;EST[t].p.poe(Array(EST[t].q).fill(t))}for(const i of p.cx)CHAO.push(i);if(p.cx.length)pintaChao();p.poe([]);p.poeCx([])};
function acidente(id){const p=EQ[id],e=ficha(id),q=p.g.position;S.imp.f=1;e.fr=S.dia+S.imp.n-1;e.mt='c';e.di=0;solta1(p);p.rota=[];p.fase='livre';p.alvo=-1;p.quer='';p.aus='dodoi';p.tD=4;p.dir=0;p.g.rotation.y=0;p.cad=peca('chair_A',q.x,0,q.z-.45,0,1,loja);p.cur=new T.Sprite(CURAT());p.cur.scale.setScalar(.85);p.cur.center.set(.5,0);p.cur.position.y=3.3;p.cur.renderOrder=7;p.g.add(p.cur);toca('ruim');gravar()}
function fimAcid(p,id){loja.remove(p.cad);p.g.remove(p.cur);p.cad=p.cur=null;const e=ficha(id),n=new Pessoa(e.md,{},p.casa[0],p.casa[1]);SAINDO.push(p);p.aus='sai';p.ir(rotaSai(p,xFora(longeJ())));if(p.pn)p.pn.visible=false;EQ[id]=vesteP(n,id);Object.assign(n,{casa:p.casa,fase:'livre',t:0,quer:'',alvo:-1});some(n);n.depois='falta';perguntaD(id,/^chap/.test(id)?e.nm+' queimou a mão na chapa':e.nm+' escorregou no chão molhado','Não foi grave. Volta '+(e.fr===S.dia?'amanhã':'no dia\u00a0'+(e.fr+1))+'.'+(S.dk||nv('seg')?'':' O kit de segurança evita isso.'));S.dk=1;gravar()}
/* chamado ao abrir o dia, depois que todos já receberam a ordem de chegar */
function avisaDia(){const i=S.imp;for(const id of time())if(ficha(id).mt==='f'&&ficha(id).fr===S.dia)recado(nomeE(id)+' está de folga hoje');if(!i)return;const e=ficha(i.id);if(i.tp==='a')perguntaD(i.id,e.nm+' está de atestado','Falta só hoje. O salário é pago.');
 if(i.tp==='r'){if(e.av>2){const n=e.nm;S.imp=null;S.eqp[i.id].hu=0;demite(i.id,true);aviso(n+' saiu da equipe','Foram dois avisos sem conversa. A vaga está aberta em Empregos.','',null,'Entendi')}else if(e.av)aviso(e.nm+' pensa em sair','É o '+e.av+'º aviso. '+motivoH(i.id)+'. Vá até lá e converse.','',null,'Vou conversar');else recado(e.nm+' está de cara fechada')}}
const motivoH=id=>{const e=ficha(id);return S.contas.some(c=>c.k==='s')?'O salário está atrasado':e.tb?'Está trabalhando demais':e.hu<30?'Teve um dia ruim':hum(e)===2?'Gosta de trabalhar aqui':'Está tudo certo'};
const resolve=id=>{if(reb(id)&&ficha(id).hu>=30){S.imp.f=1;const p=EQ[id];if(p){if(p.aus==='bra')p.aus='';p.tC=0;if(p.bal)p.bal.visible=false}}};
function falaCom(id){const e=ficha(id);if(e.cv===S.dia)return;e.cv=S.dia;e.hu=Math.min(100,e.hu+(e.hu<30?24:8));e.av=0;resolve(id);toca('ok')}
function daFolga(id){const e=ficha(id);if(e.fr>S.dia)return;e.fr=S.dia+1;e.mt='f';e.hu=Math.min(100,e.hu+35);e.av=0;resolve(id);toca('ok')}
function daAumento(id){const e=ficha(id);if(e.sf>=1.8)return;e.sf=cent(Math.min(1.8,e.sf*1.15));e.hu=Math.min(100,e.hu+32);e.av=0;resolve(id);toca('compra')}
/* braços cruzados: para um pouco, com carinha, e volta */
function rebelde(p,id,dt){if(p.aus==='bra'){p.olha(0,dt);p.anima('Idle');if((p.tC-=dt)<=0||!reb(id)){p.aus='';p.tC=14;p.bal.visible=false}return true}
 if(!reb(id)||p.aus)return false;p.tC=(p.tC||3)-dt;if(p.tC>0||p.quer||!livreP(p))return false;p.aus='bra';p.tC=8;p.rota=[];if(!p.bal){p.bal=new T.Sprite(BRAVO);p.bal.scale.setScalar(.8);p.bal.center.set(.5,0);p.bal.renderOrder=7;p.g.add(p.bal)}p.bal.position.y=p.toq?3.5:3.25;p.bal.visible=true;return true}
/* o dono chega perto de quem está chateado: abre a conversa */
let alvoC2='';function vaiFalar(j,dt){if(!S.imp||S.imp.tp!=='r'||S.imp.f){j.tFa=0;return}const p=EQ[S.imp.id],a=j.p.g.position;if(!p||!p.g.visible||['fora','sai'].includes(p.aus)||!perto(a,p.g.position.x,p.g.position.z,1.7)){j.tFa=0;j.jaFa=false;return}if(j.p.mov||j.jaFa)return;j.tFa=(j.tFa||0)+dt;if(j.tFa>.45){j.jaFa=true;alvoC2=S.imp.id;abre('con')}}
function janCon(L){const id=alvoC2,e=S.eqp[id];if(!e){L.append(el('p','vz','Essa pessoa não está mais na equipe.'));return}const h=hum(e),t=el('div','it am cn'),d=el('div'),f=el('span','hu');f.innerHTML=carinha(h);f.style.color=HUC[h];d.append(el('b','',e.nm),el('small','',FUNC[id].f+' · nível '+e.n),el('small','',motivoH(id)));t.append(copiaC(fotoP(id,e),'fo'),d,f);L.append(t);
 const op=(n,s,ok,fn,b='Escolher',c='cp')=>{const o=el('div','it'),q=el('div'),k=el('button',c,b);q.append(el('b','',n),el('small','',s));k.disabled=!ok;k.setAttribute('aria-label',n);k.onclick=()=>{fn();gravar();gaveta();hud()};o.append(q,k);L.append(o)},fol=e.fr>S.dia;
 op(h?'Elogiar':'Conversar',e.cv===S.dia?'Vocês já conversaram hoje':'De graça, uma vez por dia',e.cv!==S.dia,()=>falaCom(id));op('Dar folga amanhã',fol?'Folga marcada':'Falta um dia, com salário',!fol&&!foraH(id),()=>daFolga(id));op('Dar aumento',e.sf>=1.8?'Já ganha o máximo':'De '+R$(salario(id))+' para '+R$(salC(id,{n:e.n,sf:Math.min(1.8,e.sf*1.15)}))+' por dia',e.sf<1.8,()=>daAumento(id));op('Demitir',noite()?'Abre a vaga':'Paga o dia e abre a vaga',true,()=>{if(certeza!==id){certeza=id;return}certeza='';demite(id);fecha()},certeza===id?'Certeza?':'Demitir','cp pe')}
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
const corN=v=>{const q=v/mult();return q<12?0:q<60?1:2},GN={},notaV=v=>{const i=corN(v);if(!GN[i]){GN[i]=geoCed(i)}return new T.Mesh(GN[i],matN)};
let nNotas=0;const PNG={};function pilhaN(n){const k='n'+n;if(PNG[k])return PNG[k];const M=mont(),mc=Math.floor(n/5),so=n-mc*5;for(let i=0;i<mc;i++){const x=(i%2)*.6-.1,y=Math.floor(i/2)*.23+.11,z=(i%3-1)*.02,r=(i%3-1)*.05;M.tex(geoCed(i%3,.21),matN,x,y,z,0,r);M.geo(cub(.13,.225,.305,.012),'#fff6e8',x,y,z,0,r)}for(let i=0;i<so;i++){const q=mc%2?1:0,x=(mc?(q?.5:-.1):(i%2)*.6-.1),y=(mc?Math.floor(mc/2)*.23+i*.055:Math.floor(i/2)*.055)+.03;M.tex(geoCed((i+mc)%3),matN,x,y,0,0,(i%3-1)*.12)}return PNG[k]=M.fim()}
const bandeja=()=>guardaG('band',M=>{M.geo(cub(.92,.05,.66,.024),'#8a5a33',0,0,0).geo(cub(.8,.02,.54,.008),'#c98a54',0,.03,0);for(const s of[-1,1])M.geo(cub(.05,.09,.66,.02),'#8a5a33',s*.44,.03,0)});
/* caixas de entrega com o logo da loja na frente */
const etiqueta=(M,x,y,z,s)=>M.geo(cub(1*s,.56*s,.02,.006),'#fff6e8',x,y+.4*s,z+1.005*s).tex(new T.PlaneGeometry(.5*s,.5*s),matLoja,x,y+.4*s,z+1.005*s+.013);
/* ---------- cardápio na parede ---------- */
let carG=null,kCar='';function pintaCard(){const l=[0,1,2,3].filter(temL),k=l.map(i=>i+':'+valor(i)).join()+nomeL();if(carG&&k===kCar)return;kCar=k;descarta(carG);const c=canv(256,384,(g,w,h)=>{g.fillStyle='#2f3a35';g.fillRect(0,0,w,h);g.fillStyle='#ffd166';g.textAlign='center';g.textBaseline='middle';cabeT(g,'CARDÁPIO',w/2,38,w-30,44);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(24,66,w-48,3);l.forEach((i,j)=>{const y=112+j*76;g.drawImage(ICO[i],12,y-36,72,72);g.fillStyle='#fff6e8';g.textAlign='left';cabeT(g,LANCHES[i].n,92,y-14,150,32);g.fillStyle='#ffd166';cabeT(g,R$(valor(i)),92,y+18,150,32)})});
 const M=mont();M.geo(cub(.94,1.36,.1,.04),'#8a5a33',-.48,3.22,-7.93).mais(chapa(.82,1.24,matT(c),-.48,3.22,-7.87,0));carG=M.fim();loja.add(carG)}
/* ---------- botão do estoque: esvazia como um copo, pelo ingrediente mais perto de acabar ---------- */
let nvT='';function nivelE(){if(!temIng())return;const us=[0,1,2,3,4].filter(usaI),i=us.sort((a,b)=>S.est[a]-S.est[b])[0],q=cl(S.est[i]/capE(),0,1),h=S.est[i]<1?0:Math.max(12,Math.round(q*20)*5),k=h+(q>.55?'c':q>.22?'m':'f')+(S.est[i]<1?'z':'')+i;if(k===nvT)return;nvT=k;const b=$('bes');b.style.setProperty('--n',h+'%');b.dataset.n=q>.55?'c':q>.22?'m':'f';b.classList.toggle('zero',S.est[i]<1);b.setAttribute('aria-label','Estoque: '+INGR[i].n+' com '+S.est[i]+' de '+capE())}
/* ---------- "Se paga?": quantos lanches a mais pagam o salário do dia, já sem o ingrediente ---------- */
const custoI=i=>RECEITA[i].reduce((a,g)=>a+INGR[g].p*mult(),0),ganhoI=i=>valor(i)-custoI(i);
function sePaga(id,c){const s=salC(id,c),l=[0,1,2].filter(temL),i=l.sort((a,b)=>(S.cnt['v'+b]||0)-(S.cnt['v'+a]||0))[0],n=Math.ceil(s/ganhoI(i)-1e-9);return'Paga-se com '+n+' '+[['misto','mistos'],['burger','burgers'],['natural','naturais']][i][n===1?0:1]}
/* ---------- comércio na rua: três lojinhas depois da calçada, só desenhadas quando dá para ver ---------- */
const LZ0=.8,LZ1=8.2,LOJ={
 ata:{n:'ATACADO',x:14.5,w:11,dono:['Seu Jorge','knight',{r:'#a9785a',r2:'#6b5644',c:'#3d4a66',h:'#a9a39b',p:'#c58a5c'},[-3.8,5.4]],f:'#1f7a4d',l:'#fff6e8',ch:dLaj('#e9e2d2','#ddd3bf','#cabfa8'),t:{'2,1':['#4f9a6b','#2f6f49'],'4,1':['#fff6e2','#eadfc4']}},
 mov:{n:'MÓVEIS',x:28,w:15,dono:['Dona Lia','rogue',{r:'#8c4058',r2:'#efab8d',c:'#3d4a66',h:'#4a2d1c',p:'#7d4a2c'},[2.72,2.3]],f:'#2c5f94',l:'#fff6e8',ch:dTab(['#d9b483','#cfa873','#dfbd90','#c99f69'],'#a67c4c'),t:{'2,1':['#5d8fbd','#33638f'],'4,1':['#f7f3ea','#dfd8c8']}},
 uni:{n:'UNIFORMES',x:42.25,w:12.5,dono:['Nair','mage',{r:'#b9a7e6',r2:'#5a6a92',c:'#6b5644',h:'#1f1a19',p:'#a5673f'},[3.9,6]],f:'#8a3f63',l:'#fff6e8',ch:dXad('#f7eee6','#e9d3cf'),t:{'2,1':['#b9708f','#8a4566'],'4,1':['#fff4ee','#ecd9d0']}}};
const DESC=.9,precoA=i=>Math.max(1,Math.round(precoC(i)*.85));let dE=1,solX=0;
const PMOV=[['par',-4.5,2.3,-4.5,4.1],['equ',-1.75,2,-1.6,4.1],['dec',1.05,2.2,1.25,4.1],['fac',4.5,2.3,4.5,4.1],['mes',-6.3,6.2,-4.3,5.75],['piso',6.2,5.9,4.3,5.75]],NMOV={par:'Paredes',equ:'Cozinha',dec:'Decoração',fac:'Fachada',mes:'Mesas',piso:'Piso'};
function montaRua(k){const L=LOJ[k],G=new T.Group(),M=mont(),m=tinta(L.t),x0=L.x-L.w/2,x1=L.x+L.w/2,cx=L.x,pr=LZ1-LZ0,cz=(LZ0+LZ1)/2,n=Math.round(L.w/4),cap='#f3e4c8';L.g=G;L.ps=[];
 M.mais(chapa(L.w,pr,matT(canv(512,512,g=>L.ch(g,512)),L.w/3.5,pr/3.5),cx,0,cz));for(let i=0;i<n;i++)M.kit(i===Math.floor(n/2)&&n%2?'wall':'wall_window_closed',x0+(i+.5)*L.w/n,0,LZ0-.25,0,V(L.w/n/4,1,1),m);M.geo(cub(L.w+.6,.14,.62,.04),cap,cx,4.04,LZ0-.25);
 for(const s of[x0-.25,x1+.25]){for(let i=0;i<2;i++)M.kit('wall',s,0,LZ0+(i+.5)*pr/2,Math.PI/2,V(pr/8,.3,1),m);M.geo(cub(.62,.1,pr+.3,.04),cap,s,1.22,cz)}
 /* frente com vitrine e porta aberta */
 for(const s of[-1,1]){const a=s<0?x0:cx+1.25,b=s<0?cx-1.25:x1,w=b-a,q=(a+b)/2;M.geo(cub(w+.3,.55,.34,.05),L.f,q,.27,LZ1+.1).geo(cub(w+.4,.08,.44,.03),cap,q,.58,LZ1+.1).geo(cub(w,1.1,.04,.01),'#bfe6f2',q,1.17,LZ1+.1,0,0,0,1,matVid).geo(cub(w+.3,.08,.12,.03),cap,q,1.76,LZ1+.1);for(const e of[a,b])M.geo(cub(.14,1.75,.16,.04),cap,e,.9,LZ1+.1)}
 M.geo(cub(2.9,.02,1.2,.006),L.f,cx,.012,LZ1+.75).mais(chapa(2.8,1.1,matT(canv(512,201,(g,w,h)=>{g.fillStyle=L.f;g.fillRect(0,0,w,h);g.strokeStyle='#ffd166';g.lineWidth=7;rr(g,10,10,w-20,h-20,20);g.stroke();g.fillStyle=L.l;g.textAlign='center';g.textBaseline='middle';cabeT(g,L.n,w/2,h/2+6,w-52,96)})),cx,.03,LZ1+.75));
 const c=canv(1024,220,(g,w,h)=>{g.fillStyle=L.f;rr(g,8,8,w-16,h-16,56);g.fill();g.lineWidth=13;g.strokeStyle='#ffd166';g.stroke();g.fillStyle=L.l;g.textAlign='center';g.textBaseline='middle';cabeT(g,L.n,w/2,h/2+8,w-120,132)}),pl=chapa(5.6,1.2,matT(c,1,1,true,{transparent:true}),cx,4.75,LZ0,-.5);pl.renderOrder=3;M.mais(pl);
 G.add(M.fim());loja.add(G);
 const P=(o)=>new Posto(Object.assign({g:'rua',s:1.55},o),G);
 if(k==='ata'){const N=mont();
  const cheioA=i=>!usaI(i)?(i<3?'Precisa do lanche Burger':'Precisa do lanche Natural'):cabe(i)<1?'O estoque de '+INGR[i].n.toLowerCase()+' está cheio':JOGS[0].p.leva.length?'Deixe os lanches no balcão antes':JOGS[0].p.cx.length>=capCx(JOGS[0])?'Mãos cheias: leve para o estoque':'';
  INGR.forEach((g,i)=>{const x=cx-2.5+i*1.72;N.geo(cub(1.4,.14,1.3,.03),'#a86b3c',x,.07,LZ0+1.15);for(let y=0;y<2;y++)N.kit(y?g.c:'crate',x,.14+y*.5,LZ0+1.15,0,.62);P({x,z:LZ0+3,rep:true,T:.55,nome:()=>g.n,pr:()=>usaI(i)?R$(precoA(i)):'Fechado',pode:()=>!cheioA(i)&&S.din>=precoA(i),falta:()=>cheioA(i)||'Falta dinheiro',faz:j=>{gasta(precoA(i),'i');S.cxs[i]++;j.p.poeCx([...j.p.cx,i]);voa(umaCx(i),V(x,1.2,LZ0+1.2),()=>V(j.p.g.position.x,1,j.p.g.position.z),.2);toca('poe');gravar()}})});
  N.kit('kitchencounter_straight_A',cx-3.75,0,6.4,0,V(.85,.95,.6)).geo(cub(.4,.24,.32,.05),'#33383f',cx-3.9,1.08,6.4);G.add(N.fim());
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
function montaFundo(){const M=mont();[['A',12],['D',19],['C',26],['G',33.5],['A',41],['D',48]].forEach(([b,x])=>M.kit('building_'+b+'_withoutBase',x,-.5,-5.2,0,4.5,matC));for(const x of[20.25,35.75])M.kit('streetlight',x,0,9.1,0,4.6,matC).kit('bush',x+.7,0,8.9,.3,4,matC);M.kit('bench',23.5,0,8.85,0,4.6,matC).kit('firehydrant',35.1,0,8.95,0,4,matC);const g=M.fim();loja.add(g);LOJ.fundo=g}
const cadaL=f=>{for(const k of['ata','mov','uni'])f(LOJ[k],k)};
function veRua(){if(!loja)return;const h=dist*Math.tan(cam.fov*Math.PI/360)*cam.aspect*1.3+1;cadaL((L,k)=>{const v=Math.abs(camP.x-L.x)<h+L.w/2;if(v&&!L.g){if(!LOJ.fundo)montaFundo();montaRua(k)}if(L.g&&L.v!==v){L.v=L.g.visible=v}});if(LOJ.fundo)LOJ.fundo.visible=camP.x+h>9;
 /* a sombra acompanha quando a câmera vai para a rua do comércio */
 const sx=camP.x<9?0:Math.round(camP.x/9)*9;if(sx!==solX){solX=sx;sol.position.x=9+sx;sol.target.position.x=sx;sol.target.updateMatrixWorld();R.shadowMap.needsUpdate=true}}
const genteRua=()=>{const l=[];cadaL(L=>{if(L.g&&L.v)l.push(...L.ps,...(L.mq||[]))});return l};
function limpaRua(){cadaL(L=>{for(const p of[...(L.ps||[]),...(L.mq||[])])p.fora();L.g=L.ex=null;L.ps=L.mq=null});LOJ.fundo=null}
/* por onde se anda e o que não se atravessa lá dentro */
const AREAR=[[7.4,48.3,9.35,13.4]];cadaL(L=>AREAR.push([L.x-L.w/2+.65,L.x+L.w/2-.65,3.25,7.65],[L.x-.75,L.x+.75,7,10]));
function bateRua(p){if(p.x<9||p.z>8.4)return;const a=LOJ.ata.x,m=LOJ.mov.x,u=LOJ.uni.x;if(p.x<20.2)caixaCol(p,a-4.8,a-2.9,5,6.9);else if(p.x<35.7){caixaCol(p,m-7.05,m-5.55,4.8,7.65);}else caixaCol(p,u+3.1,u+4.7,5.6,7.4)}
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
const LUGC={bone:[[.36,.44,-.62,.3],[.24,-.6,.2,.34]],papel:[[.27,.62,-.05,.2],[.27,-.66,.05,.2]],boina:[[.33,.68,-.5,.24],[.33,-.74,.45,.26]],palha:[[.31,.6,-.12,.25],[.31,-.6,.12,.25]],toque:[[.36,.46,-.05,.25],[.4,-.47,.05,.27]]};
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

const lugarFila=i=>[FX,FZ+i*FD];
function chega(){const t=[0,1,2].filter(i=>temL(i)&&dispo(i)),longe=J.g.position.z>3||innerWidth>innerHeight,c=cliente(proxC(),(Math.random()<.5?-1:1)*(longe?rnd(12.5,14.5):rnd(2,7)),RUA);c.ped=t[Math.floor(Math.pow(Math.random(),.8)*t.length)];c.q=1+(temIng()&&Math.random()<.4?1:0)+(tem('l1')&&tem('l2')&&Math.random()<.25?1:0);c.pac=c.pacM=48*(1+.12*nl('dec'))*(tRush>0?1.3:1);c.esp=0;c.fase='fila';c.vel=rnd(3.1,3.7);c.lug=FILA.length;c.beb=0;if(tem('beb')){const r=Math.random();if(r<.12)c.ped=3,c.q=Math.random()<.3?2:1;else if(r<.55)c.beb=1}c.sp=new T.Sprite(balaoDe(c,0));c.sp.scale.set(c.beb?1.45*(c.q>1?420:360)/256:1.45,1.45,1);c.sp.center.set(.5,0);c.sp.position.y=2.55;c.sp.renderOrder=5;c.sp.visible=false;c.g.add(c.sp);c.ir([[FX,RUA],[FX,9.4],lugarFila(c.lug)]);FILA.push(c);GENTE.push(c)}
const SENTA=.42,RUA=14.25;
const raia=x=>x>0?1.3:-2.7;
function vaiMesa(c,s){const r=raia(s.x);s.quem=c;c.lugar=s;c.fase='indo';c.ir([[r,FZ-.35],[r,s.z],[s.x,s.z]])}
/* o que fica na mesa: prato com lanche e, do lado, o copo */
function servido(c,s,prato){const g=new T.Group(),y=1.02;g.position.set(s.x,0,s.z-s.s*.86);if(c.ped!==3){peca(prato,0,1,0,0,.62,g);if(prato==='plate'){const l=lanche(c.ped);l.scale.setScalar(.45);l.position.y=1.062;g.add(l)}}if(c.beb||c.ped===3){const b=lanche(3);b.scale.setScalar(.5);b.position.set(c.ped===3?0:-.42*s.s,y,0);g.add(b)}loja.add(g);return g}
function embora(c,bravo){const s=c.lugar,r=s?raia(s.x):1.3,fim=[(Math.random()<.5?-1:1)*(J.g.position.z>3||innerWidth>innerHeight?rnd(12.5,14.5):rnd(4,8)),RUA];c.fase='sai';c.poe([]);if(s){s.quem=null;c.lugar=null;c.g.position.y=0;c.ir([[r,s.z],[r,RUA],fim])}else c.ir([[r,c.g.position.z],[r,RUA],fim]);c.sp.material=bravo?BRAVO:FELIZ;c.sp.scale.setScalar(.85);c.sp.visible=true;c.tsp=2.2}
function reordena(){FILA.forEach((c,i)=>{if(c.lug!==i){c.lug=i;const p=lugarFila(i);if(c.rota.length>1)c.rota[c.rota.length-1]=p;else c.ir([p])}})}
function avalia(n){S.nota=cl(S.nota+(n-S.nota)*.07,1,5)}
function cadeira(){let suja=false;for(const s of SEATS){if(!temM(s.m)||s.quem)continue;if(s.sujo){suja=true;continue}return s}return suja?'suja':null}
function atende(c){for(let i=0;i<c.q;i++)BAL[c.ped].pop();balP[c.ped].poe(BAL[c.ped]);if(c.beb){BAL[3].pop();balP[3].poe(BAL[3])}const ru=tRush>0?1.5:1,v=Math.round(valor(c.ped)*c.q*ru)+(c.beb?Math.round(valor(3)*ru):0);c.vl=v;S.cx=cent(S.cx+v);if(c.beb)conta('v3');S.vend+=c.q;ganhoJ+=v;anota('v',v);S.med.v+=v;S.med.a+=.75*mult();conta('v'+c.ped,c.q);conta('at');if(tRush>0){ganhoR+=v;conta('ru',c.q)}pintaNotas();flut('+'+R$(v),{x:-2.6,y:0,z:-2.1},1.9);toca('ok');FILA.shift();reordena();c.poe(Array(c.q).fill(c.ped).concat(c.beb?[3]:[]));c.sp.visible=false;const s=cadeira();let n=c.pac/c.pacM>.45?5:3.6;if(s&&s!=='suja')vaiMesa(c,s);else{if(s==='suja')n-=1.4;embora(c,false)}avalia(n);if(S.tut===2)S.tut=3,fazPads()}
/* a pilha do caixa é uma peça só, que troca conforme junta: notas soltas e depois maços com cinta */
function pintaNotas(){const n=S.cx<=0?0:cl(Math.ceil(S.cx/(6*mult())),1,40);if(n===nNotas&&notas.children.length===(n?1:0))return;nNotas=n;while(notas.children.length)notas.remove(notas.children[0]);if(n){const g=pilhaN(n);g.traverse(o=>o.castShadow=false);notas.add(g)}}
function ganha(v,p){S.din=cent(S.din+v);flut('+'+R$c(v),p,2.7);toca('din');const d=$('din');d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')}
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
const AREAS=()=>{const a=[[-5.55,5.55,-5.4,8.6],[-7.5,7.5,8.6,13.4],...AREAR];if(temEsc())a.push([-7.2,-5.5,PORTA[0]+.38,PORTA[1]-.38],[-12,-6.95,-5.75,-1.4]);return a};
function prende(p){let m=1e9,bx=0,bz=0;for(const [a,b,c,d] of AREAS()){const x=cl(p.x,a,b),z=cl(p.z,c,d),q=(x-p.x)**2+(z-p.z)**2;if(q<m){m=q;bx=x;bz=z}}p.x=bx;p.z=bz}
function jogador(dt){for(const j of JOGS)passoJog(j,dt)}
function passoJog(j,dt){const J=j.p,joy=j.joy,p=J.g.position,v=5*(1+.11*nv('tenis'))*agil(),m=Math.hypot(joy.x,joy.z),f=m>1?1/m:1;J.mov=m>.12;
 if(J.mov){p.x+=joy.x*f*v*dt;p.z+=joy.z*f*v*dt;J.olha(Math.atan2(joy.x,joy.z),dt);J.anima('Running_A',.75+.5*Math.min(1,m)*(v/5))}else J.anima('Idle');
 if(nl('dec'))for(const s of[-1,1]){roda(p,s*5.55,3.95,.72);roda(p,s*5.55,7.35,.72);if(nl('dec')>1)roda(p,s*5.6,5.9,.6)}
 const nf=nl('fac');if(nf){const x1=nf>3?7.5:6.65,z1=[0,8.42,8.84,9.6,9.6][nf];caixaCol(p,3.6,x1,7.95,z1);caixaCol(p,-x1,-3.6,7.95,z1)}if(CHAO.length)caixaCol(p,2.5,2.5+Math.ceil(CHAO.length/3)*.92,12.8,14.3);
 caixaCol(p,-4,4,-2.6,-.56);MESAS.forEach((q,i)=>{if(temM(i))roda(p,q[0],q[1],1.12)});
 prende(p);bateRua(p);
 caixasJ(j,dt,p);
 // pegar na cozinha
 j.tPega-=dt;if(J.cx.length)j.tPega=.1;if(j.tPega<=0&&J.leva.length>=cap(j))for(const e of EST)if(e.on&&e.q>0&&BAL[e.i].length<8&&perto(p,e.x,-5.2,1.35)){const i=J.leva.findIndex(t=>t!==e.i&&BAL[t].length>=8);if(i>=0){const t=J.leva[i],l=J.leva.slice();l.splice(i,1);J.poe(l);voa(esc1(t),V(p.x,1.6,p.z),()=>V(EST[t].x,1.2,-6.5),.3)}break}
 if(j.tPega<=0&&J.leva.length<cap(j))for(const e of EST)if(e.on&&e.q>0&&BAL[e.i].length+J.leva.filter(t=>t===e.i).length<9&&perto(p,e.x,-5.2,1.35)){e.q--;e.p.poe(Array(e.q).fill(e.i));const l=[...J.leva,e.i];j.tPega=.13;voa(esc1(e.i),V(e.x,1.4,-6.3),()=>V(p.x,1.3+l.length*.35,p.z),.2);J.poe(l);toca('pega');if(S.tut===0)S.tut=1;break}
 // pôr no balcão
 j.tPoe-=dt;if(j.tPoe<=0&&J.leva.length&&p.z<-2.5&&p.z>-4.5&&Math.abs(p.x)<4.4){for(let i=J.leva.length-1;i>=0;i--){const t=J.leva[i];if(BAL[t].length<8){const l=J.leva.slice();l.splice(i,1);J.poe(l);poeBal(t,p);j.tPoe=.12;if(S.tut===1)S.tut=2;break}}}
 // dinheiro
 if(S.cx>0&&perto(p,-1.7,-3.2,1.7)){const v=S.cx;S.cx=0;for(let i=0;i<Math.min(7,nNotas);i++)voa(nota(v/4),V(-2+rnd(-.2,.2),1.2+i*.1,-1),()=>V(p.x,1.4,p.z),.22+i*.04);pintaNotas();ganha(v,p)}
 // gorjeta e limpeza
 j.tLimpa-=dt;if(j.tLimpa<=0)for(const s of SEATS)if((s.sujo||s.gor)&&!s.quem&&perto(p,s.x,s.z,1.75)){const g=limpaLugar(s);if(g){conta('gor',g);anota('g',g);voa(nota(),V(s.x,1.2,s.z),()=>V(p.x,1.4,p.z));ganha(g,p)}else toca('poe');j.tLimpa=.3;break}
 // comprar
 let dentro=null;for(const q of PADS)if(Math.abs(p.x-q.c.x)<(q.c.s||2.1)/2&&Math.abs(p.z-q.c.z)<(q.c.s||2.1)/2)dentro=q;
 if(dentro!==j.pad){if(j.pad){j.pad.av=false;if(PADS.includes(j.pad))j.pad.pinta()}j.pad=dentro;j.tPad=j.fal=0;}
 if(dentro&&!J.mov){j.tPad+=dt;if(j.tPad<=.8){if((j.tTx-=dt)<=0){j.tTx=.07;dentro.pinta(j.tPad/.8)}}else{const c=dentro.c,P=preco(c),pg=S.c[c.id]||0,q=Math.min(P-pg,S.din,Math.max(P/1.1*dt,1*dt*30));if(P-pg<=.001)compra(c,j);else if(j.fal||S.din<P-pg-.001){if(!j.fal){j.fal=1;dentro.pinta();recado('Faltam '+R$(Math.ceil(P-pg-S.din)))}else if(j.fal<2&&S.din>=P-pg-.001){j.fal=2;recado('Saia e volte para comprar')}}else if(q>0){S.din-=q;anota('x',q);S.c[c.id]=pg+q;j.tTx-=dt;if(j.tTx<=0){j.tTx=.07;dentro.pinta();if(Math.random()<.7)voa(nota(),V(p.x,1.2,p.z),()=>V(c.x+rnd(-.4,.4),.1,c.z+rnd(-.4,.4)),.25);toca('pega')}if(P-S.c[c.id]<=.001)compra(c,j)}}}
 passoPosto(j,dt);vePlaca(j,dt);vaiFalar(j,dt);
}
const esc1=t=>{const m=lanche(t);m.scale.setScalar(.6);return m};
function poeBal(t,p){BAL[t].push(t);const n=BAL[t].length,b=balP[t].g.position;voa(esc1(t),V(p.x,1.5,p.z),()=>V(b.x,1+n*.22,b.z),.18,()=>balP[t]&&balP[t].poe(BAL[t]));toca('poe')}
function limpaLugar(s){const g=s.gor;if(s.sujo){conta('lim');S.med.a+=.6*mult()}s.sujo=0;s.gor=0;if(s.pr){loja.remove(s.pr);s.pr=null}if(s.din){loja.remove(s.din);s.din=null}return g}
function compra(c,j){if(c.id==='filial'){S.c.filial=preco(c);if(!j.pad||j.pad.av)return;j.pad.av=true;aviso('Abrir a loja '+(S.loja+1)+'?','Vão junto: dinheiro, uniformes, marca, móveis do escritório e as melhorias de "Você". Começam de novo: reforma, equipe, cozinha, estoque e contas.','Lanche x2',()=>{const u=nv('unif');S.loja++;S.c={};S.u=u?{unif:u}:{};S.din=Math.floor(S.din+S.cx);S.cx=0;S.renda=0;S.nota=4.5;S.est=[0,0,0,0,0];S.cxs=[0,0,0,0,0];S.te=0;S.lo={};S.met=[];S.eqp={};S.cand={};S.contas=[];S.med={l:0,a:0,g:0,v:0};S.fin=fin0();S.s0=saldo();S.hd=0;S.fase='dia';S.dc=0;S.imp=null;joy.x=joy.z=0;monta();gravar();toca('compra')},'Abrir','Depois');return}
 const esc0=temEsc();S.c[c.id]=true;ergue(c.id,true);toca('compra');S.din=cent(S.din);if(c.id==='l1'||c.id==='l2'){if(!S.te)S.te=1;pede(c.id==='l1'?[1,1,1,0,0]:[1,0,0,1,1],true)}if(c.id==='m1'&&!esc0){refaz('par');montaEsc(true);montaQuaL();pintaQuadro()}flut(c.n+'!',{x:c.x,y:0,z:c.z},2.4);for(const q of JOGS)q.pad=null;fazPads();gravar();marca()}
function equipe(dt){
 for(const p of SAINDO.slice()){p.vel=3.9;p.anima('Walking_A',1.5);if(p.anda(dt)){p.fora();SAINDO.splice(SAINDO.indexOf(p),1)}}
 const k=EQ.caixa;if(k&&!ausente(k,'caixa',dt)){k.olha(0,dt);k.anima(tServe>0?'Interact':'Idle',1.3)}mcx.visible=!naPosto('caixa')&&!noite();
 ['chap1','chap2'].forEach((id,n)=>{const p=EQ[id];if(!p||ausente(p,id,dt))return;p.vel=3.1*(1+.13*ef(id))*ritmo(id);p.anda(dt);const lim=2+Math.round(ef(id));
  if(p.fase==='livre'){let m=null,mp=1e9;for(const e of EST)if(e.on&&e.q>0&&BAL[e.i].length<7){const ot=EQ[id==='chap1'?'chap2':'chap1'],q=BAL[e.i].length-(FILA[0]&&BAL[e.i].length<quer(FILA[0],e.i)?9:0)+(ot&&ot.alvo===e.i?5:0);if(q<mp){mp=q;m=e}}if(m){p.alvo=m.i;p.fase='busca';p.ir([[m.x-.45+n*.9,-5.05]])}else if(!p.andando&&!perto(p.g.position,p.casa[0],p.casa[1],.3))p.ir([p.casa])}
  else if(p.fase==='busca'&&!p.andando){p.olha(Math.PI,dt);p.t-=dt;const e=EST[p.alvo];if(p.t<=0){if(p.leva.length<lim&&e.q>0&&BAL[e.i].length+p.leva.length<8){e.q--;e.p.poe(Array(e.q).fill(e.i));p.poe([...p.leva,e.i]);p.t=.22}else if(p.leva.length){p.fase='leva';p.esp=0;p.ir([[[-3.1,1.15,3,2.1][p.alvo]+(n?.6:-.6),-3.35]])}else{p.fase='livre';p.alvo=-1}}}
  else if(p.fase==='leva'&&!p.andando){p.olha(0,dt);p.t-=dt;if(p.t<=0){if(p.leva.length&&BAL[p.alvo].length<8){const l=p.leva.slice(1);poeBal(p.leva[0],p.g.position);p.poe(l);p.t=.2;ganhaXP(id,1)}else if((p.esp+=dt)>1.5)p.poe([]);if(!p.leva.length){p.fase='livre';p.alvo=-1}}}
  p.anima(p.andando?'Walking_A':'Idle',p.andando?p.vel/2.6:1)});
 const a=EQ.atend;if(a&&!ausente(a,'atend',dt)){a.vel=3.2*(1+.12*ef('atend'))*ritmo('atend');a.anda(dt);const pp=a.g.position;
  if(a.fase==='livre'){const s=SEATS.filter(s=>s.sujo&&!s.quem).sort((x,y)=>Math.hypot(x.x-pp.x,x.z-pp.z)-Math.hypot(y.x-pp.x,y.z-pp.z))[0];if(s){a.alvo=s;a.fase='vai';const r0=raia(pp.x),r=raia(s.x),d=s.x>0?-.95:.95;a.ir(r0===r?[[r,pp.z],[r,s.z],[s.x+d,s.z]]:[[r0,pp.z],[r,pp.z],[r,s.z],[s.x+d,s.z]])}else if(!a.andando&&!perto(pp,1.3,1,.3))a.ir([[raia(pp.x),pp.z],[1.3,1]])}
  else if(a.fase==='vai'&&!a.andando){a.fase='limpa';a.t=1.7*Math.pow(.82,ef('atend'))/ritmo('atend')}
  else if(a.fase==='limpa'){const s=a.alvo;a.olha(Math.atan2(s.x-pp.x,MESAS[s.m][1]-pp.z),dt);a.t-=dt;if(a.t<=0||!s.sujo){const g=cent(limpaLugar(s)/2);if(g){S.cx=cent(S.cx+g);conta('gor',g);anota('g',g);pintaNotas();flut('+'+R$c(g),{x:s.x,y:0,z:s.z},1.9)}ganhaXP('atend',1);a.fase='livre'}}
  a.anima(a.andando?'Walking_A':a.fase==='limpa'?'Interact':'Idle',a.andando?a.vel/2.6:1.4)}
}
let tFal=0;
function passo(dt){relogio+=dt;jogador(dt);equipe(dt);estoquista(dt);passoCam(dt);passoRush(dt);passoDia(dt);pintaPostos(dt);if(temEsc()&&!S.vis)tVisE+=dt;if((tFal-=dt)<=0){tFal=.25;pintaFalta()}if(naPosto('estq')&&!noite()&&nv('auto')&&(tAuto-=dt)<=0){tAuto=3;pedeSo()}
 for(const e of EST)if(e.on&&e.q<6&&temI(e.i)&&!noite()){e.t+=dt;if(e.t>=tempoL(e.i)){e.t=0;e.q++;if(e.i<2)S.med.g+=(e.i?.8:.35)*mult();if(e.i){for(const g of RECEITA[e.i])S.est[g]--;pintaPrat()}e.p.poe(Array(e.q).fill(e.i))}}
 // chegada
 tCheg-=dt;if(tCheg<=0){const mesas=MESAS.filter((_,i)=>temM(i)).length,tp=[0,1,2].filter(temL).length,base=Math.max(1.9,6.6-.55*mesas-.6*tp-(tem('letra')?.6:0));tCheg=base*(1.45-.09*S.nota)*rnd(.8,1.2)*(1-.05*nl('fac'))*(1-.025*nv('unif'))*(tRush>0?.55:1);if(FILA.length<FMAX&&entraCli())chega()}
 // atendimento
 const f=FILA[0],naCx=JOGS.some(j=>perto(j.p.g.position,CAIXA[0],CAIXA[1],1.15)),serv=naPosto('caixa')||naCx;
 if(f&&!f.andando&&serv&&tudoB(f)){tServe+=dt;const L=naCx?.55:1.5*Math.pow(.82,ef('caixa'))/ritmo('caixa');if(tServe>=L){tServe=0;atende(f);if(!naCx)ganhaXP('caixa',1)}}else tServe=0;
 // sem ingrediente: o cliente troca por misto e a fila anda
 if(f&&!f.andando&&f.ped&&BAL[f.ped].length<f.q&&!(EST[f.ped].q>0)&&!temI(f.ped)){f.esp+=dt;if(f.esp>4){f.ped=0;f.esp=0;f.pac=Math.max(f.pac,f.pacM*.55);flut('Trocou por misto',f.g.position,3)}}
 for(const c of GENTE){const ch=c.anda(dt);
  if(c.fase==='fila'){if(!c.andando){c.olha(Math.PI,dt);c.pac-=dt*(c.lug<3?1:.45);const h=c.pac/c.pacM;c.sp.visible=c.lug===0;c.sp.material=balaoDe(c,h>.5?0:h>.22?1:2);if(c.pac<=0){FILA.splice(FILA.indexOf(c),1);reordena();embora(c,true);avalia(1);toca('ruim');flut('Foi embora',c.g.position,3,true)}}}
  else if(c.fase==='indo'&&ch){c.fase='come';const s=c.lugar;c.t=rnd(6,9)*(1-.08*nl('mes'));c.g.position.set(s.x,0,s.z-s.s*SENTA);c.dir=s.s<0?0:Math.PI;c.g.rotation.y=c.dir;s.pr=servido(c,s,'plate');c.poe([])}
  else if(c.fase==='come'){c.t-=dt;if(c.t<=0){const s=c.lugar;loja.remove(s.pr);s.pr=servido(c,s,'plate_dirty');s.sujo=1;s.gor=cent(c.vl*.1);if(s.gor>0){s.din=nota(s.gor);s.din.scale.setScalar(.62);s.din.position.set(s.x+.43*s.s,1.03,MESAS[s.m][1]);s.din.rotation.y=1.3;loja.add(s.din)}embora(c,false)}}
  else if(c.fase==='sai'){if(c.tsp>0){c.tsp-=dt;if(c.tsp<=0)c.sp.visible=false}if(ch)c.morto=true}
  c.anima(c.fase==='come'?'Sit_Chair_Idle':c.andando?'Walking_A':'Idle',c.andando?c.vel/2.5:1)}
 if(GENTE.some(c=>c.morto)){for(const c of GENTE)if(c.morto)c.fora();GENTE=GENTE.filter(c=>!c.morto)}
 tSalva+=dt;if(tSalva>=5){tSalva=0;gravar()}
 if(entraCli())tRenda+=dt;if(tRenda>=20){S.renda=S.renda?S.renda*.7+ganhoJ/tRenda*.3:ganhoJ/tRenda;tRenda=0;ganhoJ=0}
}
/* ---------- desenho ---------- */
let camX=0;const camP=V(0,0,-2.6),alvoC=V(0,0,0);
function enfeita(dt,dv=dt){for(const p of[...GENTE,...Object.values(EQ),J])p.mexe(dt);for(const p of SAINDO)p.mexe(dt);if(CONT)CONT.mexe(dt);{const r=genteRua();for(const p of r)if(!p.mq)p.mexe(dt);sombras([...GENTE,...Object.values(EQ),...JOGS.map(j=>j.p),...SAINDO,CONT,...r])}brilhos(dv);luz(dv);
 for(let i=VOOS.length-1;i>=0;i--){const v=VOOS[i];v.t+=dt;const k=Math.min(1,v.t/v.T),b=v.para();v.o.position.lerpVectors(v.de,b,k);v.o.position.y+=Math.sin(k*Math.PI)*.7;if(k>=1){C.remove(v.o);VOOS.splice(i,1);v.fim&&v.fim()}}
 for(let i=SURGE.length-1;i>=0;i--){const s=SURGE[i];s.t+=dv/.4;const k=Math.min(1,s.t);s.g.scale.setScalar(s.g.userData.e*(1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2)));if(k>=1){SURGE.splice(i,1);R.shadowMap.needsUpdate=true;s.fim&&s.fim()}}
 for(let i=CRESCE.length-1;i>=0;i--){const s=CRESCE[i];s.t+=dv/.55;const k=Math.min(1,s.t);s.g.scale[s.e]=s.e==='x'?Math.max(.02,1-Math.pow(1-k,3)):Math.max(.02,1+2.1*Math.pow(k-1,3)+1.1*Math.pow(k-1,2));if(s.v&&(s.e==='x'?k>=1:k>.12)){descarta(s.v);s.v=null}if(k>=1){CRESCE.splice(i,1);R.shadowMap.needsUpdate=true}}
 const p=J.g.position;{const a=Math.abs(p.x),k=cl((a-5.6)/3.4,0,1);camX=Math.sign(p.x)*(Math.min(2.6,a*.62)+(a-2.6)*k*(a>2.6))}alvoC.set(camX,0,cl(p.z,-2.7,10)+.3);if(p.x>9)alvoC.z-=(deit()?1.5:altT()<640?2.6:1.9)*cl((p.x-9)/3,0,1);const gv=!$('gav').hidden;if(foco){if(J.mov)foco=null;else if(!gv&&(tFoco-=dv)<=0)foco=null}if(foco)alvoC.set(REF[foco].f[0],0,REF[foco].f[1]);const de=deit(),ba=innerHeight<=480;if(de&&!foco)alvoC.z+=cl((p.z-7.5)/2.5,0,1)*1.4;
 /* na rua: quanto falta descer para o topo da placa da lojinha passar do painel */
 let dR=0;if(p.x>7.6&&!foco){v1.set(camP.x,5.3,LZ0-.25).project(cam);const h=tela.clientHeight||innerHeight,b=deit()?-h*.055*(1-cl((p.z-7.5)/2.5,0,1))-44*cl((4.5-p.z)/4,0,1)-30*cl((p.z-7.5)/2.5,0,1):-(HUT-12)*.85;dR=cl((p.x-7.6)/1.6,0,1)*cl(HB+8+b-((-v1.y*.5+.5)*h+vDesl),0,130)}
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
function tapados(){for(const c of GENTE)if(c.sp)c.sp.layers.set(c.sp.visible&&atras(c.sp,1.4)?1:0);for(const e of EST)if(e.sp){e.sp.layers.set(e.sp.visible&&atras(e.sp,1.2)?1:0);if(e.sp.visible)desce(e.sp)}}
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
function guia(){if(J.g.position.x>8.5&&!J.cx.length)return null;const aj=S.tut>=3&&ajudaE();if(aj)return aj[1];if(guiaEsc())return[PC[0],PC[1],.6];const rv=rebV();if(rv)return[rv.g.position.x,rv.g.position.z,4.65];if(S.tut===0)return[LANCHES[0].x,-6.2,2.3];if(S.tut===1)return J.leva.length?[-2.6,-1.9,1.75]:[LANCHES[0].x,-6.2,2.3];if(S.tut===2){if(!BAL[0].length&&!J.leva.length)return[LANCHES[0].x,-6.2,2.3];return[CAIXA[0],CAIXA[1],perto(J.g.position,CAIXA[0],CAIXA[1],1)?3.2:.6]}
 const c=PADS.find(q=>S.din>=preco(q.c)-(S.c[q.c.id]||0));if(c)return[c.c.x,c.c.z-.3,.9];if(S.cx>0&&!EQ.caixa&&S.vend<8)return[-1.7,-3.2,1.8];return null}
function missao(){if(S.tut===0)return'Pegue os mistos na chapa';if(S.tut===1)return J.leva.length?'Leve para o balcão':'Pegue os mistos na chapa';if(S.tut===2)return!BAL[0].length&&!J.leva.length?'Pegue mais mistos na chapa':'Fique no círculo do caixa para atender';
 const aj=ajudaE();if(aj)return aj[0];if(noite())return S.contas.some(devida)?'Loja fechada: há conta para pagar':'Loja fechada';if(guiaEsc())return'Conheça o seu escritório';if(EQ.caixa&&EQ.caixa.aus==='fora'&&FILA.length)return EQ.caixa.depois==='almoco'?nomeP('caixa')+' foi almoçar: fique no caixa':'Caixa vazio: atenda no círculo';if(rebV())return nomeE(S.imp.id)+' está de cara fechada: vá conversar';const pg=q=>preco(q.c)-(S.c[q.c.id]||0),q=PADS.find(q=>S.din>=pg(q))||PADS.slice().sort((a,b)=>pg(a)-pg(b))[0];if(!q)return'Loja completa! Agora melhore tudo';const f=preco(q.c)-(S.c[q.c.id]||0);if(S.din>=f)return q.c.n+(JOGS[0].pad===q&&JOGS[0].fal?': saia e volte ao quadrado':': pare no quadrado');return q.c.n+': faltam '+R$(Math.ceil(f-S.din))}
let dinT='',notT='';
function hud(f){const d=R$(S.din);if(d!==dinT||f)$('din').textContent=dinT=d;const n=S.nota.toFixed(1).replace('.',',');if(n!==notT||f)$('not').textContent=notT=n;const m=missao();if(m!==txtM||f)$('mis').textContent=txtM=m;hudDia();hudV2()}
let rusT='';
function hudV2(){const a=$('bes'),b=$('bme');a.hidden=!temIng();b.hidden=S.tut<3;a.classList.toggle('novo',!a.hidden&&!vemCx()&&!CHAO.length&&falta().length>0);b.classList.toggle('novo',prontaM());const s=Math.ceil(tRush),r=s<=0?'':s>59?'+50% · 1:00':'+50% · 0:'+String(s).padStart(2,'0');if(r!==rusT){$('rus').hidden=!r;$('rut').textContent=rusT=r;document.body.classList.toggle('rush',!!r)}mede()}
function marca(){const b=Object.keys(REF).some(k=>nl(k)<LMAX&&S.din>=custoR(k))||Object.keys(MELH).some(k=>MELH[k].a>=0&&nv(k)<NMX(k)&&(!MELH[k].q||tem(MELH[k].q))&&S.din>=custo(k));$('eq').classList.toggle('novo',b&&S.tut>=3)}
/* ---------- gaveta ---------- */
const ABAS=['Você','Equipe','Cozinha','Loja'];let aba=0,conf=false,ultF=null;
function gavetaF(){const A=$('abas'),L=$('lis'),top=L.scrollTop;A.textContent='';for(const i of['rn','rp']){const e=$(i);if(e)e.remove()}$('gt').textContent=modo==='fim'?'Fim do dia '+S.dia:TITULO[modo];$('vol').hidden=modo!=='uni'&&!(modo==='con'&&deEsc);A.hidden=modo!=='mel'&&modo!=='esc';$('cx').className='m-'+modo;const abas=(N,v,f)=>N.forEach((n,i)=>{const b=el('button','',n);b.setAttribute('role','tab');b.setAttribute('aria-selected',i===v);b.onclick=()=>{f(i);conf=false;certeza='';gaveta();L.scrollTop=0};A.append(b)});if(modo==='esc')abas(ABE,abaE,i=>abaE=i);
 if(modo!=='mel'){L.textContent='';({uni:janUni,est:janEst,met:janMet,esc:janEsc,fim:janFim,con:janCon})[modo](L);L.scrollTop=top;return}
 abas(ABAS,aba,i=>aba=i);L.textContent='';let n=0;
 if(aba===3){abaLoja(L);L.append(el('p','nt','Na loja de móveis, na rua, tudo custa 10% menos'));L.scrollTop=top;return}
 if(aba===1){janEquipe(L);n=1}
 if(aba===0){const d=el('div','it'),t=el('div'),b=el('button','cp','Escolher');t.append(el('b','','Uniformes'),el('small','','Cada um novo atrai mais clientes'));b.setAttribute('aria-label','Escolher uniforme');b.onclick=()=>{modo='uni';gaveta();L.scrollTop=0};d.append(t,b);L.append(d);n++}

 for(const k in MELH){const m=MELH[k];if(m.a!==aba||(m.q&&!tem(m.q)))continue;n++;const d=document.createElement('div');d.className='it';const t=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small'),v=document.createElement('div'),c=document.createElement('button');b.textContent=m.n;s.textContent=m.d;t.append(b,s);const mxn=NMX(k);v.className='ni';v.setAttribute('role','img');v.setAttribute('aria-label','Nível '+nv(k)+' de '+mxn);for(let i=0;i<mxn;i++){const e=document.createElement('i');if(i<nv(k))e.className='on';v.append(e)}c.className='cp';const mx=nv(k)>=mxn;c.textContent=mx?'Máximo':R$(custo(k));c.disabled=mx||S.din<custo(k);c.setAttribute('aria-label',m.n+', '+c.textContent);c.onclick=()=>{const p=custo(k);if(nv(k)>=mxn||S.din<p)return;gasta(p,'x');sobe(k);if(k==='cont'&&temEsc())refazMob(true);toca('compra');if(k==='prat')pintaPrat();gravar();gaveta();hud();marca()};d.append(t,c,v);L.append(d)}
 if(!n){const d=document.createElement('p');d.className='vz';d.textContent='Contrate alguém na loja para melhorar a equipe aqui.';L.append(d)}
 if(aba===0){const b=document.createElement('button');b.className='li';b.textContent=conf?'Toque de novo para apagar tudo':'Recomeçar do zero';b.onclick=()=>{if(!conf){conf=true;gaveta();return}conf=false;const s=S.som;recomecou=true;S=novo();S.som=s;fecha();monta();gravar()};L.append(b)}
 L.scrollTop=top}
const roMais=()=>{const l=$('lis');$('cx').classList.toggle('mais',l.scrollHeight-l.scrollTop-l.clientHeight>10)};$('lis').addEventListener('scroll',roMais,{passive:true});addEventListener('resize',()=>{mede();roMais()});
function gaveta(){gavetaF();if(!$('gav').hidden)roMais()}
let deEsc=false;function abre(m='mel'){dE=1;deEsc=false;joy.x=joy.z=0;solta();conf=false;pausa=true;modo=m;pedido=[0,0,0,0,0];foco=null;$('gav').className='';$('lis').scrollTop=0;if(aba===1&&!time().length)aba=0;certeza='';$('gav').hidden=false;gaveta();$('lis').scrollTop=0;roMais();$('fec').focus({preventScroll:true})}
function fecha(){$('gav').hidden=true;pausa=!$('ini').hidden||!$('avi').hidden;const q=$({mel:'eq',uni:'eq',est:'bes',met:'bme',esc:'eq',fim:'eq',con:'eq'}[modo]);dE=1;hudDia();q.focus({preventScroll:true});q.blur();marca()}
function aviso(t,p,v,ok,b='Oba!',dep){pausa=true;joy.x=joy.z=0;solta();$('at').textContent=t;$('ap').textContent=p;$('av').textContent=v;$('ab').textContent=b;const D=$('avi').firstElementChild;let q=D.querySelector('.li');if(q)q.remove();const f=()=>{$('avi').hidden=true;pausa=!$('ini').hidden;setTimeout(novidades)};$('ab').onclick=()=>{f();ok&&ok()};if(dep){q=document.createElement('button');q.className='li dep';q.textContent=dep;q.onclick=f;D.append(q)}$('avi').hidden=false;$('ab').focus({preventScroll:true})}
/* conta uma vez só o que mudou, depois dos outros avisos */
function novidades(){if(!S.nov||!$('avi').hidden||!$('ini').hidden)return;const q=S.nov;S.nov=0;aviso('Novidades na loja',q===2?'Agora há três lojinhas na rua, à direita: ingredientes, reforma e uniformes mais baratos. A equipe tem humor, e às vezes alguém falta. Seu jogo continua igual.':'Agora a loja abre e fecha, a equipe tem nome, nível e salário, e você tem um escritório ao lado da cozinha. Na rua, à direita, há três lojinhas mais baratas. Seu jogo continua igual.','',gravar,'Vamos lá')}
/* rendimento enquanto fora */
function fora(desde){const s=(Date.now()-desde)/1000;if(s<90||!tem('caixa')||!(tem('chap1')||tem('chap2'))||!S.renda)return;const v=Math.floor(Math.min(s,7200)*S.renda*.3);if(v<5)return;entra(v,'e');gravar();hud();if(!$('avi').hidden)return;aviso('Sua equipe trabalhou','Enquanto você estava fora, a loja vendeu:',R$(v),()=>toca('din'))}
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
$('eq').onclick=()=>{ligaSom();if(pronto&&$('ini').hidden)abre()};$('bes').onclick=()=>{ligaSom();abre('est')};$('abr').onclick=()=>{ligaSom();abreDia()};$('dia').onclick=()=>{ligaSom();if(!pronto||!$('ini').hidden)return;abaE=2;abre('esc')};$('bme').onclick=()=>{ligaSom();abre('met')};$('vol').onclick=()=>{if(modo==='con'){modo='esc';abaE=1}else{modo='mel';aba=0}certeza='';gaveta();$('lis').scrollTop=0};$('fec').onclick=fecha;$('gav').addEventListener('click',e=>{if(e.target===$('gav'))fecha()});
$('jog').onclick=()=>{ligaSom();reler();$('ini').hidden=true;pausa=false;$('hud').style.visibility='';const t0=S.t;fora(t0);marca();novidades()};
/* só na abertura, antes de jogar: ali não há nada por gravar. Nunca repete: o número vai no endereço e na memória da visita */
const VJ=+((/[?&]v=(\d+)/.exec((document.currentScript||{}).src||'')||[])[1]||0);let trocando=false;
async function buscaNova(){if(!VJ||trocando||$('ini').hidden)return;try{const u=new URL(location.href),r=await fetch(u.pathname,{cache:'no-store'});if(!r.ok)return;const n=+((/jogo-v\d+\.js\?v=(\d+)/.exec(await r.text())||[])[1]||0);let ja=0;try{ja=+sessionStorage['sanduba-n']||0}catch(e){}if(n<=VJ||ja>=n||+u.searchParams.get('n')>=n||trocando||$('ini').hidden)return;trocando=true;try{sessionStorage['sanduba-n']=n}catch(e){}location.replace(u.pathname+'?n='+n)}catch(e){}}
buscaNova();
let saiu=0;document.addEventListener('visibilitychange',()=>{if(!document.hidden)buscaNova();press.clear();solta();if(document.hidden){saiu=Date.now();gravar()}else if(saiu){ult=0;if($('ini').hidden){if(!$('gav').hidden)fecha();if(!reler())fora(saiu);else fora(S.t)}saiu=0}});addEventListener('pagehide',gravar);
/* ---------- laço ---------- */
let ult=0,acH=0,lento=0,qd=0;
function laco(t){requestAnimationFrame(laco);const dt0=ult?(t-ult)/1000:.016;ult=t;const dt=cl(dt0,0,.05);if(!pausa)passo(dt);enfeita(pausa&&$('ini').hidden?0:dt,dt);if(tRec>0&&(tRec-=dt)<=0)$('tos').className='';acH-=dt;if(acH<=0){acH=.12;hud()}if((acM-=dt)<=0){acM=1;marca()}
 R.render(C,cam);if(!pausa&&dt0<.5){qd++;lento+=dt0;if(qd>=90){if(lento/qd>.038&&pr>1){pr=Math.max(1,pr-.35);tam();R.render(C,cam)}qd=0;lento=0}}}
let acM=1;
function convite(){const v=S.vend||S.din>0;$('jog').disabled=false;$('jog').textContent=v?'Continuar':'Abrir a loja';$('dica').textContent=v?'Jogo guardado: loja '+S.loja+', '+R$(S.din):'Arraste o dedo para andar. Pegue os lanches, atenda a fila e faça a loja crescer.'}
let falhou=false;
/* leitura das duas cópias do banco (v2 e v1); lido.r fica vazio enquanto não terminar bem */
const lido={r:null,erro:false};let lida=null,busca=null,procura=false;
const leDois=()=>Promise.all([copiaLe(CHAVE),copiaLe(V2),copiaLe(VELHA)]);
function escolhe(a){const maior=(x,y)=>x&&y?(y.t>x.t?y:x):x||y,b0=ler(),w0=velho(ler(V2),ler(VELHA)),r=lido.r;let o=maior(a,b0),m=0;deV1=0;
 if(r){if(!o)o=r.g||(w0&&r.v&&!w0.eh2===!r.v.eh2?maior(w0,r.v):r.v&&r.v.eh2?r.v:w0||r.v);else o=o.semV1?decide(o,r.g,r.v):maior(o,r.g)}else if(!o){o=w0;deV1=w0?w0.eh2?2:1:0;m=1}else m=o.semV1;
 S=o||novo();S.semV1=m;meuT=o?Math.max(o.t,b0?b0.t:0):0;tBD=r?(r.g?r.g.t:0):b0?b0.t:0;return!!o}
/* a leitura terminou com o jogo já aberto */
function tarde(){const r=lido.r;if(!r||!S.semV1||recomecou)return;const c=decide(S,r.g,r.v);if(r.g)tBD=Math.max(tBD,r.g.t);deV1=0;if(c===S){S.semV1=0;return}adota(c)}
async function comeca(ini){$('hud').style.visibility='hidden';tam();R.render(C,cam);{const a=valida(ini&&ini.S);lida=leDois().catch(()=>{bd=null;return leDois()}).then(r=>{lido.r={g:r[0],v:velho(r[1],r[2])}},()=>{lido.erro=true;bd=null});await prazo(lida,1500).catch(()=>{});
 if(!escolhe(a)&&!lido.r&&!lido.erro){procura=true;$('jog').textContent='Procurando…';busca=prazo(lida,8500).catch(()=>{}).then(()=>{procura=false;escolhe(a);iS()})}}iS();$('hud').style.visibility='hidden';
 try{const L=[['cozinha'],['rogue'],['mage'],['knight'],['barbarian'],['cidade']];let n=0;const an=()=>{n++;if(falhou||procura)return;$('jog').textContent='Carregando '+Math.round(n/14*100)+'%'};
  const [gs,is,,ex]=await Promise.all([Promise.all(L.map(l=>glb('m/'+l[0]+'.glb?v=4').then(r=>(an(),r)))),Promise.all(L.map(l=>img('m/'+l[0]+'.png?v=4').then(r=>(an(),r)))),document.fonts&&Promise.race([Promise.all([document.fonts.load('800 40px "Baloo 2"')]),new Promise(o=>setTimeout(o,2500))]).catch(()=>{}),glb('m/extra.glb?v=4').then(r=>(an(),r))]);
  const tk=srgb(new T.Texture(is[0]));tk.flipY=false;tk.needsUpdate=true;matK=new T.MeshLambertMaterial({map:tk});
  gs[0].scene.updateMatrixWorld(true);const ac=[];gs[0].scene.traverse(o=>{if(o.name.startsWith('P_'))ac.push(o)});for(const o of ac){o.position.set(0,0,0);if(!o.isMesh)o.rotation.set(0,0,0);o.traverse(m=>{if(m.isMesh)m.material=matK});PECA[o.name.slice(2)]=o}
  ['rogue','mage','knight','barbarian'].forEach((n,i)=>{BASE[n]=gs[i+1].scene;PX[n]=is[i+1]});for(const a of gs[1].animations)CLIP[a.name]=a;
 {const t=srgb(new T.Texture(is[5]));t.flipY=false;t.needsUpdate=true;matC=new T.MeshLambertMaterial({map:t});gs[5].scene.updateMatrixWorld(true);const l=[];gs[5].scene.traverse(o=>{if(o.name.startsWith('P_'))l.push(o)});for(const o of l){o.position.set(0,0,0);PECA[o.name.slice(2)]=o}for(const n in BASE)uneBase(BASE[n]);const b=srgb(new T.Texture(PX.mage));b.flipY=false;b.needsUpdate=true;matLv=new T.MeshLambertMaterial({map:b});ex.scene.updateMatrixWorld(true);ex.scene.traverse(o=>{if(o.name.startsWith('P_'))PECA[o.name.slice(2)]=o});criaMarca();criaCed();pintaMarca()}
 matSom.map=texC(canv(64,64,g=>{const d=g.createRadialGradient(32,32,4,32,32,31);d.addColorStop(0,'rgba(40,20,10,1)');d.addColorStop(.42,'rgba(40,20,10,.85)');d.addColorStop(.7,'rgba(40,20,10,.32)');d.addColorStop(1,'rgba(40,20,10,0)');g.fillStyle=d;g.fillRect(0,0,64,64)}));
 MISTO=new T.Group();{const f=new T.Shape(),a=.4,q=.13;f.moveTo(-a+q,-a);f.lineTo(a-q,-a);f.quadraticCurveTo(a,-a,a,-a+q);f.lineTo(a,a-q);f.quadraticCurveTo(a,a,a-q,a);f.lineTo(-a+q,a);f.quadraticCurveTo(-a,a,-a,a-q);f.lineTo(-a,-a+q);f.quadraticCurveTo(-a,-a,-a+q,-a);const L=[],fa=(c1,c2,h,y,e,r)=>L.push([new T.ExtrudeGeometry(f,{depth:h,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:5}).rotateX(-Math.PI/2).scale(e,1,e).rotateY(r||0).translate(0,y,0),[c1,c2]]);fa('#e9b76a','#b9732f',.13,.03,1);fa('#ee8f8f','#d9696f',.05,.22,1.07,.12);fa('#ffcf3f','#f5b51e',.03,.31,1.1,-.1);fa('#edbd70','#b9732f',.13,.39,1);MISTO.add(new T.Mesh(junta(L),matV))}
 icones();BRAVO=simb('#e0304a',g=>{g.beginPath();g.moveTo(38,44);g.lineTo(54,52);g.moveTo(90,44);g.lineTo(74,52);g.stroke();g.beginPath();g.arc(64,98,20,3.6,5.8);g.stroke()});FELIZ=simb('#2fae66',g=>{g.beginPath();g.arc(46,52,7,0,7);g.arc(82,52,7,0,7);g.fill();g.beginPath();g.arc(64,64,26,.4,2.74);g.stroke()});
 ICOI=INGR.map(g=>{const o=new T.Group();o.add(PECA[g.k].clone());const b=new T.Box3().setFromObject(o),c=b.getCenter(V(0,0,0)),s=b.getSize(V(0,0,0));o.children[0].position.sub(c);const G=new T.Group();G.add(o);o.scale.setScalar(1/Math.max(s.x,s.y,s.z));return fotoO(G,112,112,[1.1,1.35,2.5],[0,-.02,0],23)});montaCami();
 seta=new T.Group();for(const [c,e] of[['#ffffff',.085],['#ff7a2f',0]]){const m=new T.MeshBasicMaterial({color:hx(c),side:e?T.BackSide:T.FrontSide,depthTest:false,transparent:true}),a=new T.Mesh(new T.ConeGeometry(.42+e*1.3,.62+e*2.6,24),m),b=new T.Mesh(new T.CylinderGeometry(.17+e,.17+e,.8+e*2,16),m);a.rotation.x=Math.PI;b.position.y=.68;a.renderOrder=b.renderOrder=e?8:9;seta.add(a,b)}seta.rotation.x=-.62;C.add(seta);
 if(busca)await busca;monta();
 }catch(e){falhou=true;console.error(e);$('jog').disabled=false;$('jog').textContent='Tentar de novo';$('jog').onclick=()=>location.reload();return}
 pronto=true;if(S.semV1)lida.then(tarde);convite();requestAnimationFrame(laco);
 window.__J={get S(){return S},JOGS,set semImp(v){SEMIMP=v},sorteiaDia,avisaDia,acidente,chamaD,custoD,foraH,ehDi,reb,falaCom,daFolga,daAumento,hum,LOJ,PMOV,precoM,precoA,CLI,cliente,proxC,sePaga,ganhoI,notaV,pilhaN,aparE,abreCon:id=>{alvoC2=id;abre('con')},passoPosto,get camP(){return camP},FUNC,VAGA,contrata,demite,treina,salario,custoT,custoC,custoM,MOB,nm,PC,PORTA,abreDia,fechaDia,pagaC,poeConta,folha,lucro,time,noite,gest,ficha,niv,ef,novosCand,vagaLivre,podeVaga,refazMob,pintaMarca,refazMarca,limpaNome,LOGOS,pintaQuadro,doMes,volta,some,ausente,saldo,FINK,get POSTOS(){return POSTOS},get CONT(){return CONT},set abaE(v){abaE=v},set aba(v){aba=v},totC,treinavel,xpP,RUA,longeJ,relogioSombra:R.shadowMap,passo,joy,get J(){return J},get EST(){return EST},get BAL(){return BAL},get FILA(){return FILA},get PADS(){return PADS},get SEATS(){return SEATS},get GENTE(){return GENTE},get EQ(){return EQ},R,monta,preco,custo,MELH,set pausa(v){pausa=v},enfeita,hud,gravar,CAIXA,valida,get CHAO(){return CHAO},get TRANS(){return TRANS},get CAMI(){return CAMI},get GL(){return GL},get tRush(){return tRush},set tRush(v){tRush=v},set esperaR(v){esperaR=v},get PADDO(){return padDentro},pede,cabe,precoC,custoP,custoR,custoU,REF,UNIF,INGR,capE,refaz,mostra,vesteTodos,abre,fecha,recebeM,andaM,prontaM,monta,C,cam,amostra,fotoU,missao,ZC,PRAT,capCx,get foco(){return foco},set foco(v){foco=v},Pessoa,vesteP}}
S=novo();const H=window.claude&&window.claude.hot;if(H&&H.snapshot)H.snapshot(()=>pronto?{S:Object.assign({},S,{t:Date.now()})}:{});if(H&&H.ready)H.ready(comeca);else comeca(H&&H.data);
}
