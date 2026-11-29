"""Análise crítica do Tribunal de Contas aplicável ao órgão.

`analise_critica` devolve o tribunal de contas competente (pela UF do órgão,
quando informada) e uma lista de verificação de pontos que os tribunais
costumam examinar, cada um com o dispositivo legal correspondente. Os
fundamentos citam apenas a Lei nº 14.133/2021, a LC nº 123/2006, a LGPD e a
Constituição; não há citação de acórdão ou súmula.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from radar.entidade import TipoEntidade, tribunal_competente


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
            "Prazo e condições de pagamento idênticos no edital, no termo de referência e na minuta de contrato.",
            "Art. 25, caput, da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-02",
            "Justificativa técnica e econômica para o parcelamento ou não do objeto, com o tratamento diferenciado a ME e EPP.",
            "Art. 18, §1º, VIII, e Art. 40, V, b, da Lei nº 14.133/2021; Arts. 47 a 49 da LC nº 123/2006.",
        ),
        PontoCritico(
            "tc-03",
            "Estimativa de preço baseada em fontes diversificadas, com memória de cálculo no processo.",
            "Art. 18, §1º, VI, e Art. 23 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-04",
            "Quando o órgão tiver Plano de Contratações Anual, demonstração de que a contratação está prevista nele.",
            "Art. 12, VII, e Art. 18, §1º, II, da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-05",
            "Índice de reajuste previsto no edital, com data-base vinculada ao orçamento estimado.",
            "Art. 25, §7º, da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-06",
            "Controle prévio de legalidade do edital e da minuta pelo órgão de assessoramento jurídico.",
            "Art. 53 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-07",
            "Cláusulas de proteção de dados quando o contrato envolver tratamento de dados pessoais.",
            "Arts. 7º e 23 da Lei nº 13.709/2018, a LGPD.",
        ),
    ]


def _pontos_municipal() -> list[PontoCritico]:
    return [
        PontoCritico(
            "tc-m01",
            "Designação formal de fiscal e gestor do contrato, com segregação de funções.",
            "Art. 7º, §1º, e Art. 117 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-m02",
            "Divulgação do edital e do contrato no Portal Nacional de Contratações Públicas, condição de eficácia do contrato.",
            "Arts. 54 e 94 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-m03",
            "Extrato do edital no diário oficial e em jornal de grande circulação, além do PNCP.",
            "Art. 54, §1º, da Lei nº 14.133/2021.",
        ),
    ]


def _pontos_estadual() -> list[PontoCritico]:
    return [
        PontoCritico(
            "tc-e01",
            "Matriz de alocação de riscos, obrigatória em obras e serviços de grande vulto e nas contratações integrada e semi-integrada.",
            "Art. 22, §3º, da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-e02",
            "Exigências de qualificação técnica restritas ao rol legal e ao indispensável à execução.",
            "Art. 67 da Lei nº 14.133/2021; Art. 37, XXI, da Constituição Federal.",
        ),
    ]


def _pontos_federal() -> list[PontoCritico]:
    return [
        PontoCritico(
            "tc-u01",
            "Recebimento provisório e definitivo do objeto, com termo circunstanciado.",
            "Art. 140 da Lei nº 14.133/2021.",
        ),
        PontoCritico(
            "tc-u02",
            "Gestão de riscos e controle preventivo em linhas de defesa.",
            "Art. 169 da Lei nº 14.133/2021.",
        ),
    ]


_AVISO = (
    "Lista de verificação de pontos recorrentes, não exaustiva. "
    "Confira a jurisprudência e as normas próprias do tribunal antes de concluir o processo."
)
_TCU_REPASSE = (
    "Recursos federais repassados por convênio ou transferência voluntária "
    "também ficam sob fiscalização do TCU (Art. 71, VI, da Constituição Federal)."
)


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
    observacoes = [_AVISO]
    if entidade is not TipoEntidade.FEDERAL:
        observacoes.append(_TCU_REPASSE)
    return AnaliseTC(
        entidade=entidade,
        tribunal_de_contas=tribunal_competente(
            entidade, dados.get("orgao"), dados.get("uf")
        ),
        pontos=pontos,
        observacoes=observacoes,
    )
