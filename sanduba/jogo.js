{
'use strict';
const T=THREE,$=i=>document.getElementById(i),V=(x,y,z)=>new T.Vector3(x,y,z),rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const NB='\u00a0',R$=v=>{v=Math.floor(v);return 'R$'+NB+(v>=1e6?(v/1e6).toFixed(1).replace('.',',')+NB+'mi':v.toLocaleString('pt-BR'))};
/* ---------- dados do jogo ---------- */
const LANCHES=[{n:'Misto',p:5,t:3.2,x:-3},{n:'Burger',p:12,t:4.2,x:1},{n:'Natural',p:20,t:5.2,x:5}];
const MESAS=[[4.2,2],[4.2,5.9],[-4.2,2],[-4.2,5.9],[4.2,11],[-4.2,11]];
const COMPRAS=[
 {id:'m1',n:'Mesa 2',p:25,x:4.2,z:5.9,f:'Mais lugar para sentar'},
 {id:'caixa',n:'Caixa',p:60,s:1.7,x:-5,z:-1.6,f:'Atende a fila por você'},
 {id:'chap1',n:'Chapeiro',p:130,s:1.7,x:5,z:-1.6,f:'Leva os lanches ao balcão'},
 {id:'l1',n:'Burger',p:260,x:1,z:-4.7,f:'Lanche novo'},
 {id:'m2',n:'Mesa 3',p:320,x:-4.2,z:2,f:'Mais lugar para sentar'},
 {id:'atend',n:'Atendente',p:480,x:1.3,z:3.9,f:'Limpa as mesas e junta a gorjeta'},
 {id:'m3',n:'Mesa 4',p:650,x:-4.2,z:5.9,f:'Mais lugar para sentar'},
 {id:'l2',n:'Natural',p:1100,x:4.9,z:-4.7,f:'Lanche novo'},
 {id:'chap2',n:'Chapeiro 2',p:1600,s:1.7,x:5,z:-1.6,f:'Mais um na cozinha'},
 {id:'fora',n:'Calçada',p:2400,x:1.3,z:9.6,f:'Duas mesas do lado de fora'},
 {id:'letra',n:'Letreiro',p:4500,x:1.3,z:3.9,f:'Atrai mais clientes'},
 {id:'filial',n:'Nova loja',p:12000,x:1.3,z:9.6,f:'Os lanches passam a valer o dobro'}];
const MELH={
 tenis:{a:0,n:'Tênis',d:'Você anda mais rápido',p:40},
 band:{a:0,n:'Bandeja',d:'Carrega mais lanches',p:50},
 unif:{a:0,n:'Uniforme',d:'Gorjetas maiores',p:90},
 tcaixa:{a:1,n:'Treino do caixa',d:'Atende mais rápido',p:110,q:'caixa'},
 tchap:{a:1,n:'Tênis dos chapeiros',d:'Andam mais rápido',p:160,q:'chap1'},
 bchap:{a:1,n:'Bandeja dos chapeiros',d:'Levam mais de uma vez',p:180,q:'chap1'},
 tatend:{a:1,n:'Treino do atendente',d:'Limpa mais rápido',p:240,q:'atend'},
 c0:{a:2,n:'Chapa do misto',d:'Faz o misto mais rápido',p:60},
 c1:{a:2,n:'Fogão do burger',d:'Faz o burger mais rápido',p:240,q:'l1'},
 c2:{a:2,n:'Bancada do natural',d:'Faz o natural mais rápido',p:700,q:'l2'},
 ingr:{a:2,n:'Ingredientes melhores',d:'Todo lanche vale mais',p:150}};
const NMAX=5,CHAVE='sanduba-v1';
/* ---------- guardar ---------- */
const novo=()=>({v:1,din:0,cx:0,c:{},u:{},nota:4.5,loja:1,tut:0,som:1,renda:0,vend:0,t:Date.now()});
let S=novo(),apagado=false;
function valida(o){if(!o||typeof o!=='object')return null;const b=novo();for(const k of['din','cx','nota','loja','tut','som','renda','vend','t'])if(Number.isFinite(o[k])&&o[k]>=0)b[k]=o[k];b.nota=cl(b.nota,1,5);b.loja=Math.max(1,Math.floor(b.loja));
 for(const c of COMPRAS){const v=o.c&&o.c[c.id];if(v===true)b.c[c.id]=true;else if(Number.isFinite(v)&&v>0)b.c[c.id]=v}
 for(const k in MELH){const v=o.u&&o.u[k];if(Number.isInteger(v)&&v>0)b.u[k]=Math.min(NMAX,v)}return b}
function ler(){let o=null;try{o=JSON.parse(localStorage.getItem(CHAVE))}catch(e){}return valida(o)}
let meuT=0;const tSalvo=()=>{try{return +(JSON.parse(localStorage.getItem(CHAVE))||{}).t||0}catch(e){return 0}};
function reler(){if(tSalvo()<=meuT)return false;const o=ler();if(!o)return false;tBD=Math.max(tBD,o.t);if(!$('avi').hidden&&!R.getContext().isContextLost()){$('avi').hidden=true;pausa=!$('ini').hidden}S=o;meuT=o.t;monta();iS();return true}
/* segunda cópia (IndexedDB): vale se o espaço comum do navegador estiver cheio ou falhar */
let bd=null,semCopia=0,tBD=0,recomecou=false;const prazo=(p,ms)=>Promise.race([p,new Promise((k,n)=>setTimeout(n,ms))]);
const abreBD=()=>bd||(bd=new Promise((k,n)=>{const q=indexedDB.open('sanduba',1);q.onupgradeneeded=()=>q.result.createObjectStore('jogo');q.onsuccess=()=>{const b=q.result;b.onclose=()=>{bd=null};b.onversionchange=()=>{b.close();bd=null};k(b)};q.onerror=q.onblocked=n}));
const copiaLe=()=>abreBD().then(b=>new Promise((k,n)=>{const q=b.transaction('jogo').objectStore('jogo').get(CHAVE);q.onsuccess=()=>k(valida(q.result));q.onerror=n}));
/* lê e grava na mesma transação: se lá houver um jogo mais novo que o último que esta aba conhece, não grava por cima e devolve ele */
const poeBD=o=>abreBD().then(b=>new Promise((k,n)=>{const x=b.transaction('jogo','readwrite'),l=x.objectStore('jogo'),q=l.get(CHAVE);let novo=null,pos=false;q.onsuccess=()=>{const g=valida(q.result);if(g&&g.t>tBD&&!recomecou){novo=g;return}l.put(o,CHAVE).onsuccess=()=>{pos=true;tBD=o.t;recomecou=false}};x.oncomplete=()=>pos||novo?k(novo):n();x.onerror=x.onabort=n}));
const copiaGrava=o=>prazo(poeBD(o).catch(()=>{bd=null;return poeBD(o)}),5000);
function adota(o){S=o;tBD=o.t;meuT=Math.max(o.t,tSalvo());if(pronto){monta();iS();convite();gravar()}}
function gravar(){if(!pronto||!$('ini').hidden)return;if(tSalvo()>meuT)return;S.t=meuT=Date.now();const o=JSON.parse(JSON.stringify(S));let ok=true;try{localStorage.setItem(CHAVE,JSON.stringify(o))}catch(e){ok=false}
 copiaGrava(o).then(n=>{semCopia=0;if(n)adota(n)},()=>{if(!ok&&!semCopia){semCopia=1;if($('avi').hidden)aviso('Seu jogo não está salvando','Este navegador não deixa guardar. Abra o jogo no Safari ou no Chrome, fora do modo privado.','',null,'Entendi')}})}
let pronto=false;
const tem=id=>S.c[id]===true,nv=k=>S.u[k]||0,mult=()=>Math.pow(2,S.loja-1),preco=c=>Math.round(c.p*Math.pow(2.3,S.loja-1)),custo=k=>Math.round(MELH[k].p*Math.pow(2.1,nv(k))*Math.pow(2.3,S.loja-1)/5)*5;
const temL=i=>i===0||tem('l'+i),temM=i=>i===0||(i<4?tem('m'+i):tem('fora')),valor=i=>Math.round(LANCHES[i].p*mult()*(1+.2*nv('ingr'))),cap=()=>3+nv('band'),tempoL=i=>LANCHES[i].t*Math.pow(.84,nv('c'+i));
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
C.add(new T.HemisphereLight('#fff4e2','#c9a58c',.55*LZ));
const sol=new T.DirectionalLight('#fff1d6',.55*LZ);sol.position.set(9,20,11);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-15,right:15,top:18,bottom:-18,near:1,far:60});sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;C.add(sol);
let pr=Math.min(devicePixelRatio||1,2);
function tam(){const w=innerWidth,h=innerHeight;R.setPixelRatio(pr);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dist=cl(11.4/(2*Math.tan(cam.fov*Math.PI/360)*cam.aspect),22,31)}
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
 barbarian:{r:[[12,1],[13,1],[12,0],[13,0]],r2:[[4,2],[5,2],[4,3],[5,3]],c:[[6,4],[7,4],[6,5],[7,5]],h:[[2,0],[3,0],[2,1],[3,1]],p:[[0,0],[1,0],[0,1],[1,1]]}};
