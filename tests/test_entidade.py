"""Testes do radar/entidade.py: classificação de órgão -> nível do Tribunal de Contas."""

from radar.entidade import (
    TipoEntidade,
    classificar_entidade,
    extrair_uf,
    nivel_tribunal_de_contas,
    tribunal_competente,
)


def test_classifica_municipio():
    assert classificar_entidade("Município de Exemplo/MS") is TipoEntidade.MUNICIPAL


def test_classifica_prefeitura():
    assert (
        classificar_entidade("Prefeitura do Município de Adamantina (SP)")
        is TipoEntidade.MUNICIPAL
    )


def test_classifica_estado():
    assert (
        classificar_entidade("Governo do Estado de Mato Grosso do Sul")
        is TipoEntidade.ESTADUAL
    )


def test_classifica_tribunal_de_contas_do_estado():
    assert classificar_entidade("Tribunal de Contas do Estado") is TipoEntidade.ESTADUAL


def test_classifica_federal():
    assert (
        classificar_entidade("Secretaria Nacional do Tesouro") is TipoEntidade.FEDERAL
    )


def test_classifica_valor_explicito():
    assert classificar_entidade(None, "federal") is TipoEntidade.FEDERAL
    assert classificar_entidade(None, "estadual") is TipoEntidade.ESTADUAL
    assert classificar_entidade(None, "municipal") is TipoEntidade.MUNICIPAL


def test_default_municipal():
    assert classificar_entidade(None) is TipoEntidade.MUNICIPAL


def test_nivel_tribunal_municipal():
    assert (
        nivel_tribunal_de_contas(TipoEntidade.MUNICIPAL)
        == "Tribunal de Contas do Estado da UF (ou dos Municípios, em BA, GO e PA)"
    )


def test_nivel_tribunal_estadual():
    assert (
        nivel_tribunal_de_contas(TipoEntidade.ESTADUAL)
        == "Tribunal de Contas do Estado"
    )


def test_nivel_tribunal_federal():
    assert (
        nivel_tribunal_de_contas(TipoEntidade.FEDERAL) == "Tribunal de Contas da União"
    )


M = TipoEntidade.MUNICIPAL


def test_extrai_uf_em_formatos_comuns():
    assert extrair_uf("Município de Exemplo/MS") == "MS"
    assert extrair_uf("Prefeitura de Exemplo (sp)") == "SP"
    assert extrair_uf("Município de Exemplo - GO") == "GO"
    assert extrair_uf("Município de Exemplo") is None
    assert extrair_uf("Município de Exemplo/XX") is None


def test_municipio_em_regra_fica_com_o_tce_da_uf():
    assert (
        tribunal_competente(M, "Município de Exemplo/MS")
        == "Tribunal de Contas do Estado (TCE-MS)"
    )
    assert (
        tribunal_competente(M, "Município de Campinas/SP")
        == "Tribunal de Contas do Estado (TCE-SP)"
    )
    assert (
        tribunal_competente(M, "Município de Fortaleza/CE")
        == "Tribunal de Contas do Estado (TCE-CE)"
    )


def test_capitais_com_tribunal_proprio():
    assert "TCM-SP" in tribunal_competente(M, "Prefeitura de São Paulo/SP")
    assert "TCM-RJ" in tribunal_competente(M, "Município do Rio de Janeiro - RJ")


def test_uf_com_tribunal_dos_municipios():
    for uf in ("BA", "GO", "PA"):
        assert f"TCM-{uf}" in tribunal_competente(M, f"Município de Exemplo/{uf}")


def test_estadual_federal_e_df():
    assert (
        tribunal_competente(TipoEntidade.ESTADUAL, "Governo do Estado", uf="ms")
        == "Tribunal de Contas do Estado (TCE-MS)"
    )
    assert (
        tribunal_competente(
            TipoEntidade.ESTADUAL, "Governo do Distrito Federal", uf="DF"
        )
        == "Tribunal de Contas do Distrito Federal (TCDF)"
    )
    assert (
        tribunal_competente(TipoEntidade.FEDERAL, "Secretaria Nacional/DF")
        == "Tribunal de Contas da União (TCU)"
    )


def test_sem_uf_volta_ao_nome_generico():
    assert tribunal_competente(M, "Município de Exemplo") == nivel_tribunal_de_contas(M)


def test_ministerio_e_uniao_sao_federais():
    from radar.entidade import TipoEntidade, classificar_entidade

    assert classificar_entidade("Ministério da Saúde") is TipoEntidade.FEDERAL
    assert classificar_entidade("Advocacia-Geral da União") is TipoEntidade.FEDERAL
    assert classificar_entidade("Comando do Exército") is TipoEntidade.FEDERAL
    assert classificar_entidade("Secretaria de Estado de Saúde/MS") is TipoEntidade.ESTADUAL
