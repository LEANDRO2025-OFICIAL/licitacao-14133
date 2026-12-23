/* licitacao-14133: um arquivo de dados alimenta nove documentos, que depois se separam por esfera. */
(function () {
  'use strict';
  var T = ['Formalização\nda demanda', 'Estudo técnico\npreliminar', 'Termo de\nreferência', 'Edital', 'Minuta de\ncontrato', 'Minuta\nde ata', 'Sugestão\nde parecer', 'Resposta à\nimpugnação', 'Análise\nde recurso'];
  var objetos = [], i, k;
  for (i = 0; i < 9; i++) for (k = 0; k < 4; k++) {
    var a = (i - 4) * .19, col = i % 3, prof = Math.floor(i / 3);
    objetos.push({
      tipo: k === 0 ? 'prancheta' : 'folha', cor: ['#1d4a78', '#a7782f', '#2f6a86'][col], folha: i, curva: .06, atraso: i / 9,
      poses: [
        // Cópias espalhadas atrás do arquivo de origem.
        { p: [Math.sin(a * 1.9) * (6.4 + k * 1.5), Math.cos(a * 1.9) * (4.6 + k) - 2.6, -2.5 - k * 2.6], r: [-.05, -a * .8, -a * 1.5], e: .92 },
        { p: [(i - 4) * 1.28 + k * .07, (i - 4) * .74 + k * .05, (4 - i) * 1.25 - k * .16], r: [-.04, -.5, 0], e: 1.08 },
        { p: [(col - 1) * 4.1 + k * .04, 1.5 - prof * 1.15 + k * .03, prof * 1.5 - k * .1 - 1], r: [-.12, -(col - 1) * .16, 0], e: 1.12 }
      ]
    });
  }
  objetos.push({ tipo: 'bloco', tam: [4.3, 5.4, .22], raio: .22, cor: '#10304e', folha: 9, atraso: 0, salto: 0, poses: [{ p: [-.3, -.5, 2.6], r: [-.05, .32, .03] }, { p: [-6.4, -5.6, 3], r: [-.05, .5, .06], e: .8 }, { p: [-17, -14, 0], r: [0, 1, 0], e: .8 }] });
  window.LSTema = {
    entradas: '.bloco h2, .term, .bloco .lead',
    fundo: '#081a2c', brilho: '#24507c', nevoa: [17, 40], poses: 3, deriva: [.22, .12, .1], raio: 11, objetos: objetos,
    camera: [{ o: [-1.6, .6, 12.6], a: [.2, .1, 0], lado: .62 }, { o: [-2.8, 1.6, 13.6], a: [0, 0, 0], lado: .62 }, { o: [2.2, 1.4, 12.8], a: [0, .1, 0], lado: .62 }],
    folhas: T.map(function (t, i) { return { titulo: t, sub: 'Esqueleto para revisão', cor: i % 2 ? '#a7782f' : '#183854', tipo: ['texto', 'texto', 'tabela', 'texto', 'texto', 'tabela', 'lista', 'texto', 'texto'][i], marca: i % 3 === 1 ? '#faeac0' : null, selo: i === 1 || i === 4 ? 'MINUTA' : null }; })
      .concat([{ titulo: 'dados.json', sub: 'Preencha uma vez', tipo: 'codigo', fundo: '#0e2942', tinta: '#ffffff', traco: '#8fb0cf', regua: '#2d5377', cor: '#e2b870' }])
  };
})();
