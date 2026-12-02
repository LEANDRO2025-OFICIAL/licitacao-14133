"""Análise crítica do Tribunal de Contas aplicável ao órgão.

`analise_critica` devolve os pontos que o tribunal de contas correto
(Tribunal de Contas Municipal, Tribunal de Contas do Estado ou Tribunal de
Contas da União) costuma apontar em processos licitatórios: um catálogo base
com pontos específicos por nível.

Regra do catálogo: só entra fundamento que possa ser conferido na fonte
oficial (artigo de lei ou súmula identificada). Na dúvida, o ponto cita
apenas o artigo da Lei nº 14.133/2021 ou fica sem acórdão.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from radar.entidade import TipoEntidade, nivel_tribunal_de_contas


@dataclass(frozen=True)
class PontoCritico:
    id: str
    descricao: str
    fundamento: str


@dataclass
class AnaliseTC:
    entidade: TipoEntidade
    tribunal_de_contas: str
    pontos: list[PontoCritico]
    observacoes: list[str] = field(default_factory=list)


def _pontos_base() -> list[PontoCritico]:
    return [
        PontoCritico(
            "tc-01",
            "Definir o prazo de pagamento coerente e uniforme entre EDITAL, TR, Minuta e Contrato.",
            "Art. 92, V e VI, e art. 141 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-02",
            "Exigir justificativa técnica e econômica para o parcelamento ou não do objeto e conferir o tratamento diferenciado a ME/EPP.",
            "Art. 18, §1º, VIII, art. 40, V, 'b', e art. 47, II, da Lei nº 14.133/2021; Súmula TCU nº 247; arts. 47 a 49 da LC nº 123/2006.",
        ),
        PontoCritico(
            "tc-03",
            "Designar fiscal do contrato e conferir as cláusulas de gestão e fiscalização da execução.",
            "Art. 117 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-04",
            "Prever cláusulas de proteção de dados quando a execução envolver tratamento de dados pessoais.",
            "Lei nº 13.709/2018 (LGPD).",
        ),
        PontoCritico(
            "tc-05",
            "Conferir a escolha da modalidade e o registro dos atos da sessão, preferencialmente em forma eletrônica.",
            "Art. 17, §2º, e arts. 28 e 29 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-06",
            "Vedar o pagamento antecipado, salvo com justificativa prévia, previsão no edital e garantias.",
            "Art. 145 da Lei nº 14.133/2021.",
        ),
    ]


def _pontos_municipal() -> list[PontoCritico]:
    return [
        PontoCritico(
            "tc-m01",
            "Acompanhar os contratos já assinados e observar a ordem cronológica dos pagamentos.",
            "Arts. 117 e 141 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-m02",
            "Exigir a planilha de preços com preço unitário e a memória de cálculo das quantidades.",
            "Art. 18, §1º, IV e VI, e art. 23 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-m03",
            "Em município com até 20.000 habitantes, registrar se o processo usa os prazos de transição e até quando eles valem.",
            "Art. 176 da Lei nº 14.133/2021.",
        ),
    ]


def _pontos_estadual() -> list[PontoCritico]:
    return [
        PontoCritico(
            "tc-e01",
            "Verificar se a pesquisa de preços reflete os valores de mercado na época da contratação.",
            "Art. 23 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-e02",
            "Conferir se o contrato segue o edital e a proposta, sem cláusulas novas nem alteração do objeto.",
            "Art. 89, §2º, e art. 126 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-e03",
            "Exigir amostra ou prova de conceito apenas com previsão no edital e justificativa.",
            "Art. 17, §3º, e art. 41, II, da Lei nº 14.133/2021.",
        ),
    ]


def _pontos_federal() -> list[PontoCritico]:
    return [
        PontoCritico(
            "tc-u01",
            "Formalizar toda alteração contratual por termo aditivo, com justificativa prévia e dentro dos limites legais.",
            "Arts. 124, 125 e 132 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-u02",
            "Apurar o descumprimento de obrigações contratuais e as irregularidades de pagamento, com o devido processo.",
            "Arts. 137, 155 e 156 da Lei nº 14.133/2021.",
        ),
    ]


def analise_critica(entidade: TipoEntidade, dados: dict | None = None) -> AnaliseTC:
    """Análise crítica: pontos que o tribunal de contas correto apontaria."""
    dados = dados or {}
    pontos = _pontos_base()
    if entidade is TipoEntidade.MUNICIPAL:
        pontos += _pontos_municipal()
    elif entidade is TipoEntidade.ESTADUAL:
        pontos += _pontos_estadual()
    else:
        pontos += _pontos_federal()
    return AnaliseTC(
        entidade=entidade,
        tribunal_de_contas=nivel_tribunal_de_contas(entidade),
        pontos=pontos,
    )