const matP={};
function roupa(mod,cor){const k=mod+JSON.stringify(cor);if(matP[k])return matP[k];
 const c=canv(256,256,(g,w,h)=>{g.drawImage(PX[mod],0,0,w,h);for(const q in cor){const n=new T.Color(cor[q]);if(NOVA)n.convertLinearToSRGB();const a=[n.r*255,n.g*255,n.b*255];for(const [x,y] of CEL[mod][q]||[]){const d=g.getImageData(x*w/16,y*h/8,w/16,h/8),p=d.data;let m=0;for(let i=0;i<p.length;i+=4)m+=p[i]*.3+p[i+1]*.6+p[i+2]*.1;m=Math.max(20,m/(p.length/4));for(let i=0;i<p.length;i+=4){const l=cl((p[i]*.3+p[i+1]*.6+p[i+2]*.1)/m,.6,1.3);for(let j=0;j<3;j++)p[i+j]=a[j]*l}g.putImageData(d,x*w/16,y*h/8)}}});
 const t=texC(c);t.flipY=false;return matP[k]=new T.MeshLambertMaterial({map:t,skinning:true})}
function clona(o){const s=[],d=[];const n=o.clone();o.traverse(x=>s.push(x));n.traverse(x=>d.push(x));const M=new Map(s.map((x,i)=>[x,d[i]]));s.forEach((x,i)=>{if(x.isSkinnedMesh){const y=d[i];y.skeleton=x.skeleton.clone();y.skeleton.bones=x.skeleton.bones.map(b=>M.get(b));y.bindMatrix.copy(x.bindMatrix);y.bind(y.skeleton,y.bindMatrix);y.frustumCulled=false}});return n}
const matSom=new T.MeshBasicMaterial({map:null,transparent:true,depthWrite:false,opacity:.34}),geoP=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const branco=new T.MeshLambertMaterial({color:'#f4f4f4'});
function toque(){const p=[[0,0],[.3,0],[.29,.2],[.42,.34],[.44,.5],[.34,.62],[.16,.68],[0,.69]].map(a=>new T.Vector2(a[0],a[1]));return new T.Mesh(new T.LatheGeometry(p,20),branco)}
function bone(cor){const g=new T.Group(),m=new T.MeshLambertMaterial({color:hx(cor)}),c=new T.Mesh(new T.SphereGeometry(.6,24,12,0,7,0,1.5),m);c.scale.set(1,.72,1);const a=new T.Mesh(new T.CylinderGeometry(.42,.42,.06,24),m);a.position.set(0,.05,.42);a.scale.z=.9;g.add(c,a);g.userData.b=1;return g}
class Pessoa{
 constructor(mod,cor,x,z,chapeu){this.g=new T.Group();this.b=clona(BASE[mod]);this.g.add(this.b);this.b.traverse(o=>{if(o.isMesh){if(/Hat|Helmet/.test(o.name))o.visible=false;else o.material=roupa(mod,cor)}});this.mod=mod;
  const s=new T.Mesh(geoP,matSom);s.scale.set(1.5,1,1.3);s.position.y=.03;this.g.add(s);this.g.position.set(x,0,z);C.add(this.g);
  this.os={};this.b.traverse(o=>{if(o.isBone)this.os[o.name.replace(/[._]/g,'').toLowerCase()]=o});
  if(chapeu){this.ch=chapeu;chapeu.position.set(0,(chapeu.userData.b?-.24:-.06)+(mod==='rogue'?.98:.95),-.02);this.os.head.add(chapeu)}
  this.mx=new T.AnimationMixer(this.b);this.ac={};this.an='';this.anima('Idle');this.vel=3;this.rota=[];this.pilha=new Pilha(this.g,0,1.02,.78,.5);this.leva=[];this.dir=0;this.mx.update(Math.random()*2)}
 anima(n,v=1){let a=this.ac[n];if(!a){a=this.ac[n]=this.mx.clipAction(CLIP[n])}a.timeScale=v;if(this.an===n)return;const o=this.ac[this.an];a.reset().play();if(o)a.crossFadeFrom(o,.16,false);this.an=n}
 poe(l){this.leva=l;this.pilha.poe(l)}
 ir(pts){this.rota=pts.map(p=>[p[0],p[1]])}
 get andando(){return this.rota.length>0}
 anda(dt){if(!this.rota.length)return true;const [x,z]=this.rota[0],p=this.g.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),q=this.vel*dt;if(d<=q){p.x=x;p.z=z;this.rota.shift();return !this.rota.length}p.x+=dx/d*q;p.z+=dz/d*q;this.olha(Math.atan2(dx,dz),dt);return false}
 olha(a,dt){let d=a-this.dir;d=Math.atan2(Math.sin(d),Math.cos(d));this.dir+=d*Math.min(1,dt*13);this.g.rotation.y=this.dir}
 mexe(dt){this.mx.update(dt);if(this.leva.length||this.sempre){this.g.updateMatrixWorld(true);for(const l of['l','r']){mira(this.os['upperarm'+l],this.os['lowerarm'+l],this.dir,l==='l'?.1:-.1,-.62,.8);mira(this.os['lowerarm'+l],this.os['wrist'+l]||this.os['hand'+l],this.dir,l==='l'?-.1:.1,.12,1)}}}
 fora(){C.remove(this.g);this.mx.stopAllAction();this.b.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton.boneTexture){o.skeleton.boneTexture.dispose();o.skeleton.boneTexture=null}})}
}
const v1=V(0,0,0),v2=V(0,0,0),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion();
function mira(o,f,dir,x,y,z){if(!o||!f)return;o.updateWorldMatrix(true,true);v1.setFromMatrixPosition(o.matrixWorld);v2.setFromMatrixPosition(f.matrixWorld).sub(v1).normalize();const c=Math.cos(dir),s=Math.sin(dir);v1.set(x*c+z*s,y,-x*s+z*c).normalize();q1.setFromUnitVectors(v2,v1);o.getWorldQuaternion(q2);o.parent.getWorldQuaternion(q3);o.quaternion.copy(q3.invert().multiply(q1).multiply(q2));o.updateMatrixWorld(true)}
class Pilha{constructor(pai,x,y,z,esc=.62,col=1){this.col=col;this.g=new T.Group();this.g.position.set(x,y,z);pai.add(this.g);this.e=esc;this.m=[];this.k=''}
 poe(l){const k=l.join();if(k===this.k)return;this.k=k;for(const m of this.m)this.g.remove(m);this.m=l.map((t,i)=>{const m=lanche(t);m.scale.setScalar(this.e);m.position.y=Math.floor(i/this.col)*this.e*.78;if(this.col>1)m.position.x=(i%2-.5)*this.e*1.05;m.rotation.y=i*.7;this.g.add(m);return m})}}
