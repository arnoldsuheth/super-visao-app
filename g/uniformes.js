// 08/12/2026 (pedido do Arnold): aba "Uniformes" da página das gerentes.
// A gerente escreve o nome de cada pessoa, marca o cargo e o tamanho da camisa e envia.
// O envio vai direto para o pedido de uniformes do SUPER VISÃO (não passa pela aprovação).
// Se a loja enviar de novo, o envio novo substitui o anterior.
(function(){
const E=window.__eq;if(!E)return;const $=E.$,rpc=E.rpc,aviso=E.aviso,CFG=E.CFG;
const TAM=['PP','P','M','G','GG','XG'],CARGOS=['Vendedor(a)','Gerente','Caixa','Panfleteiro(a)','Freelancer'];
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=document.createElement('style');css.textContent=`
.seg{grid-template-columns:repeat(4,1fr)!important;gap:6px!important}.seg button{font-size:12.5px!important;padding:10px 3px!important;white-space:nowrap!important}
/* 12/12/2026: no celular as 4 abas ficam em 2 linhas de 2, ícone e nome lado a lado, todas com o nome em 1 linha */
@media(max-width:520px){.seg{grid-template-columns:1fr 1fr!important}.seg button{flex-direction:row!important;gap:7px!important;font-size:14.5px!important;min-height:48px;padding:10px 8px!important}}
.uni-topo{background:#fff6ec;border:1.5px solid #ffcf9e;color:#3a2a14;border-radius:14px;padding:11px 13px;margin-bottom:12px;font-size:14px;line-height:1.35}
.uni-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px}
.uni-hd b{font-size:12.5px;opacity:.6;letter-spacing:.08em}
.uni-ok{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:800;color:#1fa855}
.uni-x{border:0;background:none;color:inherit;opacity:.55;font:inherit;font-size:13px;font-weight:700;text-decoration:underline;cursor:pointer;padding:4px}
.uni-nome{width:100%;font:inherit;font-size:16px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.uni-l{font-size:11.5px;font-weight:800;letter-spacing:.08em;opacity:.6;margin:12px 0 6px;text-transform:uppercase}
/* 12/12/2026: cargo e camisa usam os mesmos botões cromados (.chips) do resto do painel, com 44 px */
.uni-c button{min-width:44px;min-height:44px}
.uni-mais{width:100%;border:2px dashed var(--ac);background:transparent;color:var(--ac);border-radius:14px;padding:14px;font:inherit;font-weight:800;font-size:16px;margin:0 0 12px;cursor:pointer}
.uni-info{text-align:center;font-size:13px;opacity:.7;margin:8px 0 0}`;
document.head.appendChild(css);

const ico='<svg class="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3c-1 2-2.5 3-4 3S9 5 8 3z"/></svg>';
const bt=document.createElement('button');bt.type='button';bt.id='tUni';bt.innerHTML=ico+' Uniformes';
$('tNovo').after(bt);
const f=document.createElement('form');f.id='fUni';f.className='oculto';f.autocomplete='off';
$('fNovo').before(f);

let lista=[],ped=null;
const vazia=()=>({nome:'',cargo:'',tamanho:''});
const dm=d=>d?d.slice(8,10)+'/'+d.slice(5,7):'';
const SEM=['dom','seg','ter','qua','qui','sex','sáb'];
const prazoTx=d=>d?SEM[new Date(d+'T12:00:00Z').getUTCDay()]+' '+dm(d):'';

function desenhar(){
 if(!ped){f.innerHTML='<div class="card"><p style="margin:0">Nenhum pedido de uniforme aberto agora. Quando o supervisor abrir, ele aparece aqui.</p></div>';return}
 const prontos=lista.filter(p=>p.nome.trim().length>1&&p.tamanho).length;
 f.innerHTML=`<div class="uni-topo"><b>Pedido de uniforme · ${esc(ped.titulo)}${ped.prazo?' · prazo '+prazoTx(ped.prazo):''}</b><br>${ped.aberto?'Escreva o nome, marque o cargo e o tamanho da camisa. Toque em + para adicionar mais pessoas.':'Este pedido já foi fechado pelo supervisor.'}</div>`+
 lista.map((p,i)=>`<div class="card" data-i="${i}"><div class="uni-hd"><b>PESSOA ${i+1}</b>${p.nome.trim().length>1&&p.tamanho?'<span class="uni-ok">✓ pronto</span>':''}${lista.length>1&&ped.aberto?'<button type="button" class="uni-x" data-tira="'+i+'">Tirar</button>':''}</div>
 <input class="uni-nome" data-nome="${i}" maxlength="60" placeholder="Nome" autocapitalize="words" value="${esc(p.nome)}"${ped.aberto?'':' disabled'}>
 <div class="uni-l">Cargo</div><div class="uni-c chips">${CARGOS.map(c=>`<button type="button" data-cargo="${i}" data-v="${c}" class="${p.cargo===c?'on':''}">${c}</button>`).join('')}</div>
 <div class="uni-l">Camisa</div><div class="uni-c chips">${TAM.map(t=>`<button type="button" data-tam="${i}" data-v="${t}" class="${p.tamanho===t?'on':''}">${t}</button>`).join('')}</div></div>`).join('')+
 (ped.aberto?`<button type="button" class="uni-mais" id="uniMais">+ Adicionar pessoa</button><button class="enviar" type="submit">Enviar tamanhos (${prontos} ${prontos===1?'pessoa':'pessoas'})</button>`:'')+
 (ped.atualizado?`<p class="uni-info">Último envio desta loja: ${dm(ped.atualizado.slice(0,10))} às ${new Date(ped.atualizado).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}. Se enviar de novo, substitui o anterior.</p>`:'');
}
f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!ped||!ped.aberto)return;
 if(b.dataset.cargo!=null){const p=lista[+b.dataset.cargo];p.cargo=p.cargo===b.dataset.v?'':b.dataset.v;desenhar()}
 else if(b.dataset.tam!=null){lista[+b.dataset.tam].tamanho=b.dataset.v;desenhar()}
 else if(b.dataset.tira!=null){lista.splice(+b.dataset.tira,1);desenhar()}
 else if(b.id==='uniMais'){lista.push(vazia());desenhar();const ns=f.querySelectorAll('.uni-nome');ns[ns.length-1].focus()}});
