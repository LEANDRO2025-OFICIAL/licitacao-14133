/* CicloGov Documentos: uma folha de pedido que se desdobra em sanfona, vira a fita dos documentos e fecha em anel.
   As folhas são articuladas de verdade: cada uma começa na dobra em que a anterior termina. */
(function () {
  'use strict';
  var N = 11, W = 2.2, objetos = [], guarda = { e: null }, i;
  function suave(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  // Valor por fala, com passagem suave entre uma e outra.
  function via(v, e) { var a = Math.min(2, Math.floor(e)), m = suave((e - a - .12) / .76); return v[a] + (v[a + 1] - v[a]) * m; }

  function fita(t, e) {
    if (guarda.e === e && guarda.t === t) return guarda;
    var zig = via([0, .62, .34, 0], e), curva = via([0, .02, -.085, Math.PI * 2 / N], e), giro = via([-.3, .5, .42, -.6], e) + Math.sin(t * .4) * .05 + (e > 2 ? (t - 8) * .05 * suave(e - 2) : 0);
    var x = 0, z = 0, f = [], cx = 0, cz = 0, k;
    for (k = 0; k < N; k++) {
      var abre = suave((e - .1 - k * .04) / .46), h = giro + curva * k * abre + (k % 2 ? Math.PI + (zig - Math.PI) * abre : -zig * abre);
      var dx = Math.cos(h) * W, dz = -Math.sin(h) * W;
      if (k) { x -= Math.sin(giro) * .035 * (1 - abre); z -= Math.cos(giro) * .035 * (1 - abre); }
      f.push({ x: x + dx / 2, z: z + dz / 2, h: h }); x += dx; z += dz;
    }
    var ancora = via([0, 2.2, 1.55, 0], e), q = Math.floor(ancora), r = ancora - q, anel = suave(e - 2);
    f.forEach(function (p) { cx += p.x / N; cz += p.z / N; });
    var ax = (f[q].x + (f[Math.min(N - 1, q + 1)].x - f[q].x) * r), az = (f[q].z + (f[Math.min(N - 1, q + 1)].z - f[q].z) * r);
    ax += (cx - ax) * anel; az += (cz - az) * anel;
    f.forEach(function (p) { p.x -= ax; p.z -= az; });
    guarda = { e: e, t: t, f: f };
    return guarda;
  }
  function quatro(p) { return [p, p, p, p]; }

  for (i = 0; i < N; i++) (function (k) {
    objetos.push({ tipo: 'folha', folha: k, atraso: 0, salto: 0, poses: quatro(function (t, e) { var p = fita(t, e).f[k]; return { p: [p.x, Math.sin(t * .5) * .04, p.z], r: [0, p.h, 0] }; }) });
  })(i);

  // O dado que percorre a fita: marcadores que correm rentes ao papel, de documento em documento.
  for (i = 0; i < 9; i++) (function (k) {
    objetos.push({ tipo: 'bloco', tam: [.62, .17, .05], raio: .08, cor: k % 3 ? '#1f7f70' : '#7fe3cb', atraso: 0, salto: 0, poses: quatro(function (t, e) {
      var f = fita(t, e).f, s = ((k / 9 * (N - 1)) + t * .32) % (N - 1), a = Math.floor(s), m = Math.max(0, Math.min(1, (s - a - .3) / .4)), p = f[a], q = f[a + 1];
      var y = [-.62, .1, -1.12][k % 3], lado = .07, h = p.h + (q.h - p.h) * m;
      var some = suave((e - .85) / .3) * Math.min(1, s * 3, (N - 1 - s) * 3);
      return { p: [p.x + (q.x - p.x) * m + Math.sin(h) * lado, y, p.z + (q.z - p.z) * m + Math.cos(h) * lado + Math.sin(m * Math.PI) * .3], r: [0, h, 0], e: Math.max(.001, some) };
    }) });
  })(i);

  function doc(titulo, sub, tipo, extra) { return Object.assign({ titulo: titulo, sub: sub, tipo: tipo, cor: '#114fae' }, extra); }
  window.LSTema = {
    entradas: '.secao h2, .secao .lead, .trava, .limites li, .fatos > div, .citacoes li',
    fundo: '#08162b', brilho: '#1d4a8c', nevoa: [15, 40], poses: 4, deriva: [0, 0, 0, 0], raio: 10, recuo: 1.3, objetos: objetos,
    camera: [
      { o: [0, .25, 5.1], a: [0, 0, 0], lado: .62 }, { o: [-3.4, 2.1, 9.8], a: [-.2, -.1, 0], lado: .72 },
      { o: [-2, 1.1, 9.4], a: [.1, -.1, 0], lado: .72 }, { o: [0, 3.5, 10.8], a: [0, -.1, 0], lado: .64 }
    ],
    folhas: [
      doc('Preciso de material\nde limpeza para as\n12 escolas da rede.\nEntrega todo mês,\nem cada escola.', 'Pedido de exemplo, fictício', 'texto', { cor: '#00695d' }),
      doc('Formalização\nda demanda', 'DFD', 'texto', { marca: '#ddf1ec' }), doc('Estudo técnico\npreliminar', 'ETP', 'texto', { marca: '#ddf1ec' }),
      doc('Plano da pesquisa\nde preços', 'Fontes e método', 'grafico', { acento: '#00695d' }), doc('Mapa\nde riscos', 'Causa e resposta', 'tabela'),
      doc('Termo de\nreferência', 'TR', 'tabela', { selo: 'MINUTA' }), doc('Edital', 'Com o TR no Anexo I', 'texto', { marca: '#ddf1ec', cor: '#00695d' }),
      doc('Modelo de\nproposta', 'Anexo do edital', 'tabela', { cor: '#00695d' }), doc('Modelos de\ndeclarações', 'Anexo do edital', 'lista', { cor: '#00695d' }),
      doc('Ata de registro\nde preços', 'Quando for o caso', 'tabela', { cor: '#00695d' }), doc('Minuta\nde contrato', 'Anexo do edital', 'texto', { selo: 'MINUTA', cor: '#00695d' })
    ]
  };
})();