let MISTO;
function lanche(t){const g=new T.Group();if(t===0)g.add(MISTO.clone());else g.add(PECA[t===1?'food_burger':'food_vegetableburger'].clone());return g}
/* ---------- som ---------- */
let AC=null;
function toca(n){if(!S.som||!AC||AC.state!=='running')return;try{const t=AC.currentTime,f={pega:[[520,.05]],poe:[[380,.05]],din:[[880,.05],[1320,.09]],compra:[[523,.08],[659,.08],[784,.08],[1046,.2]],ruim:[[240,.12],[170,.2]],ok:[[660,.07],[880,.1]]}[n];let d=0;for(const [h,l] of f){const o=AC.createOscillator(),g=AC.createGain();o.type=n==='ruim'?'sawtooth':'triangle';o.frequency.value=h;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(n==='ruim'?.05:.11,t+d+.008);g.gain.exponentialRampToValueAtTime(.001,t+d+l+.05);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+l+.08);d+=l}}catch(e){}}
function ligaSom(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume().catch(()=>{})}catch(e){}}
/* ---------- estado vivo ---------- */
let tSalva=0,mcx,J,EST=[],BAL=[[],[],[]],balP=[],FILA=[],GENTE=[],EQ={},SEATS=[],PADS=[],loja,notas,seta,tCheg=1,tServe=0,sujoT=0,ganhoJ=0,tRenda=0,pausa=true,relogio=0,placaL=null;
const CAIXA=[-1,-3.8],FX=-1,FZ=.35,FD=1.3,FMAX=6;
const VOOS=[];
function voa(o,de,para,t=.28,fim){if(VOOS.length>26){fim&&fim();return}o.position.copy(de);C.add(o);VOOS.push({o,de:de.clone(),para,t:0,T:t,fim})}
const matV=new T.MeshLambertMaterial({vertexColors:true});
function junta(l){const P=[],N=[],K=[];for(const [g0,cs] of l){const gs=g0.groups.slice(),ix=g0.index,p=g0.attributes.position,n=g0.attributes.normal;for(const q of gs){const c=hx(cs[q.materialIndex]);for(let i=q.start;i<q.start+q.count;i++){const a=ix?ix.getX(i):i;P.push(p.getX(a),p.getY(a),p.getZ(a));N.push(n.getX(a),n.getY(a),n.getZ(a));K.push(c.r,c.g,c.b)}}g0.dispose()}const g=new T.BufferGeometry();[['position',P],['normal',N],['color',K]].forEach(([k,v])=>g.setAttribute(k,new T.Float32BufferAttribute(v,3)));return g}
const geoN=junta([[new T.BoxGeometry(.52,.07,.28),[0,1,2,3,4,5].map(i=>i===2?'#6fce7f':'#3f9f58')]]),nota=()=>new T.Mesh(geoN,matV);
/* balões de pedido */
const BALAO={};let ICO=[];
function balao(t,q,h){const k=t+'-'+q+'-'+h;if(BALAO[k])return BALAO[k];const c=canv(256,256,g=>{const cor=['#2fae66','#f2a516','#e0304a'][h];g.fillStyle='#fff';g.strokeStyle=cor;g.lineWidth=13;rr(g,14,14,228,190,46);g.fill();g.stroke();g.beginPath();g.moveTo(98,204);g.lineTo(128,246);g.lineTo(158,204);g.closePath();g.fill();g.fillStyle=cor;g.beginPath();g.moveTo(96,204);g.lineTo(128,248);g.lineTo(160,204);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(108,196);g.lineTo(128,228);g.lineTo(148,196);g.fill();const w=q>1?138:168;g.drawImage(ICO[t],q>1?20:44,q>1?40:25,w,w);if(q>1){g.fillStyle='#33211a';g.font='800 84px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText(q,196,116)}});return BALAO[k]=new T.SpriteMaterial({map:texC(c),depthTest:false,transparent:true})}
let BRAVO,FELIZ;
function simb(cor,f){return new T.SpriteMaterial({map:texC(canv(128,128,g=>{g.fillStyle=cor;g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(64,64,54,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.fillStyle='#fff';g.lineCap='round';g.lineWidth=10;f(g)})),depthTest:false,transparent:true})}
function icones(){const n=192,rt=new T.WebGLRenderTarget(n,n);if(NOVA)rt.texture.colorSpace='srgb';const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#e8c9ae',.95*LZ));const d=new T.DirectionalLight('#fff',.55*LZ);d.position.set(2,4,3);s.add(d);const k=new T.PerspectiveCamera(26,1,.1,20);k.position.set(0,1.75,2.6);k.lookAt(0,.36,0);
 ICO=[0,1,2].map(t=>{const o=lanche(t);s.add(o);R.setClearColor(0,0);R.setRenderTarget(rt);R.clear();R.render(s,k);const b=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,b);s.remove(o);const c=canv(n,n,g=>{const i=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=(y*n+x)*4,e=((n-1-y)*n+x)*4,al=b[a+3];for(let j=0;j<3;j++){let v=al?Math.min(255,b[a+j]*255/al):0;i.data[e+j]=ICOLIN?255*Math.pow(v/255,1/2.2):v}i.data[e+3]=al}g.putImageData(i,0,0)});return c});R.setRenderTarget(null);rt.dispose()}
const ICOLIN=true;
/* ---------- loja ---------- */
const PISOS=[['#f7e3c0','#efd2a4'],['#dcefe6','#bfe0d2'],['#f9d9cf','#f0c0b1'],['#e6e0f3','#d2c8ea']];
function plano(w,h,x,y,z,mat){const m=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-Math.PI/2),mat);m.position.set(x,y,z);m.receiveShadow=true;loja.add(m);return m}
function xadrez(a,b,rx,ry){const t=texC(canv(128,128,g=>{g.fillStyle=a;g.fillRect(0,0,128,128);g.fillStyle=b;g.fillRect(0,0,64,64);g.fillRect(64,64,64,64)}));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return new T.MeshLambertMaterial({map:t})}
const cor=c=>new T.MeshLambertMaterial({color:hx(c)});
function montaBase(){
 loja=new T.Group();C.add(loja);const p=(n,x,y,z,r,s)=>peca(n,x,y,z,r,s,loja);const P=PISOS[(S.loja-1)%PISOS.length];
 plano(200,160,0,-.12,10,new T.MeshBasicMaterial({color:hx('#8ccfb6')}));plano(90,6.6,0,-.06,11.2,xadrez('#e9e1d3','#ddd3c2',34,2.5));plano(90,.35,0,-.03,14.6,cor('#c9bda9'));plano(90,12,0,-.1,20.8,cor('#5d6470'));for(let i=-6;i<7;i++)plano(2.4,.25,i*5,-.08,19,cor('#f4efe4'));
 plano(12,8.6,0,0,3.7,xadrez(P[0],P[1],6,4.3));plano(12,7.4,0,0,-4.3,xadrez('#ffffff','#d5e6e2',8,4.9));
 for(let i=0;i<3;i++)p(i===1?'wall':'wall_window_closed',-4+i*4,0,-8.25);
 for(const s of[-1,1])for(let i=0;i<4;i++){const w=p('wall',s*6.25,0,-6+i*4,s*-Math.PI/2);w.scale.y=.3}
 p('fridge_A_decorated',-5,0,-7);p('kitchencounter_sink',-1,0,-7);p('kitchencounter_straight_A_decorated',3,0,-7);
 for(let i=0;i<4;i++)p(i===1?'kitchencounter_straight_B':'kitchencounter_straight_A',-3+i*2,0,-1.6);
 p('menu',-1.75,1,-1.1,0,.9);p('ketchup',-.05,1,-.95,0,.6);p('mustard',.2,1,-.95,0,.6);
 // caixa registradora
 const g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(.75,.34,.6),cor('#d9433f')),v=new T.Mesh(new T.BoxGeometry(.66,.4,.1),cor('#33383f')),t=new T.Mesh(new T.PlaneGeometry(.54,.26),new T.MeshBasicMaterial({color:hx('#8ff0b0')}));b.position.y=.17;v.position.set(0,.56,.12);v.rotation.x=.25;t.position.set(0,.57,.055);t.rotation.set(-.25,Math.PI,0);g.add(b,v,t);g.position.set(-.95,1,-1.75);loja.add(g);
 plano(2.6,1.3,-1,.012,8.7,cor('#b9382f'));
 // toldo listrado das laterais
 for(const s of[-1,1]){p('crate_tomatoes',s*7.6,-.05,6.6,0,.75);p('crate_lettuce',s*7.6,-.05,4.6,.2,.75)}
 for(let i=0;i<3;i++){EST[i]={i,q:0,t:0,on:false,x:LANCHES[i].x,z:-7};EST[i].p=new Pilha(loja,EST[i].x+(i===2?0:.42),i===2?1:1.2,-6.35,.6)}
 balP=[[-3,-1.75],[1.2,-1.75],[3,-1.75]].map(a=>new Pilha(loja,a[0],1.02,a[1],.64,2));
 notas=new T.Group();notas.position.set(-2.05,1.04,-2.1);loja.add(notas);for(let i=0;i<24;i++){const n=nota();n.position.set((i%2)*.58-.1,Math.floor(i/2)*.085,0);n.rotation.y=(i%3-1)*.08;n.visible=false;notas.add(n)}
 // marca do caixa no chão
 mcx=plano(1.5,1.5,CAIXA[0],.015,CAIXA[1],new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texC(canv(128,128,g=>{g.strokeStyle='rgba(255,122,47,.95)';g.lineWidth=9;g.setLineDash([22,14]);g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='rgba(255,122,47,.2)';g.fill()}))}));mcx.receiveShadow=false;mcx.visible=!tem('caixa');
 SEATS=[];MESAS.forEach((m,i)=>{for(const s of[-1,1])SEATS.push({m:i,x:m[0],z:m[1]+s*1.32,s,quem:null,sujo:0,gor:0,pr:null,din:null,atend:false})});
}
function surge(g){g.userData.e=g.scale.x;g.scale.setScalar(.01);SURGE.push({g,t:0})}
const SURGE=[];
function ergue(id,anim){const add=[];const p=(...a)=>{const o=peca(...a.concat(Array(7-a.length).fill(undefined)).slice(0,6),loja);sombra(o);add.push(o);return o};
 const mesa=i=>{const [x,z]=MESAS[i];p('table_round_A_small',x,0,z);p('chair_A',x,0,z-1.35,0);p('chair_A',x,0,z+1.35,Math.PI);if(i%2===0)p('ketchup',x+.05,1,z,.3,.5)};
 if(id==='m0')mesa(0);if(/^m[123]$/.test(id))mesa(+id[1]);if(id==='fora'){mesa(4);mesa(5)}
 if(id==='l0'){p('stove_single',-3,0,-7);p('extractorhood',-3,0,-8)}
 if(id==='l1'){p('stove_multi',1,0,-7);p('extractorhood',1,0,-8)}
 if(id==='l2'){p('kitchencounter_straight_B',5,0,-7);p('kitchencabinet',5,0,-8);p('jar_A_medium',4.35,1,-7.5);p('jar_C_medium',5.7,1,-7.5)}
 if(/^l\d$/.test(id))EST[+id[1]].on=true;
 if(id==='caixa')mcx.visible=false,EQ.caixa=funcionario('rogue',{r:'#e5484d',r2:'#8f2430',c:'#33415c',h:'#6b3a22'},-1,-3.15,bone('#e5484d'));
 if(id==='chap1')EQ.chap1=funcionario('mage',{r:'#ffffff',r2:'#c9d3d8',c:'#33415c',h:'#2b2320',p:'#a86b47'},3.4,-4.4,toque());
 if(id==='chap2')EQ.chap2=funcionario('rogue',{r:'#ffffff',r2:'#c9d3d8',c:'#33415c',h:'#c98a3d'},-4.6,-4.4,toque());
 if(id==='atend')EQ.atend=funcionario('mage',{r:'#1fa38a',r2:'#0f5e50',c:'#33415c',h:'#8a4f2a'},1.3,1,bone('#1fa38a'));
 if(id==='letra'){const c=canv(1024,256,g=>{g.fillStyle='#c5342f';rr(g,8,8,1008,240,60);g.fill();g.lineWidth=14;g.strokeStyle='#ffd166';g.stroke();g.fillStyle='#fff6e8';g.font='800 168px '+FONTE;g.textAlign='center';g.textBaseline='middle';g.fillText('SANDUBA',512,140);g.fillStyle='#fff3b0';for(let i=0;i<16;i++)for(const y of[34,222]){g.beginPath();g.arc(70+i*59,y,8,0,7);g.fill()}});const m=new T.Mesh(new T.PlaneGeometry(6.4,1.6),new T.MeshBasicMaterial({map:texC(c),transparent:true}));const o=new T.Group();o.add(m);o.position.set(0,4.75,-8);m.rotation.x=-.5;loja.add(o);add.push(o)}
 if(anim)for(const o of add)surge(o);else R.shadowMap.needsUpdate=true}
