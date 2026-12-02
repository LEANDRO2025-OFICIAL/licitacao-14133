"""Testes do radar/cli.py."""

from radar.cli import main


def test_cli_docs(capsys):
    assert main(["docs"]) == 0
    out = capsys.readouterr().out
    assert "edital" in out
    assert "minuta-contrato" in out
    assert "analise-recurso-contraposicoes" in out


def test_cli_tc_analise(capsys):
    assert main(["tc-analise", "--orgao", "Município de Exemplo/MS"]) == 0
    out = capsys.readouterr().out
    assert "Tribunal de Contas do Estado (TCE-MS)" in out


def test_dados_nao_objeto_rejeitado(tmp_path):
    import pytest
    from radar.cli import carregar_dados

    p = tmp_path / "d.json"
    p.write_text("[1,2]", encoding="utf-8")
    with pytest.raises(SystemExit):
        carregar_dados(str(p))


def test_dados_json_invalido_e_gigante(tmp_path):
    import pytest
    from radar import cli

    p = tmp_path / "d.json"
    p.write_text("{x", encoding="utf-8")
    with pytest.raises(SystemExit):
        cli.carregar_dados(str(p))
    p.write_text('{"a":"' + "x" * (cli.MAX_BYTES + 1) + '"}', encoding="utf-8")
    with pytest.raises(SystemExit):
        cli.carregar_dados(str(p))
    with pytest.raises(SystemExit):
        cli.carregar_dados(str(tmp_path / "nao-existe.json"))
