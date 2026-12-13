// Botao SOLDADO do SUPER VISAO: abre o painel do Soldado (http://127.0.0.1:47822/painel), que roda so no PC do Arnold.
// Aparece so no computador (mouse e tela larga). No celular fica escondido, porque la o Soldado nao existe.
// 12/12/2026 (revisão profunda): sobe para cima do rodapé da barra lateral, sem cobrir a foto do perfil nem o "Sincronizado".
(function () {
  if (!matchMedia('(pointer:fine) and (min-width:1024px)').matches) return;
  var css = document.createElement('style');
  css.textContent =
    '#sv-soldado{position:fixed;left:22px;bottom:132px;z-index:9999;display:flex;align-items:center;gap:10px;padding:9px 18px 9px 10px;' +
    'border-radius:24px;border:1px solid rgba(90,200,240,.55);background:linear-gradient(180deg,rgba(40,110,150,.55),rgba(8,26,38,.75));' +
    'backdrop-filter:blur(10px);color:#d7f5ff;font:700 12px Consolas,monospace;letter-spacing:.12em;text-decoration:none;' +
    'box-shadow:0 0 18px rgba(90,200,240,.25);transition:.18s}' +
    '#sv-soldado:hover{box-shadow:0 0 28px rgba(90,200,240,.55);transform:translateY(-2px)}' +
    '#sv-soldado i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:700 14px Bahnschrift,sans-serif;font-style:normal;color:#06202c;' +
    'background:radial-gradient(circle at 38% 30%,#a6ecff,#1c6e92 55%,#0a2a3c);box-shadow:0 0 10px rgba(90,200,240,.8)}';
  document.head.appendChild(css);
  var a = document.createElement('a');
  a.id = 'sv-soldado'; a.href = 'http://127.0.0.1:47822/painel'; a.target = '_blank'; a.rel = 'noopener';
  a.title = 'Painel do Soldado (so funciona no PC com o Soldado ligado)';
  a.innerHTML = '<i>S</i>SOLDADO';
  (document.body ? Promise.resolve() : new Promise(function (r) { addEventListener('DOMContentLoaded', r); }))
    .then(function () { document.body.appendChild(a); });
})();