function sombra(o){o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}})}
function funcionario(mod,c,x,z,h){const p=new Pessoa(mod,c,x,z,h);p.casa=[x,z];p.fase='livre';p.t=0;p.vel=3.4;return p}
/* quadrados de compra */
class Pad{constructor(c){this.c=c;this.cv=canv(256,256,()=>{});this.tx=texC(this.cv);const s=c.s||2.1;this.m=new T.Mesh(new T.PlaneGeometry(s,s).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:this.tx,transparent:true,depthWrite:false}));this.m.position.set(c.x,.05,c.z);this.m.renderOrder=1;C.add(this.m);this.pinta()}
 pinta(){const g=this.cv.getContext('2d'),c=this.c,P=preco(c),pg=S.c[c.id]||0,f=cl(pg/P,0,1);g.clearRect(0,0,256,256);g.save();rr(g,12,12,232,232,44);g.fillStyle='rgba(38,26,20,.8)';g.fill();g.clip();g.fillStyle='#1f9d57';g.fillRect(0,256-256*f,256,256*f);g.restore();rr(g,12,12,232,232,44);g.lineWidth=11;g.strokeStyle='#ffc53d';g.setLineDash([30,16]);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let s=54;do g.font='800 '+s+'px '+FONTE;while(g.measureText(c.n).width>200&&--s>24);g.fillText(c.n,128,98);const v=R$(Math.ceil(P-pg));s=50;do g.font='800 '+s+'px '+FONTE;while(g.measureText(v).width>204&&--s>24);g.fillStyle='#ffdf80';g.fillText(v,128,164);this.tx.needsUpdate=true}
 tira(){C.remove(this.m);this.tx.dispose();this.m.material.dispose();this.m.geometry.dispose()}}
function proximas(){const l=COMPRAS.filter(c=>!tem(c.id)),r=[];for(const c of l){if(r.length>1)break;if(c.id==='filial'&&l.length>1)break;if(r.some(o=>o.x===c.x&&o.z===c.z))break;r.push(c)}return S.tut<3?[]:r}
function fazPads(){const p=proximas();PADS=PADS.filter(q=>{if(p.includes(q.c))return true;q.tira();return false});for(const c of p)if(!PADS.some(q=>q.c===c))PADS.push(new Pad(c))}
/* ---------- começar / trocar de loja ---------- */
function limpa(){if(loja)loja.traverse(o=>{if(o.isMesh&&/^(Plane|Box)Geometry$/.test(o.geometry.type)){o.geometry.dispose();const m=o.material;if(!m.length){if(m.map&&m.map.isCanvasTexture)m.map.dispose();m.dispose()}}});for(const p of[...GENTE,...Object.values(EQ),J])p&&p.fora();for(const q of PADS)q.tira();for(const v of VOOS)C.remove(v.o);VOOS.length=0;SURGE.length=0;if(loja)C.remove(loja);GENTE=[];FILA=[];EQ={};PADS=[];BAL=[[],[],[]];EST=[]}
const CORJ=['#ff7a2f','#e5484d','#8a5cf0','#2d7ff0','#1fa36a','#f0b323'];
function monta(){limpa();montaBase();sombra(loja);for(const m of loja.children)if(m.isMesh&&m.geometry.type==='PlaneGeometry')m.castShadow=false;notas.traverse(o=>o.castShadow=false);
 ergue('m0');ergue('l0');for(const c of COMPRAS)if(tem(c.id))ergue(c.id);
 J=new Pessoa('mage',{r:CORJ[nv('unif')],r2:'#7a3416',c:'#33415c',h:'#3a2519'},1,-3.6,bone(CORJ[nv('unif')]));J.vx=J.vz=0;camP.set(0,0,-2.6);fazPads();tCheg=.4;pintaNotas();R.shadowMap.needsUpdate=true;hud(true)}
