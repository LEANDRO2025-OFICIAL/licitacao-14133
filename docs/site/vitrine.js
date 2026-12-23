/* Demonstração da esteira: três pedidos fictícios e o dado que passa de um documento para o outro. */
(function () {
  'use strict';
  var d = document, raiz = d.getElementById('mesa');
  var calma = window.matchMedia('(prefers-reduced-motion: reduce)');

  // No texto, {chave} é um dado que veio do pedido e segue marcado em cada documento.
  var PEDIDOS = {
    limpeza: {
      frase: '“Preciso de {objeto} para as {local} da rede. São {qtd}, com entrega em até {prazo} depois de cada pedido.”',
      objeto: 'material de limpeza', qtd: '1.200 frascos', prazo: '10 dias', local: '12 escolas', ata: true,
      necessidade: 'Manter as escolas limpas durante o ano letivo.',
      plano: 'Previsto no plano anual, item 14.',
      memoria: 'Conta: 1.000 frascos usados no ano anterior, mais 20% pelas novas turmas.',
      exigencia: 'Sem limite geográfico e sem exigência fora do comum.',
      risco: 'Entrega fora da especificação. Resposta: recusar o lote e pedir a troca.', faltas: {}
    },
    ar: {
      frase: '“Precisamos de {objeto} nos {local}. São {qtd}, com técnico em até {prazo}. Não estava no plano.”',
      objeto: 'manutenção de ar-condicionado', qtd: '48 aparelhos', prazo: '24 horas', local: '9 postos de saúde', ata: false,
      necessidade: 'Evitar que as salas de atendimento parem no verão.',
      plano: 'Fora do plano anual. Justificativa: o contrato anterior terminou antes do previsto.',
      memoria: 'Conta: levantamento feito aparelho por aparelho, em cada posto.',
      exigencia: 'Técnico no posto em até 24 horas, porque a sala não atende com o aparelho parado.',
      risco: 'Contratação fora do plano anual. Resposta: aprovar a justificativa e alterar o plano antes de publicar.',
      faltas: { dfd: 'Indicar o regulamento do órgão que permite alterar o plano anual.', etp: 'Indicar o regulamento do órgão que permite alterar o plano anual.' }
    },
    uniforme: {
      frase: '“Queremos {objeto}: {qtd}, entregues no {local} em até {prazo}. Se der, com prioridade para empresas da região.”',
      objeto: 'uniformes escolares', qtd: '1.600 conjuntos', prazo: '45 dias', local: 'almoxarifado da educação', ata: false,
      necessidade: 'Entregar uniforme aos alunos antes do início das aulas.',
      plano: 'Previsto no plano anual, item 31.',
      memoria: '',
      exigencia: 'Prioridade regional pedida, com duas pequenas empresas da região no estudo.',
      risco: 'Benefício regional sem o mínimo de fornecedores. Resposta: retirar o benefício ou completar o estudo.',
      faltas: { etp: 'Juntar a conta que levou a 1.600 conjuntos. E completar o estudo de fornecedores: há duas ME/EPP, o mínimo é três.', tr: 'Quantidade ainda sem memória de cálculo.', edital: 'Benefício regional não se aplica com duas empresas.' }
    }
  };
  var PEDIDO = ['pedido', 'O pedido', 'Escrito em linguagem comum.', ['=frase']];
  var DOCS = [
    ['dfd', 'Documento de Formalização da Demanda', 'Vem do pedido que você escreveu.', ['Objeto: {objeto}.', 'Quantidade: {qtd}.', '=necessidade', '=plano']],
    ['etp', 'Estudo Técnico Preliminar', 'Vem do DFD e das respostas do pedido.', ['Objeto: {objeto}, para {local}.', 'Quantidade estimada: {qtd}.', '=memoria', '=exigencia']],
    ['precos', 'Plano da pesquisa de preços', 'Objeto e itens vêm do DFD e do ETP.', ['Pesquisar {objeto}, na quantidade de {qtd}.', 'A equipe consulta as fontes, registra as datas e fecha o valor.']],
    ['riscos', 'Mapa de riscos', 'Objeto vem do DFD. Riscos específicos vêm das pendências do ETP.', ['Riscos da contratação de {objeto}.', '=risco']],
    ['tr', 'Termo de Referência', 'Conteúdo herdado do ETP.', ['Objeto: {objeto}, {qtd}.', 'Local de entrega ou execução: {local}.', 'Prazo: {prazo}.', '=exigencia']],
    ['edital', 'Edital', 'Condições vêm do TR, que entra inteiro como Anexo I.', ['Licitação para {objeto}.', 'Local: {local}. Prazo: {prazo}.', 'Datas e número da licitação ficam para o órgão preencher.']],
    ['proposta', 'Modelo de proposta', 'Objeto, itens e prazo vêm do TR.', ['O licitante oferta {objeto}, {qtd}.', 'Prazo: {prazo}.', 'Marca e preço em branco, para o licitante.']],
    ['declaracoes', 'Modelos de declarações', 'Objeto vem do TR e do edital.', ['Declarações do licitante para a contratação de {objeto}.', 'Razão social, data e assinatura em branco.']],
    ['ata', 'Ata de registro de preços', 'Objeto, itens e condições vêm do TR e do edital.', ['Registro de preços de {objeto}, {qtd}.', 'Entrega em {local}, prazo de {prazo}.', 'Fornecedor e preço entram depois da licitação.']],
    ['contrato', 'Minuta de contrato', 'Objeto e medição vêm do TR. O valor virá da proposta vencedora.', ['Contratação de {objeto}.', 'Local: {local}. Prazo: {prazo}.', 'Contratada e valor entram depois da licitação.']]
  ];

  var antes = raiz.querySelector('.folha-antes'), agora = raiz.querySelector('.folha-agora'), placar = raiz.querySelector('.placar');
  var toca = d.getElementById('tocar'), segue = d.getElementById('seguinte');
  var botoes = Array.from(raiz.querySelectorAll('.etapas button')), escolhas = Array.from(d.querySelectorAll('.pedido'));
  var chave = 'limpeza', lista = [], passo = 0, pronto = false, relogio = 0;

  function no(tag, texto, classe) { var e = d.createElement(tag); if (texto) e.textContent = texto; if (classe) e.className = classe; return e; }
  function escrever(folha, doc, p) {
    var itens = [no('h3', doc[1]), no('p', doc[2], 'origem')];
    doc[3].forEach(function (linha) {
      var texto = linha[0] === '=' ? p[linha.slice(1)] : linha, el = no('p');
      if (!texto) return;
      texto.split(/(\{\w+\}[.,]?)/).forEach(function (t) {
        var c = /^\{(\w+)\}([.,]?)$/.exec(t); if (!c) { el.append(t); return; }
        var m = no('mark', p[c[1]]); m.dataset.dado = c[1];
        var junto = no('span', '', 'junto'); junto.append(m, c[2]); el.append(junto);
      });
      itens.push(el);
    });
    if (p.faltas[doc[0]]) { var f = no('p', '', 'pendente'); f.append(no('strong', 'Pendência'), p.faltas[doc[0]]); itens.push(f); }
    folha.replaceChildren.apply(folha, itens);
  }

  function mostrar(n) {
    var p = PEDIDOS[chave], anda = pronto && n === passo + 1 && !calma.matches, de = {};
    if (anda && n) agora.querySelectorAll('mark').forEach(function (m) { de[m.dataset.dado] = m.getBoundingClientRect(); });
    passo = n;
    escrever(antes, n ? lista[n - 1] : PEDIDO, p);
    escrever(agora, lista[n], p);
    if (anda) {
      if (antes.offsetParent) antes.querySelectorAll('mark').forEach(function (m) { de[m.dataset.dado] = m.getBoundingClientRect(); });
      agora.animate([{ opacity: .2, transform: 'translateX(70px) rotate(1.6deg)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.16,.8,.24,1)' });
      agora.querySelectorAll('mark').forEach(function (m, i) {
        var a = de[m.dataset.dado], b = m.getBoundingClientRect(); if (!a) return;
        m.animate([{ transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(1.12)' }, { transform: 'none' }], { duration: 950, delay: i * 110, fill: 'backwards', easing: 'cubic-bezier(.5,0,.15,1)' });
      });
    }
    botoes.forEach(function (b) {
      var i = lista.findIndex(function (x) { return x[0] === b.dataset.doc; });
      b.parentNode.hidden = i < 0;
      b.className = i <= n ? (p.faltas[b.dataset.doc] ? 'feita falta' : 'feita') : '';
      if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    var fim = n === lista.length - 1, k = lista.slice(0, n + 1).filter(function (x) { return p.faltas[x[0]]; }).length;
    segue.disabled = fim;
    var texto = fim ? lista.length + ' minutas montadas. ' : 'Documento ' + (n + 1) + ' de ' + lista.length + '. ';
    placar.textContent = texto + (k ? (k === 1 ? '1 documento com pendência' : k + ' documentos com pendência') + ' para a equipe resolver.' : fim ? 'A equipe revisa e o responsável assina.' : '');
    if (fim) parar();
  }
  function parar() { clearInterval(relogio); relogio = 0; toca.textContent = passo === lista.length - 1 ? 'Montar de novo' : 'Montar o processo'; }
  function tocar() {
    if (relogio) { parar(); return; }
    if (passo === lista.length - 1) { passo = -1; mostrar(0); }
    toca.textContent = 'Pausar';
    relogio = setInterval(function () { mostrar(passo + 1); }, 2600);
  }
  function escolher(k) {
    chave = k; lista = DOCS.filter(function (x) { return x[0] !== 'ata' || PEDIDOS[k].ata; });
    escolhas.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pedido === k)); });
    passo = -1; mostrar(0); parar();
  }

  escolhas.forEach(function (b) { b.addEventListener('click', function () { escolher(b.dataset.pedido); if (!calma.matches) tocar(); }); });
  botoes.forEach(function (b) { b.addEventListener('click', function () { mostrar(lista.findIndex(function (x) { return x[0] === b.dataset.doc; })); parar(); }); });
  toca.addEventListener('click', tocar);
  segue.addEventListener('click', function () { mostrar(passo + 1); parar(); });
  escolher('limpeza'); pronto = true;

  // Seção atual no cabeçalho.
  var links = Array.from(d.querySelectorAll('nav .lk'));
  var olho = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var a = links.find(function (l) { return l.hash === '#' + e.target.id; });
      if (e.isIntersecting) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-40% 0px -59% 0px' });
  links.forEach(function (l) { olho.observe(d.querySelector(l.hash)); });
})();
