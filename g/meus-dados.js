/* 16/12/2026 (pedido do Arnold) — TEMPORÁRIO: "Meus dados".
   A gerente confere o aniversário e a data em que entrou na Indus e confirma ou corrige.
   Chega no SUPER VISÃO para o Arnold aprovar. Para tirar: apagar a linha meus-dados.js no index.html. */
(()=>{
const st=document.createElement('style');st.textContent="#md{margin-bottom:14px}\n#md .mdt{font-weight:800;font-size:19px;margin:0 0 2px}\n#md .mds{color:var(--mute);font-size:15px;margin:0 0 12px}\n#md .lin{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--line)}\n#md .lin .ic{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:#fff1e6;color:var(--ac);flex:none}\n#md .lin b{display:block;font-size:13px;color:var(--mute);font-weight:700;text-transform:uppercase;letter-spacing:.06em}\n#md .lin span.v{font-size:21px;font-weight:800;color:var(--ink)}\n#md .lin small{display:block;color:var(--acTx,#a84300);font-weight:700;font-size:14px}\n#md .bts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}\n#md .bt{min-height:52px;border-radius:14px;font-weight:800;font-size:16px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}\n#md .bt.ok{background:#1f9d55;border-color:#1f9d55;color:#fff}\n#md .bt.ac{background:var(--ac);border-color:var(--ac);color:#fff}\n#md .cor{margin-top:12px;padding-top:4px}\n#md .cor label{display:block;font-weight:700;margin:12px 0 6px}\n#md .cor .dm{display:grid;grid-template-columns:1fr 1.4fr;gap:8px}\n#md select,#md input{width:100%;min-height:50px;border-radius:12px;border:1.5px solid var(--line);background:#fff;font:600 17px system-ui;padding:0 10px;min-width:0;-webkit-appearance:none;appearance:none}\n#md .feito{margin-top:12px;padding:12px;border-radius:12px;background:#e8f6ee;color:#14532d;font-weight:700}\n#md .erro{color:var(--erro);font-weight:700;margin:8px 0 0}\n#md .oculto{display:none}\n#md select{background:#fff url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2714%27 height=%2714%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23ff7a12%27 stroke-width=%273%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E\") no-repeat right 12px center;padding-right:34px}\n";document.head.append(st);
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ico={bolo:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 21h16M5 21v-7h14v7M5 17c2 1 3-1 4.7 0S12 18 14 17s3 1 5 0M12 14V9M12 6v.01"/></svg>',cra:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M9 6V4h6v2M9 13h6M9 16h4"/></svg>'};
const anivTxt=md=>/^\d{2}-\d{2}$/.test(md||'')?md.slice(3)+' de '+MES[+md.slice(0,2)-1]:'Não temos';
const dataTxt=d=>/^\d{4}-\d{2}-\d{2}$/.test(d||'')?d.slice(8)+'/'+d.slice(5,7)+'/'+d.slice(0,4):'Não temos';
function casa(d){if(!/^\d{4}-\d{2}-\d{2}$/.test(d||''))return '';const h=new Date(),i=new Date(d+'T12:00:00');let a=h.getFullYear()-i.getFullYear(),m=h.getMonth()-i.getMonth();if(h.getDate()<i.getDate())m--;if(m<0){a--;m+=12}
 if(a<0)return '';if(a===0)return m<=1?'Menos de 2 meses de casa':m+' meses de casa';return a+(a===1?' ano':' anos')+(m?' e '+m+(m===1?' mês':' meses'):'')+' de casa'}
function desenhar(){let m=document.getElementById('md');const E=window.__eq;const L=E&&E.loja;let g=L&&(L.pessoas||[]).find(p=>p.gerente);
 /* loja teste: gerente de exemplo, para o Arnold ver e testar (o envio da loja teste não grava nada) */
 if(!g&&L&&(L.teste||/teste/i.test(String(L.id||'')+String(L.nome||''))))g={id:'teste-gerente',nome:'Gerente teste',aniversario:'08-07',inicio:'2020-12-09'};
 if(!g){if(m)m.remove();return}
 const ch='md-enviado-'+g.id;let feito='';try{const v=JSON.parse(localStorage.getItem(ch)||'null');if(v&&v.a===(g.aniversario||'')+'|'+(g.inicio||''))feito='1';else if(v&&v.n&&v.n===(g.aniversario||'')+'|'+(g.inicio||''))feito='1'}catch(e){}
 if(!m){m=document.createElement('section');m.id='md';m.className='card';const alvo=document.querySelector('.seg');if(!alvo)return;alvo.parentElement.insertBefore(m,alvo)}
 const falta=!/^\d{2}-\d{2}$/.test(g.aniversario||'')||!/^\d{4}-\d{2}-\d{2}$/.test(g.inicio||'');
 const dias=Array.from({length:31},(_,i)=>String(i+1).padStart(2,'0'));
 const [am,ad]=(g.aniversario||'-').split('-');
 m.innerHTML='<p class="mdt">Meus dados</p><p class="mds">'+esc(g.nome)+', confira seu aniversário e o dia em que você entrou na Indus.</p>'+
  '<div class="lin"><span class="ic">'+ico.bolo+'</span><div><b>Aniversário</b><span class="v">'+anivTxt(g.aniversario)+'</span></div></div>'+
  '<div class="lin"><span class="ic">'+ico.cra+'</span><div><b>Entrou na Indus</b><span class="v">'+dataTxt(g.inicio)+'</span>'+(casa(g.inicio)?'<small>'+casa(g.inicio)+'</small>':'')+'</div></div>'+
  (feito?'<p class="feito">Enviado. Obrigado! O supervisor vai conferir.</p>':
  '<div class="bts" id="mdBts"><button type="button" class="bt ok" id="mdOk"'+(falta?' hidden':'')+'>Está certo</button><button type="button" class="bt" id="mdCor"'+(falta?' style="grid-column:1/-1"':'')+'>'+(falta?'Preencher':'Corrigir')+'</button></div>'+
  '<div class="cor oculto" id="mdForm"><label for="mdDia">Dia e mês do seu aniversário</label><div class="dm"><select id="mdDia" aria-label="Dia"><option value="">Dia</option>'+dias.map(d=>'<option'+(d===ad?' selected':'')+'>'+d+'</option>').join('')+'</select>'+
  '<select id="mdMes" aria-label="Mês"><option value="">Mês</option>'+MES.map((n,i)=>{const v=String(i+1).padStart(2,'0');return '<option value="'+v+'"'+(v===am?' selected':'')+'>'+n+'</option>'}).join('')+'</select></div>'+
  '<label for="mdIni">Dia em que você entrou na Indus</label><input type="date" id="mdIni" value="'+esc(g.inicio||'')+'" max="'+new Date().toISOString().slice(0,10)+'">'+
  '<button class="enviar" type="button" id="mdEnv" style="margin-top:14px">Enviar correção</button><button class="bt" type="button" id="mdCan" style="width:100%;margin-top:8px">Cancelar</button></div><p class="erro oculto" id="mdErro"></p>');
 if(feito)return;
 const $m=id=>document.getElementById(id);
 $m('mdCor').onclick=()=>{$m('mdBts').classList.add('oculto');$m('mdForm').classList.remove('oculto')};
 $m('mdCan').onclick=()=>{$m('mdForm').classList.add('oculto');$m('mdBts').classList.remove('oculto');$m('mdErro').classList.add('oculto')};
 async function mandar(dados,btn){const t=btn.textContent;btn.disabled=true;$m('mdCor').disabled=true;$m('mdOk').disabled=true;btn.textContent='Enviando…';$m('mdErro').classList.add('oculto');
  try{await E.rpc('equipe_enviar',{p_cfg:E.CFG,p_codigo:E.codigo,p_tipo:'dados',p_dados:{pessoaId:g.id,pessoaNome:g.nome,antes:{aniversario:g.aniversario||'',inicio:g.inicio||''},...dados,lojaNome:L.nome,enviadoEm:new Date().toISOString()}});
   try{localStorage.setItem(ch,JSON.stringify({a:(g.aniversario||'')+'|'+(g.inicio||''),n:(dados.aniversario||'')+'|'+(dados.inicio||''),em:new Date().toISOString()}))}catch(e){}desenhar()}
  catch(e){$m('mdErro').textContent='Não enviou. Confira a internet e tente de novo.';$m('mdErro').classList.remove('oculto');btn.disabled=false;$m('mdCor').disabled=false;$m('mdOk').disabled=false;btn.textContent=t}}
 $m('mdOk').onclick=e=>{if(falta)return;mandar({confirmado:true,aniversario:g.aniversario||'',inicio:g.inicio||''},e.currentTarget)};
 $m('mdEnv').onclick=e=>{const d=$m('mdDia').value,mm=$m('mdMes').value,i=$m('mdIni').value;
  if(!d||!mm){$m('mdErro').textContent='Escolha o dia e o mês do aniversário.';$m('mdErro').classList.remove('oculto');return}
  if(!/^\d{4}-\d{2}-\d{2}$/.test(i)){$m('mdErro').textContent='Escolha o dia em que você entrou na Indus.';$m('mdErro').classList.remove('oculto');return}
  if(new Date(2024,+mm-1,+d).getMonth()!==+mm-1){$m('mdErro').textContent='Essa data não existe. Confira o dia e o mês.';$m('mdErro').classList.remove('oculto');return}
  const an=mm+'-'+d;mandar({confirmado:an===g.aniversario&&i===g.inicio,aniversario:an,inicio:i},e.currentTarget)}}
let ult='-';function ver(){const E=window.__eq,L=E&&E.loja,k=L?L.id+'|'+((L.pessoas||[]).find(p=>p.gerente)||{}).id:'';if(k!==ult){ult=k;try{desenhar()}catch(e){}}}
ver();setInterval(ver,800);
})();
