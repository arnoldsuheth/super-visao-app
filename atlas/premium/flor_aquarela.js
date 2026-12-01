/* Flor aquarela da Manu (30/11): 5 pétalas do dia + pétalas novas a cada toque até virar girassol.
   Arrastar só inclina (sem girar 360 e sem catavento). O miolo acompanha a inclinação. */
function florAquarela(cv,opt){const cx=cv.getContext('2d'),GA=Math.PI*(3-Math.sqrt(5)),P0=opt.P,chave=opt.chave;let W,H,D,vivo=true;
 const polen=[];
 const st={rx:-.45,ry:0,arr:false,x0:0,y0:0,mov:0,tx:-.45,ty:0,pet:[],t0:performance.now()};
 const hoje=new Date().toISOString().slice(0,10);let toques=0;try{const v=JSON.parse(localStorage.getItem(chave)||'{}');if(v.d===hoje)toques=v.n||0}catch(e){}
 function base(){st.pet=P0.map(([n,f],i)=>({a:-Math.PI/2+i*Math.PI*2/5,L:1,w:.54,c:i,lab:n,val:f,t0:0,lay:0,br:false}))}
 function nasce(k,anim){const a=-Math.PI/2+k*GA,lay=1+Math.floor(k/10);st.pet.push({a,L:.62-Math.min(.2,lay*.035),w:.27,c:k,lab:null,t0:anim?performance.now():0,lay,br:k%3===1})}
 base();for(let k=0;k<toques;k++)nasce(k,false);
 function tam(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D}
 tam();addEventListener('resize',tam);
 cv.addEventListener('pointerdown',e=>{st.arr=true;st.x0=e.clientX;st.y0=e.clientY;st.mov=0;cv.setPointerCapture(e.pointerId);e.stopPropagation()});
 cv.addEventListener('pointermove',e=>{if(!st.arr)return;const dx=e.clientX-st.x0,dy=e.clientY-st.y0;st.x0=e.clientX;st.y0=e.clientY;st.mov+=Math.abs(dx)+Math.abs(dy);
  st.ty=Math.max(-.6,Math.min(.6,st.ty+dx*.006));st.tx=Math.max(-1,Math.min(.1,st.tx+dy*.006));e.stopPropagation()});
 const solta=e=>{if(!st.arr)return;st.arr=false;if(st.mov<8){const r=cv.getBoundingClientRect(),px=(e&&e.clientX!=null?e.clientX:r.left+r.width/2)-r.left,py=(e&&e.clientY!=null?e.clientY:r.top+r.height/2)-r.top;for(let k=0;k<26;k++){const a=Math.random()*6.28,v=.4+Math.random()*1.6;polen.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.4,v:1,r:1+Math.random()*2.2,c:k%3?'159,210,247':'230,236,244'})}}
  if(st.mov<8&&toques<45){nasce(toques,true);toques++;try{localStorage.setItem(chave,JSON.stringify({d:hoje,n:toques}))}catch(er){}if(opt.aoTocar)opt.aoTocar(toques)}if(e)e.stopPropagation()};
 cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);
 ['touchstart','touchmove'].forEach(ev=>cv.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 function proj(x,y,z,S,c0,c1){let c=Math.cos(st.ry),s=Math.sin(st.ry);let X=x*c+z*s,Z=-x*s+z*c;c=Math.cos(st.rx);s=Math.sin(st.rx);let Y=y*c-Z*s;Z=y*s+Z*c;const p=3.2/(3.2+Z);return [c0+X*S*p,c1+Y*S*p,Z]}
 function petala(p,now,S,c0,c1){const g=p.t0?Math.min(1,(now-p.t0)/650):1,e=g<1?1-Math.pow(1-g,3)*(1-.4*Math.sin(g*8)):1;
  const ab=p.lab?Math.min(1,Math.max(0,(now-st.t0-250-p.c*160)/1300)):1,eb=1-Math.pow(1-ab,3),L=p.L*e*(.45+.55*eb),w=p.w*e*(.55+.45*eb),cup=(.35+p.lay*.12)*(1+2.6*(1-eb));
  const pt=(u,s)=>{const r=.16+u*L,ww=Math.sin(Math.PI*Math.pow(u,.8))*w*(1-u*.2)*s,z=-Math.sin(u*Math.PI*.8)*cup*L*.5-p.lay*.04,ca=Math.cos(p.a),sa=Math.sin(p.a);return proj(ca*r-sa*ww,sa*r+ca*ww,z,S,c0,c1)};
  const esq=[],dir=[],meio=[];for(let k=0;k<=20;k++){const u=k/20;esq.push(pt(u,1));dir.push(pt(u,-1));meio.push(pt(u,0))}return {esq,dir,meio,z:meio[10][2],p,g}}
 function q(now){if(!vivo||!cv.isConnected)return;const s=(now-st.t0)/1000;
  if(!st.arr){st.tx+=(-.45-st.tx)*.025;st.ty+=(0-st.ty)*.025}
  st.rx+=(st.tx+Math.sin(s*.7)*.03-st.rx)*.12;st.ry+=(st.ty+Math.sin(s*.5)*.05-st.ry)*.12;
  cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,W,H);
  const S=Math.min(W,H)*.37,c0=W/2,c1=H/2;
  const P=st.pet.map(p=>petala(p,now,S,c0,c1)).sort((a,b)=>b.z-a.z);
  P.forEach(o=>{const t=o.p.lab?o.p.val:Math.min(1,(o.p.c+1)/30),br=o.p.br;
   for(let r=0;r<3;r++){cx.beginPath();o.esq.forEach((v,i)=>i?cx.lineTo(v[0]+r*.8,v[1]-r*.8):cx.moveTo(v[0]+r*.8,v[1]-r*.8));for(let i=o.dir.length-1;i>=0;i--)cx.lineTo(o.dir[i][0]-r*.8,o.dir[i][1]+r*.8);cx.closePath();
    cx.fillStyle=br?`rgba(255,255,255,${.5+r*.08})`:`rgba(${Math.round(150-t*85)},${Math.round(195-t*55)},${245-r*6},${.42+t*.18})`;cx.fill()}
   const gr=cx.createLinearGradient(o.meio[2][0],o.meio[2][1],o.meio[18][0],o.meio[18][1]);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(.5,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(255,255,255,.35)');
   cx.beginPath();o.esq.forEach((v,i)=>i?cx.lineTo(v[0],v[1]):cx.moveTo(v[0],v[1]));for(let i=o.dir.length-1;i>=0;i--)cx.lineTo(o.dir[i][0],o.dir[i][1]);cx.closePath();cx.fillStyle=gr;cx.fill();
   cx.strokeStyle=br?'rgba(167,178,191,.55)':'rgba(90,130,210,.38)';cx.lineWidth=1;cx.stroke();
   cx.beginPath();o.meio.slice(3,17).forEach((v,i)=>i?cx.lineTo(v[0],v[1]):cx.moveTo(v[0],v[1]));cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1.2;cx.stroke();
   if(o.p.lab&&o.p.val>=1){[[.42,.25],[.62,-.3],[.78,.15]].forEach(([u,sd],k)=>{const a=o.meio[Math.round(u*20)],b=o.esq[Math.round(u*20)],x=a[0]+(b[0]-a[0])*sd,y=a[1]+(b[1]-a[1])*sd,tw=.55+.45*Math.sin(s*3+k*2+o.p.c);cx.beginPath();cx.arc(x,y,2.6,0,7);cx.fillStyle=`rgba(255,255,255,${.75*tw+.2})`;cx.fill();cx.beginPath();cx.arc(x-.8,y-.9,.9,0,7);cx.fillStyle='#fff';cx.fill();cx.strokeStyle=`rgba(79,143,224,${.35*tw})`;cx.lineWidth=.8;cx.beginPath();cx.arc(x,y,2.6,0,7);cx.stroke()})}
});
  P.forEach(o=>{
   if(o.p.lab&&o.g>=1){const v=o.meio[12];cx.textAlign='center';cx.font='800 13px Inter,system-ui,sans-serif';cx.fillStyle='#123766';cx.shadowColor='rgba(255,255,255,.9)';cx.shadowBlur=6;cx.fillText(o.p.lab,v[0],v[1]);cx.font='700 11px Inter,system-ui,sans-serif';cx.fillStyle='#2f6fc4';cx.fillText(Math.round(o.p.val*100)+'%',v[0],v[1]+13);cx.shadowBlur=0}});
  // miolo acompanha a inclinação (anel projetado + sementes em espiral)
  const n=st.pet.length-5,cr=.17,ring=[];for(let k=0;k<=40;k++){const a=k/40*Math.PI*2;ring.push(proj(Math.cos(a)*cr,Math.sin(a)*cr,-.02,S,c0,c1))}
  cx.beginPath();ring.forEach((v,i)=>i?cx.lineTo(v[0],v[1]):cx.moveTo(v[0],v[1]));cx.closePath();const cc=proj(0,0,-.02,S,c0,c1),gm=cx.createRadialGradient(cc[0]-S*.04,cc[1]-S*.05,0,cc[0],cc[1],S*cr*1.1);gm.addColorStop(0,'#ffffff');gm.addColorStop(1,'#cfdbe8');cx.fillStyle=gm;cx.fill();cx.strokeStyle='#a7b2bf';cx.lineWidth=2;cx.stroke();
  const ns=Math.min(170,n*5);for(let k=0;k<ns;k++){const rr=cr*.9*Math.sqrt((k+.5)/170),aa=k*GA,v=proj(Math.cos(aa)*rr,Math.sin(aa)*rr,-.03,S,c0,c1);cx.beginPath();cx.arc(v[0],v[1],1.7,0,7);cx.fillStyle=k%4?'#3b6fb6':'#7fb0e8';cx.fill()}
  for(let i=polen.length-1;i>=0;i--){const p=polen[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.02;p.vx*=.98;p.v-=.012;if(p.v<=0){polen.splice(i,1);continue}const g2=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3);g2.addColorStop(0,`rgba(${p.c},${p.v})`);g2.addColorStop(1,`rgba(${p.c},0)`);cx.fillStyle=g2;cx.beginPath();cx.arc(p.x,p.y,p.r*3,0,7);cx.fill()}
  requestAnimationFrame(q)}
 requestAnimationFrame(q);return {parar(){vivo=false},zera(){toques=0;base();try{localStorage.removeItem(chave)}catch(e){}}}}