f.addEventListener('input',e=>{const i=e.target.dataset.nome;if(i==null)return;lista[+i].nome=e.target.value;
 const card=e.target.closest('.card'),p=lista[+i],ok=p.nome.trim().length>1&&p.tamanho,tem=card.querySelector('.uni-ok');
 if(ok&&!tem)card.querySelector('.uni-hd b').insertAdjacentHTML('afterend','<span class="uni-ok">✓ pronto</span>');if(!ok&&tem)tem.remove();
 const n=lista.filter(p=>p.nome.trim().length>1&&p.tamanho).length,s=f.querySelector('.enviar');if(s)s.textContent='Enviar tamanhos ('+n+' '+(n===1?'pessoa':'pessoas')+')'});
f.addEventListener('submit',async e=>{e.preventDefault();
 const usar=lista.filter(p=>p.nome.trim()||p.tamanho);
 if(!usar.length){aviso('Escreva o nome e marque o tamanho de pelo menos 1 pessoa.');return}
 const falta=usar.find(p=>p.nome.trim().length<2||!p.tamanho);
 if(falta){aviso(falta.nome.trim().length<2?'Falta escrever um nome.':'Falta o tamanho de '+falta.nome.trim()+'.');return}
 const s=f.querySelector('.enviar');s.disabled=true;s.textContent='Enviando…';
 try{const r=await rpc('uni_enviar',{p_cfg:CFG,p_codigo:E.codigo,p_pessoas:usar.map(p=>({nome:p.nome.trim(),cargo:p.cargo,tamanho:p.tamanho}))});
  ped.atualizado=new Date().toISOString();lista=usar;desenhar();aviso('Tamanhos enviados: '+r.qtd+(r.qtd===1?' pessoa':' pessoas')+'. Obrigado!',true)}
 catch(err){aviso(String(err.message||'Não deu certo. Tente de novo.'));s.disabled=false;desenhar()}});

async function carregar(){f.innerHTML='<div class="card"><p style="margin:0">Carregando…</p></div>';
 try{ped=await rpc('uni_loja',{p_cfg:CFG,p_codigo:E.codigo});lista=ped&&ped.pessoas&&ped.pessoas.length?ped.pessoas.map(p=>({nome:p.nome,cargo:p.cargo||'',tamanho:p.tamanho})):[vazia()];desenhar()}
 catch(e){f.innerHTML='<div class="card"><p style="margin:0">Sem conexão agora. Toque em Uniformes de novo.</p></div>'}}
bt.onclick=()=>{['tNovo','tOc','tAt','tDes'].forEach(x=>$(x)&&$(x).classList.remove('on'));bt.classList.add('on');$('fNovo').classList.add('oculto');$('fOc').classList.add('oculto');f.classList.remove('oculto');$('msg').className='msg oculto';carregar()};
['tNovo','tOc','tAt','tDes'].forEach(x=>$(x)&&$(x).addEventListener('click',()=>{bt.classList.remove('on');f.classList.add('oculto')}));
if(/uniformes=1/.test(location.search)){const t=setInterval(()=>{if(E.loja){clearInterval(t);bt.click();bt.scrollIntoView({block:'start',behavior:'smooth'})}},300);setTimeout(()=>clearInterval(t),15000)}
})();
