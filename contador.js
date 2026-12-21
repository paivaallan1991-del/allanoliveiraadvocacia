/* Contador de visitas do site e da loja.
   Sem cookies e sem identificar ninguém: manda só a página, o público, a origem (ex.: google)
   e o tipo de aparelho. O servidor guarda apenas totais por dia. Se falhar, a página segue normal. */
(function () {
  'use strict';
  try {
    var DESTINO = 'https://pagamento.allanoliveiraadv.com.br/visita';
    var SITE = 'allanoliveiraadv.com.br', LOJA = 'loja.' + SITE;
    var host = location.hostname.replace(/^www\./, '');
    if (host !== SITE && host !== LOJA) return;
    var q = new URLSearchParams(location.search);

    function ler(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

    // Aparelho do escritório: ?contar=nao desliga a contagem neste navegador; ?contar=sim liga de novo.
    var opcao = q.get('contar');
    if (opcao === 'nao' || opcao === 'sim') {
      var ok = true;
      try { if (opcao === 'nao') localStorage.setItem('nao-contar', '1'); else localStorage.removeItem('nao-contar'); } catch (e) { ok = false; }
      var a = document.createElement('div');
      a.setAttribute('role', 'status');
      a.style.cssText = 'position:fixed;left:16px;right:16px;top:16px;z-index:99999;max-width:460px;margin:auto;padding:14px 18px;border-radius:12px;background:#19203a;color:#fff;font:500 14px/1.5 Poppins,Arial,sans-serif;border:1px solid #dead76';
      a.textContent = !ok ? 'Este navegador não permitiu guardar a escolha.'
        : opcao === 'nao' ? 'Pronto: as suas visitas neste navegador não entram mais no contador desta página.'
        : 'Pronto: as visitas deste navegador voltaram a ser contadas.';
      document.body.appendChild(a);
      setTimeout(function () { a.remove(); }, 7000);
      if (opcao === 'nao') return;
    }
    if (ler('nao-contar') === '1' || navigator.webdriver) return;

    var arquivo = location.pathname.split('/').pop().replace(/\.html$/, '') || 'inicio';
    var pagina = host === LOJA ? 'loja' : arquivo === 'index' ? 'inicio' : arquivo;
    if (document.title && /não encontrada/i.test(document.title)) pagina = '404';

    function perfil() {
      if (host === LOJA) {
        var f = (q.get('ferramenta') || '').toLowerCase(), p = (q.get('para') || '').toLowerCase();
        if (f === 'risco' || (!f && /^empresa/.test(p))) return 'e';
        if (/^(rescisao|direitos|combo)$/.test(f) || /^trabalhador/.test(p)) return 't';
        return 'n';
      }
      var v = ler('perfil');
      return v === 'e' || v === 't' ? v : 'n';
    }
    function mandar(evento, detalhe, publico) {
      try {
        fetch(DESTINO, {
          method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true,
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ evento: evento, pagina: pagina, perfil: publico || perfil(), detalhe: detalhe || '' })
        }).catch(function () {});
      } catch (e) {}
    }

    // De onde a pessoa veio: só o nome do site, nunca o endereço completo. Vazio = veio de uma página nossa.
    function origem() {
      var u = (q.get('utm_source') || '').toLowerCase().slice(0, 40);
      if (u) return u;
      if (!document.referrer) return 'direto';
      try {
        var h = new URL(document.referrer).hostname.replace(/^www\./, '');
        return h === SITE || h.slice(-SITE.length - 1) === '.' + SITE ? '' : h.slice(0, 80);
      } catch (e) { return 'direto'; }
    }
    function contar() {
      var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
      if (nav.type === 'reload' || nav.type === 'back_forward') return; // recarregar ou voltar não conta de novo
      mandar('pagina');
      var o = origem();
      if (o) mandar('visita', o);
    }
    if (document.prerendering) document.addEventListener('prerenderingchange', contar, { once: true });
    else contar();

    document.addEventListener('click', function (ev) {
      try {
        var alvo = ev.target && ev.target.closest ? ev.target : null;
        if (!alvo) return;
        var escolha = alvo.closest('#escolha button[data-v]');
        if (escolha) return mandar('escolha', '', escolha.dataset.v === 'e' ? 'e' : 't');
        var compra = alvo.closest('[data-buy]');
        if (compra && compra.getAttribute('href') !== '#planos') {
          var k = compra.dataset.buy;
          return mandar('comprar', k, /^risco/.test(k) ? 'e' : 't');
        }
        var link = alvo.closest('a[href]');
        if (!link) return;
        var m = link.href.match(/\/comprar\/([a-z0-9-]+)/);
        if (m) return mandar('comprar', m[1], link.closest('#gd-emp') ? 'e' : link.closest('#gd-trab') ? 't' : '');
        if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(link.href)) return mandar('whatsapp');
        if (/^mailto:/.test(link.href)) return mandar('email');
      } catch (e) {}
    }, true);
  } catch (e) {}
})();