/* ---------- clientes ---------- */
const TIPOS=[];(function(){const r=['#4f9de0','#f0b429','#e86f8b','#5fb36b','#9a78dc','#f0833a','#38b2ac','#d9534f','#f4f1ea','#3d4f73'],h=['#3a2519','#1f1a19','#c98a3d','#7a4423','#b5532a','#d9c7a5'],p=['#f3b189','#d99a6c','#a86b47','#7b4a30'],c=['#33415c','#5b4636','#6d7480','#2f5d50'],m=['rogue','mage','rogue','mage','knight','barbarian'];for(let i=0;i<16;i++)TIPOS.push([m[i%6],{r:r[i%10],r2:r[(i*3+4)%10],c:c[i%4],h:h[(i*5)%6],p:p[(i*3)%4]}])})();
let vez=Math.floor(Math.random()*16);
const lugarFila=i=>[FX,FZ+i*FD];
function chega(){const t=[0,1,2].filter(temL),k=TIPOS[vez++%16],c=new Pessoa(k[0],k[1],rnd(-9,9),15.6);c.ped=t[Math.floor(Math.pow(Math.random(),.8)*t.length)];c.q=1+(tem('chap1')&&Math.random()<.4?1:0)+(tem('chap2')&&Math.random()<.25?1:0);c.pac=c.pacM=48;c.fase='fila';c.vel=rnd(3.1,3.7);c.lug=FILA.length;c.sp=new T.Sprite(balao(c.ped,c.q,0));c.sp.scale.set(1.45,1.45,1);c.sp.center.set(.5,0);c.sp.position.y=2.55;c.sp.renderOrder=5;c.sp.visible=false;c.g.add(c.sp);c.ir([[FX,9.4],lugarFila(c.lug)]);FILA.push(c);GENTE.push(c)}
const SENTA=.42;
const raia=x=>x>0?1.3:-2.7;
function vaiMesa(c,s){const r=raia(s.x);s.quem=c;c.lugar=s;c.fase='indo';c.ir([[r,FZ-.35],[r,s.z],[s.x,s.z]])}
function embora(c,bravo){const s=c.lugar,r=s?raia(s.x):1.3;c.fase='sai';c.poe([]);if(s){s.quem=null;c.lugar=null;c.g.position.y=0;c.ir([[r,s.z],[r,9.4],[rnd(-9,9),15.6]])}else c.ir([[r,c.g.position.z],[r,9.4],[rnd(-9,9),15.6]]);c.sp.material=bravo?BRAVO:FELIZ;c.sp.scale.setScalar(.85);c.sp.visible=true;c.tsp=2.2}
function reordena(){FILA.forEach((c,i)=>{if(c.lug!==i){c.lug=i;const p=lugarFila(i);if(c.rota.length>1)c.rota[c.rota.length-1]=p;else c.ir([p])}})}
function avalia(n){S.nota=cl(S.nota+(n-S.nota)*.07,1,5)}
function cadeira(){let suja=false;for(const s of SEATS){if(!temM(s.m)||s.quem)continue;if(s.sujo){suja=true;continue}return s}return suja?'suja':null}
function atende(c){for(let i=0;i<c.q;i++)BAL[c.ped].pop();balP[c.ped].poe(BAL[c.ped]);const v=valor(c.ped)*c.q;S.cx+=v;S.vend+=c.q;ganhoJ+=v;pintaNotas();flut('+'+R$(v),{x:-2.6,y:0,z:-2.1},1.9);toca('ok');FILA.shift();reordena();c.poe(Array(c.q).fill(c.ped));c.sp.visible=false;const s=cadeira();let n=c.pac/c.pacM>.45?5:3.6;if(s&&s!=='suja')vaiMesa(c,s);else{if(s==='suja')n-=1.4;embora(c,false)}avalia(n);if(S.tut===2)S.tut=3,fazPads()}
function pintaNotas(){const n=S.cx<=0?0:cl(Math.ceil(S.cx/(6*mult())),1,24);notas.children.forEach((m,i)=>m.visible=i<n)}
function ganha(v,p){S.din+=v;flut('+'+R$(v),p,2.7);toca('din');const d=$('din');d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')}
/* ---------- textos que sobem ---------- */
const FL=[];
function flut(t,p,y,ruim){if(FL.length>9)FL.shift().e.remove();const e=document.createElement('div');e.className='fl'+(ruim?' r':'');e.textContent=t;$('hud').append(e);FL.push({e,p:V(p.x,(p.y||0)+y,p.z),t:0})}
/* ---------- passo do jogo ---------- */
const perto=(p,x,z,r)=>{const a=p.x-x,b=p.z-z;return a*a+b*b<r*r};
let joy={x:0,z:0},tPega=0,tPoe=0,tLimpa=0,tPad=0,padDentro=null,tTx=0;
function caixaCol(p,x0,x1,z0,z1){const r=.42,a=x0-r,b=x1+r,c=z0-r,d=z1+r;if(p.x>a&&p.x<b&&p.z>c&&p.z<d){const e=[p.x-a,b-p.x,p.z-c,d-p.z],m=Math.min(...e);if(m===e[0])p.x=a;else if(m===e[1])p.x=b;else if(m===e[2])p.z=c;else p.z=d}}
function roda(p,x,z,r){const a=p.x-x,b=p.z-z,d=Math.hypot(a,b);if(d<r){if(d<.01){p.z=z+r;return}p.x=x+a/d*r;p.z=z+b/d*r}}
function jogador(dt){const p=J.g.position,v=5*(1+.11*nv('tenis')),m=Math.hypot(joy.x,joy.z),f=m>1?1/m:1;J.mov=m>.12;
 if(J.mov){p.x+=joy.x*f*v*dt;p.z+=joy.z*f*v*dt;J.olha(Math.atan2(joy.x,joy.z),dt);J.anima('Running_A',.75+.5*Math.min(1,m)*(v/5))}else J.anima('Idle');
 caixaCol(p,-4,4,-2.6,-.56);MESAS.forEach((q,i)=>{if(temM(i))roda(p,q[0],q[1],1.12)});
 if(p.z<8.6)p.x=cl(p.x,-5.55,5.55);else p.x=cl(p.x,-7.5,7.5);if(p.z<8.6&&Math.abs(p.x)>5.55)p.z=8.6;p.z=cl(p.z,-5.4,13.4);
 // pegar na cozinha
 tPega-=dt;if(tPega<=0&&J.leva.length>=cap())for(const e of EST)if(e.on&&e.q>0&&BAL[e.i].length<8&&perto(p,e.x,-5.2,1.35)){const i=J.leva.findIndex(t=>t!==e.i&&BAL[t].length>=8);if(i>=0){const t=J.leva[i],l=J.leva.slice();l.splice(i,1);J.poe(l);voa(esc1(t),V(p.x,1.6,p.z),()=>V(EST[t].x,1.2,-6.5),.3)}break}
 if(tPega<=0&&J.leva.length<cap())for(const e of EST)if(e.on&&e.q>0&&BAL[e.i].length+J.leva.filter(t=>t===e.i).length<9&&perto(p,e.x,-5.2,1.35)){e.q--;e.p.poe(Array(e.q).fill(e.i));const l=[...J.leva,e.i];tPega=.13;voa(esc1(e.i),V(e.x,1.4,-6.3),()=>V(p.x,1.3+l.length*.35,p.z),.2);J.poe(l);toca('pega');if(S.tut===0)S.tut=1;break}
 // pôr no balcão
 tPoe-=dt;if(tPoe<=0&&J.leva.length&&p.z<-2.5&&p.z>-4.5&&Math.abs(p.x)<4.4){for(let i=J.leva.length-1;i>=0;i--){const t=J.leva[i];if(BAL[t].length<8){const l=J.leva.slice();l.splice(i,1);J.poe(l);poeBal(t,p);tPoe=.12;if(S.tut===1)S.tut=2;break}}}
 // dinheiro
 if(S.cx>0&&perto(p,-1.7,-3.2,1.7)){const v=S.cx;S.cx=0;for(let i=0;i<Math.min(7,notas.children.filter(n=>n.visible).length);i++)voa(nota(),V(-2+rnd(-.2,.2),1.2+i*.1,-2.1),()=>V(p.x,1.4,p.z),.22+i*.04);pintaNotas();ganha(v,p)}
 // gorjeta e limpeza
 tLimpa-=dt;if(tLimpa<=0)for(const s of SEATS)if((s.sujo||s.gor)&&!s.quem&&perto(p,s.x,s.z,1.75)){const g=limpaLugar(s);if(g){voa(nota(),V(s.x,1.2,s.z),()=>V(p.x,1.4,p.z));ganha(g,p)}else toca('poe');tLimpa=.3;break}
 // comprar
 let dentro=null;for(const q of PADS)if(Math.abs(p.x-q.c.x)<1.05&&Math.abs(p.z-q.c.z)<1.05)dentro=q;
 if(dentro!==padDentro){if(padDentro)padDentro.av=false;padDentro=dentro;tPad=0}
 if(dentro&&!J.mov){tPad+=dt;if(tPad>.22){const c=dentro.c,P=preco(c),pg=S.c[c.id]||0,q=Math.min(P-pg,S.din,Math.max(P/1.1*dt,1*dt*30));if(P-pg<=.001)compra(c);else if(q>0&&(S.din>=1||P-pg<1)){S.din-=q;S.c[c.id]=pg+q;tTx-=dt;if(tTx<=0){tTx=.07;dentro.pinta();if(Math.random()<.7)voa(nota(),V(p.x,1.2,p.z),()=>V(c.x+rnd(-.4,.4),.1,c.z+rnd(-.4,.4)),.25);toca('pega')}if(P-S.c[c.id]<=.001)compra(c)}}}
}
const esc1=t=>{const m=lanche(t);m.scale.setScalar(.6);return m};
function poeBal(t,p){BAL[t].push(t);const n=BAL[t].length,b=balP[t].g.position;voa(esc1(t),V(p.x,1.5,p.z),()=>V(b.x,1+n*.22,b.z),.18,()=>balP[t]&&balP[t].poe(BAL[t]));toca('poe')}
function limpaLugar(s){const g=s.gor;s.sujo=0;s.gor=0;if(s.pr){loja.remove(s.pr);s.pr=null}if(s.din){loja.remove(s.din);s.din=null}return g}
function compra(c){if(c.id==='filial'){S.c.filial=preco(c);if(!padDentro||padDentro.av)return;padDentro.av=true;aviso('Abrir a loja '+(S.loja+1)+'?','A loja nova começa vazia, mas cada lanche vale o dobro. O seu dinheiro e as melhorias de "Você" vão junto.','Lanche x2',()=>{const u={};for(const k of['tenis','band','unif'])if(nv(k))u[k]=nv(k);S.loja++;S.c={};S.u=u;S.din=Math.floor(S.din+S.cx);S.cx=0;S.renda=0;S.nota=4.5;joy.x=joy.z=0;monta();gravar();toca('compra')},'Abrir','Depois');return}
 S.c[c.id]=true;ergue(c.id,true);toca('compra');flut(c.n+'!',{x:c.x,y:0,z:c.z},2.4);padDentro=null;fazPads();gravar();marca()}
function equipe(dt){
 const k=EQ.caixa;if(k){k.olha(0,dt);k.anima(tServe>0?'Interact':'Idle',1.3)}
 ['chap1','chap2'].forEach((id,n)=>{const p=EQ[id];if(!p)return;p.vel=3.1*(1+.13*nv('tchap'));p.anda(dt);const lim=2+nv('bchap');
  if(p.fase==='livre'){let m=null,mp=1e9;for(const e of EST)if(e.on&&e.q>0&&BAL[e.i].length<7){const ot=EQ[id==='chap1'?'chap2':'chap1'],q=BAL[e.i].length-(FILA[0]&&FILA[0].ped===e.i&&BAL[e.i].length<FILA[0].q?9:0)+(ot&&ot.alvo===e.i?5:0);if(q<mp){mp=q;m=e}}if(m){p.alvo=m.i;p.fase='busca';p.ir([[m.x-.45+n*.9,-5.05]])}else if(!p.andando&&!perto(p.g.position,p.casa[0],p.casa[1],.3))p.ir([p.casa])}
  else if(p.fase==='busca'&&!p.andando){p.olha(Math.PI,dt);p.t-=dt;const e=EST[p.alvo];if(p.t<=0){if(p.leva.length<lim&&e.q>0&&BAL[e.i].length+p.leva.length<8){e.q--;e.p.poe(Array(e.q).fill(e.i));p.poe([...p.leva,e.i]);p.t=.22}else if(p.leva.length){p.fase='leva';p.esp=0;p.ir([[[-3.1,1.15,3][p.alvo]+(n?.6:-.6),-3.35]])}else{p.fase='livre';p.alvo=-1}}}
  else if(p.fase==='leva'&&!p.andando){p.olha(0,dt);p.t-=dt;if(p.t<=0){if(p.leva.length&&BAL[p.alvo].length<8){const l=p.leva.slice(1);poeBal(p.leva[0],p.g.position);p.poe(l);p.t=.2}else if((p.esp+=dt)>1.5)p.poe([]);if(!p.leva.length){p.fase='livre';p.alvo=-1}}}
  p.anima(p.andando?'Walking_A':'Idle',p.andando?p.vel/2.6:1)});
 const a=EQ.atend;if(a){a.vel=3.2*(1+.12*nv('tatend'));a.anda(dt);const pp=a.g.position;
  if(a.fase==='livre'){const s=SEATS.filter(s=>s.sujo&&!s.quem).sort((x,y)=>Math.hypot(x.x-pp.x,x.z-pp.z)-Math.hypot(y.x-pp.x,y.z-pp.z))[0];if(s){a.alvo=s;a.fase='vai';const r0=raia(pp.x),r=raia(s.x),d=s.x>0?-.95:.95;a.ir(r0===r?[[r,pp.z],[r,s.z],[s.x+d,s.z]]:[[r0,pp.z],[r,pp.z],[r,s.z],[s.x+d,s.z]])}else if(!a.andando&&!perto(pp,1.3,1,.3))a.ir([[raia(pp.x),pp.z],[1.3,1]])}
  else if(a.fase==='vai'&&!a.andando){a.fase='limpa';a.t=1.7*Math.pow(.82,nv('tatend'))}
  else if(a.fase==='limpa'){const s=a.alvo;a.olha(Math.atan2(s.x-pp.x,MESAS[s.m][1]-pp.z),dt);a.t-=dt;if(a.t<=0||!s.sujo){const g=limpaLugar(s);if(g){S.cx+=g;pintaNotas()}a.fase='livre'}}
  a.anima(a.andando?'Walking_A':a.fase==='limpa'?'Interact':'Idle',a.andando?a.vel/2.6:1.4)}
}
function passo(dt){relogio+=dt;jogador(dt);equipe(dt);
 for(const e of EST)if(e.on&&e.q<6){e.t+=dt;if(e.t>=tempoL(e.i)){e.t=0;e.q++;e.p.poe(Array(e.q).fill(e.i))}}
 // chegada
 tCheg-=dt;if(tCheg<=0){const mesas=MESAS.filter((_,i)=>temM(i)).length,tp=[0,1,2].filter(temL).length,base=Math.max(1.9,6.6-.55*mesas-.6*tp-(tem('letra')?.6:0));tCheg=base*(1.45-.09*S.nota)*rnd(.8,1.2);if(FILA.length<FMAX)chega()}
 // atendimento
 const f=FILA[0],naCx=perto(J.g.position,CAIXA[0],CAIXA[1],1.15),serv=EQ.caixa||naCx;
 if(f&&!f.andando&&serv&&BAL[f.ped].length>=f.q){tServe+=dt;const L=naCx?.55:1.5*Math.pow(.82,nv('tcaixa'));if(tServe>=L){tServe=0;atende(f)}}else tServe=0;
 for(const c of GENTE){const ch=c.anda(dt);
  if(c.fase==='fila'){if(!c.andando){c.olha(Math.PI,dt);c.pac-=dt*(c.lug<3?1:.45);const h=c.pac/c.pacM;c.sp.visible=c.lug===0;c.sp.material=balao(c.ped,c.q,h>.5?0:h>.22?1:2);if(c.pac<=0){FILA.splice(FILA.indexOf(c),1);reordena();embora(c,true);avalia(1);toca('ruim');flut('Foi embora',c.g.position,3,true)}}}
  else if(c.fase==='indo'&&ch){c.fase='come';const s=c.lugar;c.t=rnd(6,9);c.g.position.set(s.x,0,s.z-s.s*SENTA);c.dir=s.s<0?0:Math.PI;c.g.rotation.y=c.dir;s.pr=peca('plate',s.x,1,s.z-s.s*.86,0,.62,loja);const l=lanche(c.ped);l.scale.setScalar(.72);l.position.y=.1;s.pr.add(l);c.poe([])}
  else if(c.fase==='come'){c.t-=dt;if(c.t<=0){const s=c.lugar;loja.remove(s.pr);s.pr=peca('plate_dirty',s.x,1,s.z-s.s*.86,0,.62,loja);s.sujo=1;s.gor=Math.max(1,Math.round(valor(c.ped)*c.q*(.2+.12*nv('unif'))*(S.nota/5)));s.din=nota();s.din.scale.setScalar(.62);s.din.position.set(s.x+.43*s.s,1.03,MESAS[s.m][1]);s.din.rotation.y=1.3;loja.add(s.din);embora(c,false)}}
  else if(c.fase==='sai'){if(c.tsp>0){c.tsp-=dt;if(c.tsp<=0)c.sp.visible=false}if(ch)c.morto=true}
  c.anima(c.fase==='come'?'Sit_Chair_Idle':c.andando?'Walking_A':'Idle',c.andando?c.vel/2.5:1)}
 if(GENTE.some(c=>c.morto)){for(const c of GENTE)if(c.morto)c.fora();GENTE=GENTE.filter(c=>!c.morto)}
 tSalva+=dt;if(tSalva>=5){tSalva=0;gravar()}
 tRenda+=dt;if(tRenda>=20){S.renda=S.renda?S.renda*.7+ganhoJ/tRenda*.3:ganhoJ/tRenda;tRenda=0;ganhoJ=0}
}
/* ---------- desenho ---------- */
const camP=V(0,0,-2.6),alvoC=V(0,0,0);
function enfeita(dt){for(const p of[...GENTE,...Object.values(EQ),J])p.mexe(dt);
 for(let i=VOOS.length-1;i>=0;i--){const v=VOOS[i];v.t+=dt;const k=Math.min(1,v.t/v.T),b=v.para();v.o.position.lerpVectors(v.de,b,k);v.o.position.y+=Math.sin(k*Math.PI)*.7;if(k>=1){C.remove(v.o);VOOS.splice(i,1);v.fim&&v.fim()}}
 for(let i=SURGE.length-1;i>=0;i--){const s=SURGE[i];s.t+=dt/.4;const k=Math.min(1,s.t);s.g.scale.setScalar(s.g.userData.e*(1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2)));if(k>=1){SURGE.splice(i,1);R.shadowMap.needsUpdate=true}}
 const p=J.g.position;alvoC.set(cl(p.x*.62,-2.6,2.6),0,cl(p.z,-2.7,10)+.3);camP.lerp(alvoC,1-Math.exp(-dt*6));cam.position.set(camP.x,dist*.74,camP.z+dist*.672);cam.lookAt(camP.x,0,camP.z);
 const w=innerWidth,h=innerHeight;for(let i=FL.length-1;i>=0;i--){const f=FL[i];f.t+=dt;if(f.t>1.1){f.e.remove();FL.splice(i,1);continue}v1.copy(f.p);v1.y+=f.t*1.1;v1.project(cam);const m=f.e.offsetWidth/2;f.e.style.transform='translate('+cl((v1.x*.5+.5)*w-m,6,w-m*2-6)+'px,'+(-v1.y*.5+.5)*h+'px)';f.e.style.opacity=f.t>.7?1-(f.t-.7)/.4:1}
 const a=guia();seta.visible=!!a&&!pausa;if(a)seta.position.set(a[0],a[2]+Math.sin(relogio*5)*.2,a[1])}
