"""Classificação do órgão e do tribunal de contas competente.

- Órgão federal: Tribunal de Contas da União (TCU).
- Órgão estadual: Tribunal de Contas do Estado da UF (TCE).
- Município: em regra o TCE da UF. As exceções são os municípios de São Paulo
  (TCM-SP) e do Rio de Janeiro (TCM-RJ), que têm tribunal próprio, e os
  municípios da Bahia, de Goiás e do Pará, fiscalizados por um tribunal
  estadual dedicado aos municípios (TCM-BA, TCM-GO, TCM-PA). O TCM do Ceará
  foi extinto em 2017; desde então os municípios cearenses ficam com o TCE-CE.

O classificador também aceita o valor explícito `entidade` quando o `orgao`
não traz pista do nível (padrão: municipal).
"""

from __future__ import annotations

import re
import unicodedata
from enum import Enum


def _norm(texto: str) -> str:
    texto = unicodedata.normalize("NFKD", texto)
    return "".join(c for c in texto if ord(c) < 128).lower()


class TipoEntidade(Enum):
    MUNICIPAL = "municipal"
    ESTADUAL = "estadual"
    FEDERAL = "federal"

    def __str__(self) -> str:
        return self.value


_VALORES = {
    "municipal": TipoEntidade.MUNICIPAL,
    "municipio": TipoEntidade.MUNICIPAL,
    "prefeitura": TipoEntidade.MUNICIPAL,
    "estadual": TipoEntidade.ESTADUAL,
    "estado": TipoEntidade.ESTADUAL,
    "tribunal de contas do estado": TipoEntidade.ESTADUAL,
    "federal": TipoEntidade.FEDERAL,
    "uniao": TipoEntidade.FEDERAL,
    "tcu": TipoEntidade.FEDERAL,
    "tribunal de contas da uniao": TipoEntidade.FEDERAL,
}


def classificar_entidade(
    orgao: str | None = None, entidade: str | None = None
) -> TipoEntidade:
    """Classifica o nível do órgão: municipal, estadual ou federal."""
    if entidade:
        chave = _norm(entidade)
        if chave in _VALORES:
            return _VALORES[chave]
        raise ValueError(f"Entidade não reconhecida: {entidade!r}")
    org = _norm(orgao or "")
    federais = (
        "federal", "nacional", "republica", "uniao", "ministerio",
        "comando do exercito", "comando da marinha", "comando da aeronautica",
    )
    if any(k in org for k in federais):
        return TipoEntidade.FEDERAL
    if any(k in org for k in ("municipio", "municipal", "prefeitura")):
        return TipoEntidade.MUNICIPAL
    if any(k in org for k in ("estado", "governo do estado")):
        return TipoEntidade.ESTADUAL
    return TipoEntidade.MUNICIPAL


def nivel_tribunal_de_contas(entidade: TipoEntidade) -> str:
    """Tribunal competente quando a UF não é conhecida."""
    return {
        TipoEntidade.MUNICIPAL: "Tribunal de Contas do Estado da UF (ou dos Municípios, em BA, GO e PA)",
        TipoEntidade.ESTADUAL: "Tribunal de Contas do Estado",
        TipoEntidade.FEDERAL: "Tribunal de Contas da União",
    }[entidade]


UFS = frozenset(
    "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split()
)

# UFs com tribunal estadual dedicado aos municípios.
_TCM_ESTADUAL = {
    "BA": "Tribunal de Contas dos Municípios do Estado da Bahia (TCM-BA)",
    "GO": "Tribunal de Contas dos Municípios do Estado de Goiás (TCM-GO)",
    "PA": "Tribunal de Contas dos Municípios do Estado do Pará (TCM-PA)",
}

# Capitais com tribunal de contas do próprio município.
_TCM_PROPRIO = {
    ("SP", "sao paulo"): "Tribunal de Contas do Município de São Paulo (TCM-SP)",
    (
        "RJ",
        "rio de janeiro",
    ): "Tribunal de Contas do Município do Rio de Janeiro (TCM-RJ)",
}


def extrair_uf(orgao: str | None) -> str | None:
    """UF no fim do nome do órgão: "Município de X/MS", "X (SP)" ou "X - GO"."""
    m = re.search(r"(?:/|\(|\s-\s)\s*([A-Za-z]{2})\s*\)?\s*$", orgao or "")
    if m and m.group(1).upper() in UFS:
        return m.group(1).upper()
    return None


def _nome_municipio(orgao: str) -> str:
    org = _norm(orgao)
    m = re.search(r"(?:municipio|prefeitura(?: municipal)?) d[eo] ([a-z ]+)", org)
    return m.group(1).strip() if m else ""


def tribunal_competente(
    entidade: TipoEntidade, orgao: str | None = None, uf: str | None = None
) -> str:
    """Nome do tribunal de contas competente, usando a UF quando conhecida."""
    uf = (uf or extrair_uf(orgao) or "").upper() or None
    if entidade is TipoEntidade.FEDERAL:
        return "Tribunal de Contas da União (TCU)"
    if uf not in UFS:
        return nivel_tribunal_de_contas(entidade)
    if entidade is TipoEntidade.MUNICIPAL:
        proprio = _TCM_PROPRIO.get((uf, _nome_municipio(orgao or "")))
        if proprio:
            return proprio
        if uf in _TCM_ESTADUAL:
            return _TCM_ESTADUAL[uf]
    if uf == "DF":
        return "Tribunal de Contas do Distrito Federal (TCDF)"
    return f"Tribunal de Contas do Estado ({'TCE-' + uf})"
