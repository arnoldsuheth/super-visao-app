// 08/12/2026 (pedido do Arnold): botão "Uniformes" na tela inicial do SUPER VISÃO, logo depois de "Painel dos gerentes".
// Abre a página do pedido de uniformes (u/), com as ações do supervisor (enviar explicação às gerentes,
// cobrar loja, enviar para a Sandra, fechar o pedido).
// A chave dessas ações vem do próprio SUPER VISÃO: quando o app busca os envios das gerentes, este script
// usa o mesmo acesso para pedir a chave do pedido de uniformes. O segredo não é gravado; só a chave do pedido.
(function () {
  var DB = 'https://mgqwzaizkllkqqqbbcna.supabase.co', KEY = 'sb_publishable_nBJrSlD-qcQg26UIhVCWkQ_d9_fZCPc';
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var pegou = false;
  function pegarChave(cfg, seg) {
    if (pegou || !cfg || !seg) return; pegou = true;
    fetch(DB + '/rest/v1/rpc/uni_chave', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_cfg: cfg, p_segredo: seg }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.curto) { ls('uni-ultimo', j.curto); ls('uni-adm:' + j.curto, j.adm); } })
      .catch(function () { pegou = false; });
  }
  var f0 = window.fetch;
  window.fetch = function (u, o) {
    try {
      if (String(u).indexOf('/rpc/equipe_pendentes') > -1 && o && o.body) { var b = JSON.parse(o.body); pegarChave(b.p_cfg, b.p_segredo); }
    } catch (e) {}
    return f0.apply(this, arguments);
  };

  var css = document.createElement('style');
  css.textContent = '.b1.at-ini.tem5{gap:2px}.b1.at-ini.tem5 .bo{width:60px;height:60px}' +
    '.b1.at-ini.tem5 .bo:before{-webkit-mask:radial-gradient(circle,transparent 29px,#000 30px);mask:radial-gradient(circle,transparent 29px,#000 30px)}' +
    '.b1.at-ini.tem5 b{font-size:11.5px}@media(min-width:700px){.b1.at-ini.tem5 .bo{width:70px;height:70px}.b1.at-ini.tem5 .bo:before{-webkit-mask:radial-gradient(circle,transparent 33px,#000 34px);mask:radial-gradient(circle,transparent 33px,#000 34px)}.b1.at-ini.tem5 b{font-size:12.5px}}';
  // 08/12/2026: com 6 botões (Resumo + Uniformes) ficam todos na mesma linha, um pouco menores para sobrar espaço (opção A escolhida)
  css.textContent += '.b1.at-ini.tem6{gap:0!important;padding-left:0;padding-right:0}.b1.at-ini.tem6>.at-btn{min-width:0}' +
    '.b1.at-ini.tem6 .bo{width:48px!important;height:48px!important}.b1.at-ini.tem6 .bo svg{width:21px;height:21px}' +
    '.b1.at-ini.tem6 .bo:before{inset:-3px;-webkit-mask:radial-gradient(circle,transparent 24px,#000 25px)!important;mask:radial-gradient(circle,transparent 24px,#000 25px)!important}' +
    '.b1.at-ini.tem6 b{font-size:10.5px!important;line-height:1.15}' +
    '@media(min-width:700px){.b1.at-ini.tem6 .bo{width:62px!important;height:62px!important}.b1.at-ini.tem6 .bo:before{-webkit-mask:radial-gradient(circle,transparent 31px,#000 32px)!important;mask:radial-gradient(circle,transparent 31px,#000 32px)!important}.b1.at-ini.tem6 b{font-size:12px!important}}';
  document.head.appendChild(css);

  var RESUMO = '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>';
  var CAMISA = '<path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3c-1 2-2.5 3-4 3S9 5 8 3z"/>';
  function abrir() {
    var k = ls('uni-ultimo');
    location.href = './u/' + (k ? '?k=' + k : '');
  }
  function por() {
    var sec = document.querySelector('section.at-ini');
    if (!sec || sec.querySelector('#sv-uni')) return;
    var btns = sec.querySelectorAll(':scope > .at-btn'); if (!btns.length) return;
    var ger = null; btns.forEach(function (b) { if (/Painel dos gerentes/.test(b.textContent)) ger = b; });
    if (!ger) return;
    var n = ger.cloneNode(true); n.id = 'sv-uni'; n.disabled = false; n.removeAttribute('disabled');
    var svg = n.querySelector('.bo svg'); if (svg) svg.innerHTML = CAMISA;
    var t = n.querySelector('b'); if (t) t.textContent = 'Uniformes';
    n.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); abrir(); });
    ger.after(n); sec.classList.add('tem5');
    // 08/12/2026: botão "Resumo" antes do Painel dos gerentes (abre o resumo do dia com envio pelo WhatsApp)
    var rs = ger.cloneNode(true); rs.id = 'sv-resumo'; rs.disabled = false; rs.removeAttribute('disabled');
    var sv2 = rs.querySelector('.bo svg'); if (sv2) sv2.innerHTML = RESUMO;
    var t2 = rs.querySelector('b'); if (t2) t2.textContent = 'Resumo';
    rs.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); location.href = './s/'; });
    ger.before(rs); sec.classList.add('tem6');
  }
  new MutationObserver(por).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') por(); else document.addEventListener('DOMContentLoaded', por);
})();