/* ---------- o que fazer agora ---------- */
let txtM='';
function guia(){if(S.tut===0)return[LANCHES[0].x,-6.2,2.3];if(S.tut===1)return J.leva.length?[-2.6,-1.9,1.75]:[LANCHES[0].x,-6.2,2.3];if(S.tut===2){if(!BAL[0].length&&!J.leva.length)return[LANCHES[0].x,-6.2,2.3];return[CAIXA[0],CAIXA[1],perto(J.g.position,CAIXA[0],CAIXA[1],1)?3.2:.6]}
 const c=PADS[0];if(c&&S.din>=preco(c.c)-(S.c[c.c.id]||0))return[c.c.x,c.c.z-.3,.9];if(S.cx>0&&!EQ.caixa&&S.vend<8)return[-1.7,-3.2,1.8];return null}
function missao(){if(S.tut===0)return'Pegue os mistos na chapa';if(S.tut===1)return J.leva.length?'Leve para o balcão':'Pegue os mistos na chapa';if(S.tut===2)return!BAL[0].length&&!J.leva.length?'Pegue mais mistos na chapa':'Fique no círculo do caixa para atender';
 const q=PADS[0];if(!q)return'Loja completa! Agora melhore tudo';const f=preco(q.c)-(S.c[q.c.id]||0);if(S.din>=f)return q.c.n+': pare no quadrado';return q.c.n+': faltam '+R$(Math.ceil(f-S.din))}
