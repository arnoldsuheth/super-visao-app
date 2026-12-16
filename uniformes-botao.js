// 08/12/2026: guardava a chave do pedido de uniformes e criava o botão "Uniformes" na tela inicial (botão retirado em 16/12/2026).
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

  // 16/12/2026 (Arnold): os botões Uniformes e Resumo saíram do SUPER VISÃO. Fica só a parte que guarda a chave do pedido;
  // o botão "Pedidos de uniforme" agora fica no painel da loja teste dele (g/).
})();
