(function () {
  'use strict';
  var raiz = document.documentElement;
  raiz.classList.add('js');

  var topo = document.getElementById('topo');
  if (topo) {
    addEventListener('scroll', function () { topo.classList.toggle('rolou', scrollY > 8); }, { passive: true });
  }

  // Copiar comandos
  function copiar(texto) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(texto);
    }
    return new Promise(function (ok, falha) {
      var t = document.createElement('textarea');
      t.value = texto;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      var feito = false;
      try { feito = document.execCommand('copy'); } catch (e) { feito = false; }
      document.body.removeChild(t);
      if (feito) { ok(); } else { falha(new Error('copy')); }
    });
  }
  var vivo = document.getElementById('vivo');
  document.querySelectorAll('.copiar').forEach(function (botao) {
    var original = botao.textContent;
    var en = botao.lang === 'en';
    botao.addEventListener('click', function () {
      var alvo = document.getElementById(botao.getAttribute('data-alvo'));
      if (!alvo) { return; }
      var texto = alvo.getAttribute('data-copia') || alvo.textContent;
      copiar(texto).then(function () {
        botao.textContent = en ? 'Copied' : 'Copiado';
        if (vivo) { vivo.textContent = en ? 'Command copied.' : 'Comando copiado.'; }
      }, function () {
        botao.textContent = en ? 'Select and copy' : 'Selecione e copie';
      }).then(function () {
        setTimeout(function () { botao.textContent = original; if (vivo) { vivo.textContent = ''; } }, 2000);
      });
    });
  });

  // Revelar ao rolar
  var alvos = document.querySelectorAll('.rev');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    alvos.forEach(function (el) { el.classList.add('ver'); });
    return;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ver'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  alvos.forEach(function (el) { io.observe(el); });
})();