let dinT='',notT='';
function hud(f){const d=R$(S.din);if(d!==dinT||f)$('din').textContent=dinT=d;const n=S.nota.toFixed(1).replace('.',',');if(n!==notT||f)$('not').textContent=notT=n;const m=missao();if(m!==txtM||f)$('mis').textContent=txtM=m}
function marca(){const b=Object.keys(MELH).some(k=>nv(k)<NMAX&&(!MELH[k].q||tem(MELH[k].q))&&S.din>=custo(k));$('eq').classList.toggle('novo',b&&S.tut>=3)}
/* ---------- gaveta ---------- */
const ABAS=['Você','Equipe','Cozinha'];let aba=0,conf=false,ultF=null;
function gaveta(){const A=$('abas'),L=$('lis'),top=L.scrollTop;A.textContent='';ABAS.forEach((n,i)=>{const b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-selected',i===aba);b.textContent=n;b.onclick=()=>{aba=i;conf=false;gaveta();L.scrollTop=0};A.append(b)});L.textContent='';let n=0;
 for(const k in MELH){const m=MELH[k];if(m.a!==aba||(m.q&&!tem(m.q)))continue;n++;const d=document.createElement('div');d.className='it';const t=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small'),v=document.createElement('div'),c=document.createElement('button');b.textContent=m.n;s.textContent=m.d;t.append(b,s);v.className='ni';v.setAttribute('role','img');v.setAttribute('aria-label','Nível '+nv(k)+' de '+NMAX);for(let i=0;i<NMAX;i++){const e=document.createElement('i');if(i<nv(k))e.className='on';v.append(e)}c.className='cp';const mx=nv(k)>=NMAX;c.textContent=mx?'Máximo':R$(custo(k));c.disabled=mx||S.din<custo(k);c.setAttribute('aria-label',m.n+', '+c.textContent);c.onclick=()=>{const p=custo(k);if(nv(k)>=NMAX||S.din<p)return;S.din-=p;S.u[k]=nv(k)+1;toca('compra');if(k==='unif')vesteJ();gravar();gaveta();hud();marca()};d.append(t,c,v);L.append(d)}
 if(!n){const d=document.createElement('p');d.className='vz';d.textContent='Contrate alguém na loja para melhorar a equipe aqui.';L.append(d)}
 if(aba===0){const b=document.createElement('button');b.className='li';b.textContent=conf?'Toque de novo para apagar tudo':'Recomeçar do zero';b.onclick=()=>{if(!conf){conf=true;gaveta();return}conf=false;const s=S.som;recomecou=true;S=novo();S.som=s;fecha();monta();gravar()};L.append(b)}
 L.scrollTop=top}
function vesteJ(){const c=CORJ[nv('unif')],m=roupa('mage',{r:c,r2:'#7a3416',c:'#33415c',h:'#3a2519'});J.b.traverse(o=>{if(o.isSkinnedMesh)o.material=m});J.ch.traverse(o=>{if(o.isMesh)o.material.color.copy(hx(c))})}
function abre(){joy.x=joy.z=0;solta();conf=false;pausa=true;if(aba===1&&!EQ.caixa)aba=0;gaveta();$('gav').hidden=false;$('fec').focus({preventScroll:true})}
function fecha(){$('gav').hidden=true;pausa=!$('ini').hidden||!$('avi').hidden;$('eq').focus({preventScroll:true});$('eq').blur();marca()}
function aviso(t,p,v,ok,b='Oba!',dep){pausa=true;joy.x=joy.z=0;solta();$('at').textContent=t;$('ap').textContent=p;$('av').textContent=v;$('ab').textContent=b;const D=$('avi').firstElementChild;let q=D.querySelector('.li');if(q)q.remove();const f=()=>{$('avi').hidden=true;pausa=!$('ini').hidden};$('ab').onclick=()=>{f();ok&&ok()};if(dep){q=document.createElement('button');q.className='li dep';q.textContent=dep;q.onclick=f;D.append(q)}$('avi').hidden=false;$('ab').focus({preventScroll:true})}
/* rendimento enquanto fora */
function fora(desde){const s=(Date.now()-desde)/1000;if(s<90||!tem('caixa')||!tem('chap1')||!S.renda)return;const v=Math.floor(Math.min(s,7200)*S.renda*.3);if(v<5)return;S.din+=v;gravar();hud();if(!$('avi').hidden)return;aviso('Sua equipe trabalhou','Enquanto você estava fora, a loja vendeu:',R$(v),()=>toca('din'))}
/* ---------- controles ---------- */
let pid=null,jx=0,jy=0;const JY=$('joy');
function solta(){pid=null;joy.x=joy.z=0;JY.style.opacity=0}
let semTela=0;tela.addEventListener('webglcontextlost',()=>{semTela=setTimeout(()=>{if(R.getContext().isContextLost()){gravar();pausa=true;aviso('A tela apagou','O celular fechou o 3D. Seu jogo está salvo.','',()=>location.reload(),'Voltar ao jogo')}},3000)});tela.addEventListener('webglcontextrestored',()=>{clearTimeout(semTela);R.shadowMap.needsUpdate=true});
tela.addEventListener('pointerdown',e=>{ligaSom();if(pausa||pid!==null)return;pid=e.pointerId;try{tela.setPointerCapture(pid)}catch(x){}jx=e.clientX;jy=e.clientY;JY.style.left=jx+'px';JY.style.top=jy+'px';JY.firstChild.style.transform='';JY.style.opacity=1});
tela.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;let x=e.clientX-jx,y=e.clientY-jy;const d=Math.hypot(x,y),M=46;if(d>M){const k=(d-M)/d;jx+=x*k*.9;jy+=y*k*.9;JY.style.left=jx+'px';JY.style.top=jy+'px';x*=M/d;y*=M/d}joy.x=x/M;joy.z=y/M;JY.firstChild.style.transform='translate('+x+'px,'+y+'px)'});
for(const n of['pointerup','pointercancel','lostpointercapture'])tela.addEventListener(n,e=>{if(e.pointerId===pid)solta()});
const TEC={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]},press=new Set();
function tecl(){let x=0,z=0;for(const k of press){x+=TEC[k][0];z+=TEC[k][1]}if(pid===null){joy.x=x;joy.z=z}}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='escape'&&!$('gav').hidden)return fecha();if(TEC[k]&&!pausa){press.add(k);tecl();e.preventDefault()}});
addEventListener('keyup',e=>{if(press.delete(e.key.toLowerCase()))tecl()});addEventListener('blur',()=>{press.clear();solta()});
for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());
const ISOM='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>',iS=()=>{$('som').innerHTML=ISOM+(S.som?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>';$('som').setAttribute('aria-label',S.som?'Desligar som':'Ligar som')};
$('som').onclick=()=>{ligaSom();S.som=S.som?0:1;iS();gravar();toca('ok')};
$('eq').onclick=()=>{ligaSom();if(pronto&&$('ini').hidden)abre()};$('fec').onclick=fecha;$('gav').addEventListener('click',e=>{if(e.target===$('gav'))fecha()});
$('jog').onclick=()=>{ligaSom();reler();$('ini').hidden=true;pausa=false;$('hud').style.visibility='';const t0=S.t;fora(t0);marca()};
let saiu=0;document.addEventListener('visibilitychange',()=>{press.clear();solta();if(document.hidden){saiu=Date.now();gravar()}else if(saiu){ult=0;if($('ini').hidden){if(!$('gav').hidden)fecha();if(!reler())fora(saiu);else fora(S.t)}saiu=0}});addEventListener('pagehide',gravar);
/* ---------- laço ---------- */
let ult=0,acH=0,lento=0,qd=0;
function laco(t){requestAnimationFrame(laco);const dt0=ult?(t-ult)/1000:.016;ult=t;const dt=cl(dt0,0,.05);if(!pausa)passo(dt);enfeita(pausa&&$('ini').hidden?0:dt);acH-=dt;if(acH<=0){acH=.12;hud()}if((acM-=dt)<=0){acM=1;marca()}
 R.render(C,cam);if(!pausa&&dt0<.5){qd++;lento+=dt0;if(qd>=90){if(lento/qd>.038&&pr>1){pr=Math.max(1,pr-.35);tam()}qd=0;lento=0}}}
let acM=1;
function convite(){const v=S.vend||S.din>0;$('jog').disabled=false;$('jog').textContent=v?'Continuar':'Abrir a loja';$('dica').textContent=v?'Jogo guardado: loja '+S.loja+', '+R$(S.din):'Arraste o dedo para andar. Pegue os lanches, atenda a fila e faça a loja crescer.'}
async function comeca(ini){{const a=valida(ini&&ini.S),b0=ler(),b1=await prazo(copiaLe(),1500).catch(()=>null),b=b0&&b1?(b1.t>b0.t?b1:b0):b0||b1;S=a&&b?(b.t>a.t?b:a):a||b||novo();meuT=Math.max(S.t,b?b.t:0);if(!a&&!b)meuT=0;tBD=b?b.t:0}iS();$('hud').style.visibility='hidden';tam();
 try{const L=[['cozinha'],['rogue'],['mage'],['knight'],['barbarian']];let n=0;const an=()=>{$('jog').textContent='Carregando '+Math.round(++n/11*100)+'%'};
  const [gs,is]=await Promise.all([Promise.all(L.map(l=>glb('m/'+l[0]+'.glb').then(r=>(an(),r)))),Promise.all(L.map(l=>img('m/'+l[0]+'.png').then(r=>(an(),r)))),document.fonts&&Promise.race([Promise.all([document.fonts.load('800 40px "Baloo 2"')]),new Promise(o=>setTimeout(o,2500))]).catch(()=>{})]);
  const tk=srgb(new T.Texture(is[0]));tk.flipY=false;tk.needsUpdate=true;matK=new T.MeshLambertMaterial({map:tk});
  gs[0].scene.updateMatrixWorld(true);const ac=[];gs[0].scene.traverse(o=>{if(o.name.startsWith('P_'))ac.push(o)});for(const o of ac){o.position.set(0,0,0);if(!o.isMesh)o.rotation.set(0,0,0);o.traverse(m=>{if(m.isMesh)m.material=matK});PECA[o.name.slice(2)]=o}
  ['rogue','mage','knight','barbarian'].forEach((n,i)=>{BASE[n]=gs[i+1].scene;PX[n]=is[i+1]});for(const a of gs[1].animations)CLIP[a.name]=a;
 }catch(e){console.error(e);$('jog').disabled=false;$('jog').textContent='Tentar de novo';$('jog').onclick=()=>location.reload();return}
 matSom.map=texC(canv(64,64,g=>{const d=g.createRadialGradient(32,32,4,32,32,31);d.addColorStop(0,'rgba(40,20,10,1)');d.addColorStop(.55,'rgba(40,20,10,.75)');d.addColorStop(1,'rgba(40,20,10,0)');g.fillStyle=d;g.fillRect(0,0,64,64)}));
 MISTO=new T.Group();{const f=new T.Shape(),a=.4,q=.13;f.moveTo(-a+q,-a);f.lineTo(a-q,-a);f.quadraticCurveTo(a,-a,a,-a+q);f.lineTo(a,a-q);f.quadraticCurveTo(a,a,a-q,a);f.lineTo(-a+q,a);f.quadraticCurveTo(-a,a,-a,a-q);f.lineTo(-a,-a+q);f.quadraticCurveTo(-a,-a,-a+q,-a);const L=[],fa=(c1,c2,h,y,e,r)=>L.push([new T.ExtrudeGeometry(f,{depth:h,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:5}).rotateX(-Math.PI/2).scale(e,1,e).rotateY(r||0).translate(0,y,0),[c1,c2]]);fa('#e9b76a','#b9732f',.13,.03,1);fa('#ee8f8f','#d9696f',.05,.22,1.07,.12);fa('#ffcf3f','#f5b51e',.03,.31,1.1,-.1);fa('#edbd70','#b9732f',.13,.39,1);MISTO.add(new T.Mesh(junta(L),matV))}
 icones();BRAVO=simb('#e0304a',g=>{g.beginPath();g.moveTo(38,44);g.lineTo(54,52);g.moveTo(90,44);g.lineTo(74,52);g.stroke();g.beginPath();g.arc(64,98,20,3.6,5.8);g.stroke()});FELIZ=simb('#2fae66',g=>{g.beginPath();g.arc(46,52,7,0,7);g.arc(82,52,7,0,7);g.fill();g.beginPath();g.arc(64,64,26,.4,2.74);g.stroke()});
 seta=new T.Group();for(const [c,e] of[['#ffffff',.085],['#ff7a2f',0]]){const m=new T.MeshBasicMaterial({color:hx(c),side:e?T.BackSide:T.FrontSide,depthTest:false,transparent:true}),a=new T.Mesh(new T.ConeGeometry(.42+e*1.3,.62+e*2.6,24),m),b=new T.Mesh(new T.CylinderGeometry(.17+e,.17+e,.8+e*2,16),m);a.rotation.x=Math.PI;b.position.y=.68;a.renderOrder=b.renderOrder=e?8:9;seta.add(a,b)}seta.rotation.x=-.62;C.add(seta);
 monta();pronto=true;convite();requestAnimationFrame(laco);
 window.__J={get S(){return S},passo,joy,get J(){return J},get EST(){return EST},get BAL(){return BAL},get FILA(){return FILA},get PADS(){return PADS},get SEATS(){return SEATS},get GENTE(){return GENTE},get EQ(){return EQ},R,monta,preco,custo,MELH,set pausa(v){pausa=v},enfeita,hud,gravar,CAIXA,valida}}
const H=window.claude&&window.claude.hot;if(H&&H.snapshot)H.snapshot(()=>pronto?{S:Object.assign({},S,{t:Date.now()})}:{});if(H&&H.ready)H.ready(comeca);else comeca(H&&H.data);
}
