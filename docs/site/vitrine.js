/*
 * licitacao-14133: movimento da página de apresentação.
 * Depende de GSAP e ScrollTrigger (site/vendor). Sem JS, ou com prefers-reduced-motion,
 * a página é estática e completa: estados iniciais ocultos só existem sob html.mov.
 */
(function () {
  'use strict';

  const d = document;
  const h = d.documentElement;

  function $(sel, ctx) { return (ctx || d).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }

  /* ---------- Cabeçalho e seção atual (não é animação, vale sempre) ---------- */
  function iniciarBarra() {
    var links = $$('#topo nav a.lk[href^="#"]');
    var secoes = [];
    $$('main > section[id]').forEach(function (el) {
      var link = links.filter(function (a) { return a.getAttribute('href') === '#' + el.id; })[0];
      if (link) secoes.push({ el: el, link: link });
    });
    var agendado = false;
    function atualizar() {
      agendado = false;
      var linha = window.innerHeight * 0.35;
      var atual = null;
      secoes.forEach(function (s) {
        var r = s.el.getBoundingClientRect();
        if (r.top <= linha && r.bottom > linha) atual = s.link;
      });
      links.forEach(function (a) {
        if (a === atual) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
    function pedir() { if (!agendado) { agendado = true; window.requestAnimationFrame(atualizar); } }
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    atualizar();
  }

  /* ---------- Copiar comandos (vale sempre) ---------- */
  function iniciarCopia() {
    function copiar(texto) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(texto);
      }
      return new Promise(function (ok, falha) {
        var t = document.createElement('textarea');
        t.value = texto;
        t.setAttribute('readonly', '');
        t.className = 'oculto-copia';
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
  }

  // As folhas se alinham em sequência. O carimbo continua legível no leque estático.
  function empilhar(fixo) {
    const pilha = $('.pilha');
    const [demanda, referencia, minuta] = $$('.via', pilha);
    gsap.timeline({
      defaults: { duration: .55, ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: fixo ? $('.docs') : pilha,
        start: fixo ? 'top 25%' : 'top 85%',
        end: fixo ? '75% 65%' : 'center 42%',
        scrub: .3
      }
    })
      .to(demanda, { attr: { transform: 'translate(22 -14) rotate(3 294 259)' } }, 0)
      .to(referencia, { attr: { transform: 'translate(11 -7) rotate(1.5 294 259)' } }, .16)
      .to(minuta, { attr: { transform: 'translate(0 0) rotate(0 294 259)' } }, .32)
      .to($('.carimbo', pilha), {
        attr: { transform: 'translate(294 378) scale(1.18) translate(-294 -378)' },
        duration: .14, ease: 'power1.out', repeat: 1, yoyo: true
      }, .78);
  }

  // As animações só mudam classes e atributos SVG, sem estilos inline.
  function iniciarMovimento() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const midia = gsap.matchMedia();
    let primeiraVisita = true;

    midia.add('(prefers-reduced-motion: no-preference)', function () {
      h.classList.add('mov');
      const fluxo = $('.fluxo');
      const [dfd, tr, etp] = $$('.via', fluxo);
      const pulso = $('.pulso', fluxo);

      // Na chegada, as três vias se abrem em leque. A rolagem atua nos grupos
      // externos para permitir avançar ou voltar ainda durante a abertura.
      if (primeiraVisita && window.scrollY === 0 && !location.hash) {
        primeiraVisita = false;
        gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.05 } })
          .from($('.editor', fluxo), { attr: { x: 54, y: 84 } }, 0)
          .from(dfd, { attr: { x: 254, y: 144, transform: 'rotate(-4 487 302)' } }, .12)
          .from(tr, { attr: { x: 251, y: 148, transform: 'rotate(-4 466 329)' } }, .22)
          .from(etp, { attr: { transform: 'translate(-66 -8)' } }, .32);
      }

      // O pulso sai do JSON, atravessa as trilhas e chega às folhas.
      gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: {
          trigger: fluxo,
          start: 'clamp(top 32%)',
          end: '60% top',
          scrub: .32
        }
      })
        .fromTo(pulso, { attr: { 'stroke-dashoffset': 10 } },
          { attr: { 'stroke-dashoffset': -385 }, ease: 'none', duration: 1 }, 0)
        .to($('.origem', fluxo), { attr: { transform: 'rotate(0 230 215)' }, duration: .58 }, 0)
        .to($('.vias', fluxo), { attr: { transform: 'translate(-16 14)' }, duration: .65 }, .16)
        .to($('.folha', fluxo), {
          attr: { transform: 'translate(-76 0) rotate(-6 441 355)' },
          duration: .62
        }, .38);

      gsap.fromTo($('.gravura-retrato g'),
        { attr: { transform: 'translate(0 -24) rotate(-6)' } },
        { attr: { transform: 'translate(0 24) rotate(6)' }, ease: 'none',
          scrollTrigger: { trigger: '#fundador', start: 'top bottom', end: 'bottom top', scrub: true }
        });

      const trechos = $$('.tres > div, .docs li, .niveis > div, .fundador-numero, .fundador-trajetoria > div');
      trechos.forEach(el => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 96%',
          once: true,
          onEnter: () => el.classList.add('revelado')
        });
      });

      return () => {
        h.classList.remove('mov');
        trechos.forEach(el => el.classList.remove('revelado'));
      };
    });

    midia.add({
      movimento: '(prefers-reduced-motion: no-preference)',
      fixo: '(min-width: 761px) and (min-height: 701px)'
    }, ({ conditions }) => {
      if (conditions.movimento) empilhar(conditions.fixo);
    });
    // Quando há duas colunas, seguir o mesmo valor da entrada até a saída.
    midia.add('(min-width: 991px) and (prefers-reduced-motion: no-preference)', function () {
      $$('.entrada:last-child [data-campo]').forEach(function (destino, indice) {
        const origem = $(`#json-exemplo [data-campo="${destino.dataset.campo}"]`);
        ScrollTrigger.create({
          trigger: $('#amostra-grade'),
          start: 'top ' + (66 - indice * 6) + '%',
          end: 'bottom top',
          toggleClass: { targets: [origem, destino], className: 'marcado' }
        });
      });
      return () => $$('.marcado').forEach(el => el.classList.remove('marcado'));
    });
    d.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  iniciarBarra();
  iniciarCopia();
  iniciarMovimento();
})();
