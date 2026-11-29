"""Testes do radar/tc_analise.py: análise crítica do TC aplicável ao órgão."""

from radar.entidade import TipoEntidade
from radar.tc_analise import AnaliseTC, analise_critica

DADOS = {
    "orgao": "Município de Exemplo/MS",
    "obra": "Centro de Saúde",
    "valor": "R$ 500.000,00",
}


def test_analise_estadual_usa_o_tce_da_uf():
    a = analise_critica(TipoEntidade.ESTADUAL, DADOS)
    assert isinstance(a, AnaliseTC)
    assert a.tribunal_de_contas == "Tribunal de Contas do Estado (TCE-MS)"


def test_analise_federal_nivel_tribunal_da_uniao():
    a = analise_critica(TipoEntidade.FEDERAL, DADOS)
    assert a.tribunal_de_contas == "Tribunal de Contas da União (TCU)"


def test_municipio_de_ms_fica_com_o_tce_ms():
    a = analise_critica(TipoEntidade.MUNICIPAL, DADOS)
    assert a.tribunal_de_contas == "Tribunal de Contas do Estado (TCE-MS)"


def test_pontos_base_aparecem_para_todos_os_niveis():
    for entidade in TipoEntidade:
        a = analise_critica(entidade, DADOS)
        texto = "\n".join(p.descricao for p in a.pontos)
        assert len(a.pontos) >= 3
        assert (
            "prazo de pagamento" in texto.lower()
            or "justificativa técnica" in texto.lower()
        )


def test_pontos_todos_com_fundamento_e_ids_unicos():
    a = analise_critica(TipoEntidade.ESTADUAL, DADOS)
    ids = [p.id for p in a.pontos]
    assert len(ids) == len(set(ids))
    assert all(p.descricao and p.fundamento for p in a.pontos)


def test_analise_critica_aceita_none():
    a = analise_critica(TipoEntidade.MUNICIPAL, None)
    assert "Tribunal de Contas do Estado" in a.tribunal_de_contas


def test_fundamentos_citam_so_normas_conhecidas():
    permitidas = (
        "Lei nº 14.133/2021",
        "LC nº 123/2006",
        "Lei nº 13.709/2018",
        "Constituição Federal",
    )
    for entidade in TipoEntidade:
        for p in analise_critica(entidade, DADOS).pontos:
            assert any(n in p.fundamento for n in permitidas), p.id
            for proibido in ("TJU", "Súmula", "Acórdão", "Decreto"):
                assert proibido not in p.fundamento, (p.id, proibido)


def test_observacoes_trazem_aviso_e_repasse_federal():
    mun = analise_critica(TipoEntidade.MUNICIPAL, DADOS)
    assert any("não exaustiva" in o for o in mun.observacoes)
    assert any("TCU" in o for o in mun.observacoes)
    fed = analise_critica(TipoEntidade.FEDERAL, DADOS)
    assert not any("repassados" in o for o in fed.observacoes)
